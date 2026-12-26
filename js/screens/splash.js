/* Phona · Stage 0: launch animation timing and screen */
'use strict';

function splashRevealClass(phase) {
  if (phase === 'fade') return 'is-holding is-fading';
  if (phase === 'hold') return 'is-holding';
  return '';
}

function computeSplashRevealMetrics() {
  const phone = document.getElementById('phone');
  const icon = phone && phone.querySelector ? phone.querySelector('.splash-center .phona-app-icon.large') : null;
  if (phone && icon && typeof phone.getBoundingClientRect === 'function' && typeof icon.getBoundingClientRect === 'function') {
    const pRect = phone.getBoundingClientRect();
    const iRect = icon.getBoundingClientRect();
    if (
      pRect && iRect &&
      Number.isFinite(pRect.width) && Number.isFinite(pRect.height) &&
      Number.isFinite(iRect.width) && Number.isFinite(iRect.height) &&
      pRect.width > 0 && pRect.height > 0 && iRect.width > 0 && iRect.height > 0
    ) {
      const cx = iRect.left - pRect.left + iRect.width / 2;
      const cy = iRect.top - pRect.top + iRect.height / 2;
      const maxDist = Math.hypot(
        Math.max(cx, pRect.width - cx),
        Math.max(cy, pRect.height - cy)
      );
      const scale = Math.max(1.05, Math.ceil((maxDist / 600) * 1.12 * 100) / 100);
      return { x: `${Math.round(cx)}px`, y: `${Math.round(cy)}px`, scale };
    }
  }
  return { ...DEFAULT_REVEAL_METRICS };
}

function buildSplashRevealHtml(metrics, phaseClass) {
  const m = metrics || DEFAULT_REVEAL_METRICS;
  const cls = phaseClass ? ` ${phaseClass}` : '';
  return `
    <div class="splash-reveal-overlay${cls}" aria-hidden="true" style="--reveal-x:${m.x};--reveal-y:${m.y};--reveal-scale:${m.scale};">
      <div class="splash-reveal-circle"></div>
      <div class="splash-reveal-mark">${ICONS.wave(58, '#FFFFFF')}</div>
    </div>
  `;
}

function stopSplashTimers() {
  splashTimers.forEach(id => clearTimeout(id));
  splashTimers = [];
  if (splashInterval) { clearInterval(splashInterval); splashInterval = null; }
  state.splashReveal = null;
  splashRevealMetrics = null;
  const revealRoot = document.getElementById('splash-reveal-root');
  if (revealRoot) revealRoot.innerHTML = '';
}

function startSplashReveal() {
  const metrics = computeSplashRevealMetrics();
  stopSplashTimers();
  splashRevealMetrics = metrics;
  state.screen = 'splash';
  state.splashPhase = 'spread';
  state.splashPct = 100;
  state.splashReveal = 'expand';

  const revealRoot = document.getElementById('splash-reveal-root');
  if (revealRoot) {
    revealRoot.innerHTML = buildSplashRevealHtml(splashRevealMetrics, '');
  }
  render();

  // Once the expanding royal-blue circle covers the entire screen, render auth underneath and hold briefly
  splashTimers.push(setTimeout(() => {
    if (state.screen !== 'splash' || state.splashReveal !== 'expand') return;
    state.screen = 'auth';
    state.splashPhase = 'homescreen';
    state.splashPct = 0;
    state.splashReveal = 'hold';
    const rrHold = document.getElementById('splash-reveal-root');
    const ovHold = rrHold && rrHold.querySelector ? rrHold.querySelector('.splash-reveal-overlay') : null;
    if (ovHold && ovHold.classList) ovHold.classList.add('is-holding');
    else if (rrHold) rrHold.innerHTML = buildSplashRevealHtml(splashRevealMetrics, 'is-holding');
    render();

    // Fade the entire blue overlay out cleanly (pointer-events: none immediately on fade)
    splashTimers.push(setTimeout(() => {
      if (state.screen !== 'auth' || state.splashReveal !== 'hold') return;
      state.splashReveal = 'fade';
      const rrFade = document.getElementById('splash-reveal-root');
      const ovFade = rrFade && rrFade.querySelector ? rrFade.querySelector('.splash-reveal-overlay') : null;
      if (ovFade && ovFade.classList) ovFade.classList.add('is-fading');
      else if (rrFade) rrFade.innerHTML = buildSplashRevealHtml(splashRevealMetrics, 'is-holding is-fading');

      // Tear down overlay DOM after opacity transition completes without re-rendering auth (preserves input focus)
      splashTimers.push(setTimeout(() => {
        if (state.splashReveal !== 'fade') return;
        splashTimers = [];
        state.splashReveal = null;
        splashRevealMetrics = null;
        const rrDone = document.getElementById('splash-reveal-root');
        if (rrDone) rrDone.innerHTML = '';
      }, 540));
    }, 180));
  }, 580));
}

