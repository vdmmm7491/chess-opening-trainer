// Account: the Sign in / avatar button in the top bar, and the sign-in panel it shares with the
// Profile page ("Sync between devices"). The sync itself lives in cloud.js.
import { cloudStatus, signInPassword, signUp, resetPassword, setPassword, skipNewPassword,
  sendLink, verifyCode, pendingEmail, clearPending, signOut, sync } from './cloud.js';
import { esc } from './ui.js';

// ---- Cloud sync card: sign in with email + password, then progress syncs on its own
function ago(t) {
  const s = Math.round((Date.now() - t) / 1000);
  return s < 10 ? 'just now' : s < 60 ? `${s} s ago` : s < 3600 ? `${Math.round(s / 60)} min ago` : new Date(t).toLocaleString();
}

const pwInput = (name, autocomplete, placeholder) => `<input class="input" type="password" name="${name}" required minlength="6"
  autocomplete="${autocomplete}" placeholder="${placeholder}" style="flex:1;min-width:180px" />`;

/** Fill `container` with the sign-in form or the signed-in status. Returns a cleanup function. */
export function cloudPanel(container) {
  const body = document.createElement('div');
  body.className = 'cloud-body';
  container.appendChild(body);
  // signin | signup | forgot | link (email a sign-in link) | code (link sent, type its code) | newpw (signed in)
  let mode = pendingEmail() ? 'code' : 'signin';
  let email = pendingEmail();
  let note = ''; // green message after an action

  const emailInput = () => `<input class="input" type="email" name="email" required placeholder="you@example.com"
    autocomplete="email" value="${esc(email)}" style="flex:1;min-width:180px" />`;
  const link = (act, text) => `<button class="link-btn" type="button" data-act="${act}">${text}</button>`;

  function draw() {
    const st = cloudStatus();
    const err = st.error ? `<p class="bad" role="alert">${esc(st.error)}</p>` : '';
    const good = note ? `<p class="good">${note}</p>` : '';
    if (st.email && st.state !== 'signed-out') {
      if (st.recovery || mode === 'newpw') {
        body.innerHTML = `<p style="margin-top:0">Signed in as <b>${esc(st.email)}</b>. Choose a ${st.recovery ? 'new ' : ''}password, then use it to sign in on your other devices and in the home-screen app.</p>
          ${err}
          <form class="cloud-form cloud-newpw" style="display:grid;gap:8px">
            ${pwInput('password', 'new-password', 'New password (6+ characters)')}
            <div class="btn-row"><button class="btn primary" type="submit">Save password</button>
            <button class="btn small" type="button" data-act="skip">Not now</button></div>
          </form>`;
        return;
      }
      const line = st.state === 'syncing' || st.state === 'loading' ? 'Syncing…'
        : st.state === 'error' ? 'Sync failed, your progress is still saved on this device.'
        : `Synced ${ago(st.lastSync)}.`;
      body.innerHTML = `<p style="margin-top:0">Signed in as <b>${esc(st.email)}</b>. ${esc(line)}</p>${err}${good}
        <div class="btn-row"><button class="btn small" data-act="sync">↻ Sync now</button>
        <button class="btn small" data-act="setpw">Set password</button>
        <button class="btn small" data-act="signout">Sign out</button></div>
        <p class="muted" style="margin-bottom:0">Progress uploads a few seconds after each line or quiz. Signing out keeps it on this device.</p>`;
      return;
    }
    if (st.state === 'loading') { body.innerHTML = '<p class="muted" style="margin:0">Signing in…</p>'; return; }

    const intro = '<p class="muted" style="margin-top:0">Optional: sign in to keep your progress in sync on your phone and computer. Progress already on this device is kept and merged.</p>';
    if (mode === 'code') {
      body.innerHTML = `<p class="good" style="margin-top:0">Sign-in link sent to <b>${esc(email)}</b>. Open it in this browser to sign in. If the email shows a code, you can type it here instead.</p>
        ${err}
        <form class="form-row cloud-form cloud-code">
          <input class="input" name="code" required inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,12}"
            placeholder="Code from the email" style="flex:1;min-width:160px;letter-spacing:0.15em" />
          <button class="btn primary" type="submit">Sign in</button>
        </form>
        <p class="cloud-links">${link('signin', 'Sign in with a password instead')}</p>`;
      return;
    }
    const forms = {
      signin: `<form class="cloud-form cloud-signin" style="display:grid;gap:8px">
          ${emailInput()}${pwInput('password', 'current-password', 'Password')}
          <div class="btn-row"><button class="btn primary" type="submit">Sign in</button></div>
        </form>
        <p class="cloud-links">New here? ${link('signup', 'Create an account')} · ${link('forgot', 'Forgot password?')} · ${link('link', 'Email me a sign-in link')}</p>`,
      signup: `<form class="cloud-form cloud-signup" style="display:grid;gap:8px">
          ${emailInput()}${pwInput('password', 'new-password', 'Choose a password (6+ characters)')}
          <div class="btn-row"><button class="btn primary" type="submit">Create account</button></div>
        </form>
        <p class="cloud-links">Have an account? ${link('signin', 'Sign in')}</p>`,
      forgot: `<p class="muted">We'll email you a link. Open it on any device to choose a new password, then sign in here with it.</p>
        <form class="form-row cloud-form cloud-forgot">${emailInput()}
          <button class="btn primary" type="submit">Email me a reset link</button></form>
        <p class="cloud-links">${link('signin', 'Back to sign in')}</p>`,
      link: `<p class="muted">The link signs in the browser that opens it, so on a phone use this in the browser, not the home-screen app.</p>
        <form class="form-row cloud-form cloud-link">${emailInput()}
          <button class="btn primary" type="submit">Email me a sign-in link</button></form>
        <p class="cloud-links">${link('signin', 'Back to sign in')}</p>`,
    };
    body.innerHTML = `${intro}${err}${good}${forms[mode] || forms.signin}`;
  }

  const showError = (err) => body.insertAdjacentHTML('afterbegin', `<p class="bad" role="alert">${esc(err.message)}</p>`);

  body.addEventListener('input', (e) => { if (e.target.name === 'email') email = e.target.value.trim(); });
  body.addEventListener('click', async (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    note = '';
    if (['signin', 'signup', 'forgot', 'link'].includes(act)) {
      if (mode === 'code') clearPending();
      mode = act; draw();
      body.querySelector(email ? 'input[type=password], input[name=email]' : 'input[name=email]')?.focus();
      return;
    }
    b.disabled = true;
    if (act === 'sync') await sync();
    if (act === 'setpw') mode = 'newpw';
    if (act === 'skip') { mode = 'signin'; skipNewPassword(); }
    if (act === 'signout') { mode = 'signin'; await signOut().catch(() => {}); }
    draw();
    body.querySelector('input[name=password]')?.focus();
  });

  body.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button[type=submit]');
    const val = (n) => form.querySelector(`[name=${n}]`)?.value || '';
    const label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Please wait…';
    note = '';
    try {
      if (form.classList.contains('cloud-signin')) await signInPassword(val('email'), val('password'));
      else if (form.classList.contains('cloud-signup')) {
        if (await signUp(val('email'), val('password')) === 'confirm') {
          mode = 'signin';
          note = `Almost done: open the confirmation link we emailed to <b>${esc(email)}</b> (any device is fine), then sign in here with your password.`;
        }
      } else if (form.classList.contains('cloud-forgot')) {
        await resetPassword(val('email'));
        mode = 'signin';
        note = `Reset link sent to <b>${esc(email)}</b>. Open it, choose a new password, then sign in here with it.`;
      } else if (form.classList.contains('cloud-link')) { await sendLink(val('email')); mode = 'code'; }
      else if (form.classList.contains('cloud-code')) { await verifyCode(email, val('code')); mode = 'signin'; }
      else if (form.classList.contains('cloud-newpw')) {
        await setPassword(val('password'));
        mode = 'signin';
        note = 'Password saved. Use it to sign in on your other devices.';
      }
      draw();
    } catch (err) {
      const keep = form.classList.contains('cloud-code') ? val('code') : '';
      btn.disabled = false; btn.textContent = label;
      draw();
      if (keep) body.querySelector('input[name=code]').value = keep;
      showError(err);
    }
  });

  const onStatus = () => draw();
  window.addEventListener('cloud-status', onStatus);
  const tick = setInterval(() => { if (cloudStatus().state === 'synced' && !body.contains(document.activeElement)) draw(); }, 30000);
  draw();
  return () => { window.removeEventListener('cloud-status', onStatus); clearInterval(tick); };
}

