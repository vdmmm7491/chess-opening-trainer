// Optional cloud sync of progress through Supabase. Sign in with email + password: it works inside
// a site pinned to the phone's home screen, which runs apart from the browser (its own storage),
// so emailed links open in a browser tab, not in the pinned app. Emailed links are still used to
// confirm a new account and to reset a password; they use the implicit flow (tokens in the
// address), so they work in whichever browser opens them (PKCE needs the app that asked).
// An emailed sign-in link (and its code, if the email template shows one) is the fallback.
// One row per user in the `progress` table: { user_id, data (the whole progress state), updated_at },
// protected by row-level security so each user can only read and write their own row.
// Syncing pulls the saved copy, merges it with this device's (mergeStates in progress.js) and
// uploads the result. supabase-js is only downloaded once someone signs in or has a session.

import { snapshot, replaceState, mergeStates, onSave } from './progress.js';

const SUPABASE_URL = 'https://soiypewtdemhvpslkcfr.supabase.co';
// Publishable key: meant to be public; the row-level security policies do the protecting.
const SUPABASE_KEY = 'sb_publishable_8aVgannE55bv4zk_8iiz_Q_0EnbHhxR';
const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/+esm';
const AUTH_KEY = `sb-${new URL(SUPABASE_URL).hostname.split('.')[0]}-auth-token`;
const PUSH_DELAY = 3000; // ms after the last save before uploading

let clientP = null;
let user = null;
let status = { state: 'signed-out', email: '', lastSync: 0, error: '' };
let busy = false;
let again = false;
let timer = null;

// JSON with sorted keys, so two copies with the same content compare equal.
const canon = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x)
  ? Object.fromEntries(Object.keys(x).sort().map((key) => [key, x[key]])) : x));

function client() {
  clientP ||= import(LIB).then(({ createClient }) => createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { flowType: 'implicit', detectSessionInUrl: false, persistSession: true, autoRefreshToken: true },
  }));
  return clientP;
}

function setStatus(patch) {
  status = { ...status, ...patch };
  window.dispatchEvent(new CustomEvent('cloud-status', { detail: status }));
}
export function cloudStatus() { return status; }

const hasStoredSession = () => { try { return !!localStorage.getItem(AUTH_KEY); } catch { return false; } };

function friendly(err) {
  const m = String(err?.message || err || 'Something went wrong');
  if (/invalid login credentials/i.test(m)) return 'Wrong email or password. If you have only signed in with an emailed link before, tap "Forgot password?" to set one.';
  if (/email not confirmed/i.test(m)) return 'Confirm your email first: open the link we emailed you, then sign in here.';
  if (/already registered|already exists/i.test(m)) return 'There is already an account with this email. Sign in instead, or tap "Forgot password?".';
  if (/password should be|password.*(short|characters|weak)/i.test(m)) return 'Choose a longer password (at least 6 characters).';
  if (/same.*password|different from the old/i.test(m)) return 'Choose a password different from your old one.';
  if (/code verifier/i.test(m)) return 'That link was opened outside the app that asked for it. Type the code from the email instead, or ask for a new link.';
  if (/token has expired|otp.*(expired|invalid)|invalid.*(otp|token)/i.test(m)) return 'That code is wrong or has expired. Check the latest email, or ask for a new one.';
  if (/expired|invalid/i.test(m) && /otp|link|token|code/i.test(m)) return 'That sign-in link has expired or was already used. Ask for a new one.';
  if (/rate limit|too many/i.test(m)) return 'Too many sign-in emails for now. Try again in a little while.';
  if (/failed to fetch|network|load failed/i.test(m)) return 'Could not reach the sync server. Check your connection.';
  return m;
}

/**
 * The sign-in link's result in this address, wherever Supabase put it: `?code=` (PKCE), or inside
 * the hash, either after our route (`#/?code=`, when the redirect URL already had a hash) or as
 * the whole hash (`#access_token=…` or `#error=…`), which the router would otherwise read as a page.
 */