function startSplashLoading() {
  stopSplashTimers();
  state.screen = 'splash';
  state.splashPhase = 'loading';
  state.splashPct = 10;
  render();
  splashInterval = setInterval(() => {
    if (state.screen !== 'splash' || state.splashPhase !== 'loading') {
      stopSplashTimers();
      return;
    }
    state.splashPct = Math.min(100, state.splashPct + 14);
    render();
    if (state.splashPct >= 100) {
      clearInterval(splashInterval);
      splashInterval = null;
      splashTimers.push(setTimeout(() => {
        if (state.screen === 'splash' && state.splashPhase === 'loading') {
          startSplashReveal();
        }
      }, 260));
    }
  }, 220);
}

function beginSplashSequence() {
  stopSplashTimers();
  state.screen = 'splash';
  state.splashPhase = 'homescreen';
  state.splashPct = 0;
  render();
  splashTimers.push(setTimeout(() => {
    if (state.screen === 'splash' && state.splashPhase === 'homescreen') {
      startSplashLoading();
    }
  }, 1400));
}

/* =========================
   RENDER STAGE 0: MOBILE APP ICON LAUNCH & SPLASH SIMULATION
   ========================= */
function renderSplash() {
  const statusBar = `
    <div class="splash-status">
      <span>${esc(clockNow())}</span>
      <span class="splash-status-icons">
        <span>5G</span>
        <svg width="18" height="10" viewBox="0 0 20 11" fill="none"><rect x="1" y="1" width="15" height="9" rx="2" stroke="currentColor" stroke-width="1.3"/><rect x="3" y="3" width="10" height="5" rx="1" fill="currentColor"/><rect x="17" y="3.5" width="2" height="4" rx="0.8" fill="currentColor"/></svg>
      </span>
    </div>
  `;

  if (state.splashPhase === 'homescreen') {
    const cells = [];
    for (let i = 0; i < 12; i++) {
      if (i === 5) {
        cells.push(`
          <button type="button" class="phona-launch-slot" data-act="launch-now" aria-label="Open Phona">
            <span class="phona-icon-ripple"></span>
            <span class="phona-app-icon">${ICONS.wave(32, '#FFFFFF')}</span>
            <span class="phona-app-name">${esc(t('brand'))}</span>
          </button>
        `);
      } else {
        cells.push(`<div style="display:flex;flex-direction:column;align-items:center;"><div class="fake-app-tile"></div><div class="fake-app-label"></div></div>`);
      }
    }
    return `
      <main class="splash-stage">
        ${statusBar}
        <div style="text-align:center;margin-top:8px;">
          <span style="display:inline-block;padding:5px 12px;border-radius:9999px;background:#EAF1FC;color:#1648A6;font-size:11.5px;font-weight:700;">
            ${esc(t('splashHomeBadge'))}
          </span>
        </div>
        <div class="splash-home-grid">${cells.join('')}</div>
        <div>
          <div class="splash-dock">
            <div class="fake-app-tile"></div>
            <div class="fake-app-tile"></div>
            <div class="fake-app-tile"></div>
            <div class="fake-app-tile"></div>
          </div>
          <div class="splash-foot">
            <span class="splash-hint">${esc(t('splashTapHint'))}</span>
            <button type="button" class="skip-pill" data-act="skip-splash">${esc(t('skipBtn'))} →</button>
          </div>
        </div>
      </main>
    `;
  }

  const cap = state.splashPct < 38
    ? t('splashStep1')
    : state.splashPct < 78
      ? t('splashStep2')
      : t('splashStep3');

  return `
    <main class="splash-stage">
      ${statusBar}
      <div class="splash-center">
        <div class="splash-rings">
          <div class="phona-app-icon large">${ICONS.wave(46, '#FFFFFF')}</div>
        </div>
        <div>
          <div class="splash-wordmark">${esc(t('brand'))}</div>
          <div style="font-size:13px;color:var(--ink-muted);margin-top:2px;font-weight:600;">${esc(t('splashTagline'))}</div>
        </div>
        <div class="splash-eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="splash-track"><div class="splash-fill" style="width:${state.splashPct}%;"></div></div>
        <div class="splash-caption">${esc(cap)}</div>
      </div>
      <div class="splash-foot">
        <span class="splash-hint" style="font-family:var(--font-mono);">${state.splashPct}%</span>
        <button type="button" class="skip-pill" data-act="skip-splash">${esc(t('skipBtn'))} →</button>
      </div>
    </main>
  `;
}