// Generic person silhouette (our own drawing), used as the signed-in avatar.
const AVATAR = `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <circle cx="16" cy="12.5" r="5.5" fill="currentColor"/>
  <path d="M5.5 27.5c1.4-5.4 5.6-8.5 10.5-8.5s9.1 3.1 10.5 8.5" fill="currentColor"/></svg>`;

/** Put the account button in the top bar and keep it in step with the sign-in state. */
export function initAccountButton(btn) {
  const draw = () => {
    const st = cloudStatus();
    const signedIn = !!st.email && st.state !== 'signed-out';
    btn.classList.toggle('signed-in', signedIn);
    btn.dataset.sync = signedIn ? st.state : '';
    if (signedIn) {
      const note = st.state === 'error' ? 'sync failed' : st.state === 'synced' ? 'synced' : 'syncing';
      btn.innerHTML = `<span class="avatar">${AVATAR}</span><span class="sync-dot"></span>`;
      btn.setAttribute('aria-label', `Account: ${st.email}, ${note}`);
      btn.title = `${st.email} · ${note}`;
    } else {
      btn.textContent = st.state === 'loading' ? 'Signing in…' : 'Sign in';
      btn.setAttribute('aria-label', 'Sign in to sync your progress');
      btn.title = 'Sign in to sync your progress between devices';
    }
  };
  window.addEventListener('cloud-status', draw);
  btn.addEventListener('click', openAccount);
  // Back from a sign-in link: show how it went (signed in, or why not).
  window.addEventListener('cloud-link-done', () => { if (!document.querySelector('dialog.account-dialog')) openAccount(); });
  draw();
}

function openAccount() {
  const dlg = document.createElement('dialog');
  dlg.className = 'settings account-dialog';
  dlg.innerHTML = `<h2>${cloudStatus().email ? 'Your account' : 'Sign in'}</h2><div class="panel"></div>
    <div class="btn-row" style="justify-content:flex-end;margin-top:12px"><button class="btn" data-close>Close</button></div>`;
  document.body.appendChild(dlg);
  const off = cloudPanel(dlg.querySelector('.panel'));
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // backdrop
  dlg.addEventListener('close', () => { off(); dlg.remove(); });
  dlg.showModal();
  dlg.querySelector('input[name=code], input[name=password]:not([autocomplete=current-password]), input[type=email]')?.focus();
}