function linkParams() {
  const out = new URLSearchParams(location.search);
  const hash = location.hash.replace(/^#/, '');
  const inHash = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : /^[a-z_]+=/.test(hash) ? hash : '';
  for (const [k, v] of new URLSearchParams(inHash)) if (!out.has(k)) out.set(k, v);
  const p = {
    code: out.get('code'),
    access: out.get('access_token'),
    refresh: out.get('refresh_token'),
    type: out.get('type') || '',
    error: out.get('error_description') || out.get('error_code') || (out.has('error') ? out.get('error') : ''),
  };
  return p.code || (p.access && p.refresh) || p.error ? p : null;
}

/** Start sync on page load: finish a sign-in link, or resume a saved session. */
export async function initCloud() {
  const link = linkParams();
  if (link) {
    // Drop the sign-in parameters from the address and land on the Profile page.
    history.replaceState(null, '', location.pathname + '#/progress');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
  const done = () => { if (link) window.dispatchEvent(new CustomEvent('cloud-link-done')); };
  if (link?.error) { setStatus({ state: 'signed-out', error: friendly(link.error.replace(/\+/g, ' ')) }); done(); return; }
  if (!link && !hasStoredSession()) return;

  setStatus({ state: 'loading', error: '' });
  try {
    const sb = await client();
    if (link?.code) {
      const { error } = await sb.auth.exchangeCodeForSession(link.code);
      if (error) throw error;
    } else if (link) {
      const { error } = await sb.auth.setSession({ access_token: link.access, refresh_token: link.refresh });
      if (error) throw error;
    }
    const { data: { session } } = await sb.auth.getSession();
    if (session) clearPending();
    watchAuth(sb);
    if (session && link?.type === 'recovery') setStatus({ recovery: true });
    if (session) await signedIn(session.user);
    else setStatus({ state: 'signed-out', error: link ? 'Signing in did not finish. Ask for a new link and open it in this browser.' : '' });
  } catch (err) {
    setStatus({ state: user ? 'error' : 'signed-out', error: friendly(err) });
  }
  done();
}

let watching = false;
function watchAuth(sb) {
  if (watching) return;
  watching = true;
  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT') { user = null; setStatus({ state: 'signed-out', email: '', lastSync: 0 }); }
    else if (session?.user && session.user.id !== user?.id) signedIn(session.user);
  });
}

let hooked = false;
async function signedIn(u) {
  user = u;
  setStatus({ state: 'syncing', email: u.email || '', error: '' });
  if (!hooked) {
    hooked = true;
    onSave(schedule);
    document.addEventListener('visibilitychange', () => {
      if (!user) return;
      if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); timer = null; sync(); }
      else if (document.visibilityState === 'visible' && Date.now() - status.lastSync > 60000) sync();
    });
  }
  await sync();
}

function schedule() {
  if (!user) return;
  clearTimeout(timer);
  timer = setTimeout(() => { timer = null; sync(); }, PUSH_DELAY);
}

/**
 * Pull the saved copy, merge it into this device's progress and upload the result.
 * `replace`: upload this device's progress as it is (after Reset or Import), without merging.
 */
export async function sync({ replace = false } = {}) {
  if (!user) return;
  if (busy) { again = true; return; }
  busy = true;
  setStatus({ state: 'syncing', error: '' });
  try {
    const sb = await client();
    let remote = null;
    if (!replace) {
      const { data: row, error } = await sb.from('progress').select('data').eq('user_id', user.id).maybeSingle();
      if (error) throw error;
      remote = row?.data || null;
    }
    // Merge with the state as it is now (it may have changed while the row was downloading).
    const local = snapshot();
    const merged = replace ? local : mergeStates(local, remote);
    const mergedStr = canon(merged);
    if (mergedStr !== canon(local)) {
      replaceState(merged);
      window.dispatchEvent(new CustomEvent('progress-synced'));
    }
    if (replace || !remote || mergedStr !== canon(remote)) {
      const { error } = await sb.from('progress')
        .upsert({ user_id: user.id, data: merged, updated_at: new Date().toISOString() });
      if (error) throw error;
    }
    setStatus({ state: 'synced', lastSync: Date.now() });
  } catch (err) {
    setStatus({ state: 'error', error: friendly(err) });
  } finally {
    busy = false;
    if (again) { again = false; sync(); }
  }
}

