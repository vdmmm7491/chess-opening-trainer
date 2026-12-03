// The "Game plan" window on the home page cards: what to aim for in an opening, and its strong
// and weak points (text in js/game-plans.js).
import { GAME_PLANS } from '../game-plans.js';
import { esc } from '../ui.js';

/** Open the game plan for `opening` in a dialog. */
export function openGamePlan(opening) {
  const gp = GAME_PLANS[opening.id];
  if (!gp) return;
  const list = (items) => `<ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
  const dlg = document.createElement('dialog');
  dlg.className = 'settings game-plan';
  dlg.setAttribute('aria-labelledby', 'gp-title');
  dlg.innerHTML = `<h2 id="gp-title">${esc(opening.name)} <span class="tag ${opening.side}">${opening.side === 'w' ? 'White' : 'Black'}</span></h2>
    <p class="gp-tagline muted">${esc(opening.description)}</p>
    <h3>📋 The plan</h3>
    <p class="gp-plan">${esc(gp.plan)}</p>
    <div class="gp-cols">
      <section class="gp-good"><h3>Strengths</h3>${list(gp.strengths)}</section>
      <section class="gp-bad"><h3>Weaknesses</h3>${list(gp.weaknesses)}</section>
    </div>
    <div class="btn-row" style="justify-content:flex-end;margin-top:14px">
      <a class="btn primary" href="#/train/${encodeURIComponent(opening.id)}?mode=learn">Learn the lines</a>
      <button class="btn" type="button" data-close>Close</button></div>`;
  document.body.appendChild(dlg);
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.querySelector('a.btn').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // backdrop
  dlg.addEventListener('close', () => dlg.remove());
  dlg.showModal();
  dlg.querySelector('[data-close]').focus({ preventScroll: true });
  dlg.scrollTop = 0;
}