/** Upload this device's progress over the saved copy (Reset / Import), waiting for it to finish. */
export async function pushReplace() {
  if (!user) return;
  clearTimeout(timer); timer = null;
  while (busy) await new Promise((r) => setTimeout(r, 100));
  await sync({ replace: true });
}

export const isSignedIn = () => !!user;

// The email a code was sent to, so the code box survives the app reloading while you read the email.
const PENDING_KEY = 'opening-trainer.signin-pending';
const PENDING_TTL = 60 * 60 * 1000;
export function pendingEmail() {
  try {
    const p = JSON.parse(localStorage.getItem(PENDING_KEY) || 'null');
    return p && Date.now() - p.t < PENDING_TTL ? p.email : '';
  } catch { return ''; }
}
export function clearPending() { try { localStorage.removeItem(PENDING_KEY); } catch { /* ignore */ } }
function setPending(email) { try { localStorage.setItem(PENDING_KEY, JSON.stringify({ email, t: Date.now() })); } catch { /* ignore */ } }

/** Sign in with the code from the sign-in email (works in a home-screen app, unlike the link). */
export async function verifyCode(email, code) {
  setStatus({ error: '' });
  const sb = await client();
  watchAuth(sb);
  const { data, error } = await sb.auth.verifyOtp({ email, token: code.replace(/\s+/g, ''), type: 'email' });
  if (error) throw new Error(friendly(error));
  clearPending();
  if (data?.session?.user) await signedIn(data.session.user);
}

const redirectTo = () => location.origin + location.pathname.replace(/index\.html$/, '');
const tidyEmail = (email) => String(email || '').trim();

/** Sign in with email and password, right here (works in a home-screen app). */
export async function signInPassword(email, password) {
  setStatus({ error: '' });
  const sb = await client();
  watchAuth(sb);
  const { data, error } = await sb.auth.signInWithPassword({ email: tidyEmail(email), password });
  if (error) throw new Error(friendly(error));
  clearPending();
  if (data?.session?.user) await signedIn(data.session.user);
}

/**
 * Create an account. Returns 'signed-in' when the project lets new accounts in straight away,
 * or 'confirm' when Supabase emails a confirmation link first.
 */
export async function signUp(email, password) {
  setStatus({ error: '' });
  const sb = await client();
  watchAuth(sb);
  const { data, error } = await sb.auth.signUp({ email: tidyEmail(email), password, options: { emailRedirectTo: redirectTo() } });
  if (error) throw new Error(friendly(error));
  // An existing email comes back as a user with no identities (Supabase hides which emails exist).
  if (data?.user && Array.isArray(data.user.identities) && !data.user.identities.length) throw new Error(friendly('already registered'));
  if (data?.session?.user) { await signedIn(data.session.user); return 'signed-in'; }
  return 'confirm';
}

/** Email a link that signs in the browser that opens it and asks for a new password. */
export async function resetPassword(email) {
  setStatus({ error: '' });
  const sb = await client();
  const { error } = await sb.auth.resetPasswordForEmail(tidyEmail(email), { redirectTo: redirectTo() });
  if (error) throw new Error(friendly(error));
}

/** Set a new password for the signed-in user (after a reset link, or from the account panel). */
export async function setPassword(password) {
  setStatus({ error: '' });
  const sb = await client();
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw new Error(friendly(error));
  setStatus({ recovery: false });
}
export function skipNewPassword() { setStatus({ recovery: false }); }

/** Email a sign-in link (and code) that comes back to this page. */
export async function sendLink(email) {
  setStatus({ error: '' });
  const sb = await client();
  watchAuth(sb);
  const { error } = await sb.auth.signInWithOtp({
    email: tidyEmail(email),
    options: { emailRedirectTo: redirectTo() },
  });
  if (error) throw new Error(friendly(error));
  setPending(email);
}

export async function signOut() {
  clearTimeout(timer); timer = null;
  const sb = await client();
  await sb.auth.signOut({ scope: 'local' });
  user = null;
  clearPending();
  setStatus({ state: 'signed-out', email: '', lastSync: 0, error: '', recovery: false });
}
