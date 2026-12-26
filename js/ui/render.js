/* Phona · Main render: picks the screen and draws it */
'use strict';

/* =========================
   MAIN RENDER
   ========================= */
function render() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-ar', state.lang === 'ar');

  const phone = document.getElementById('phone');
  const theme = (state.screen === 'splash' || state.screen === 'auth' || state.screen === 'chooser')
    ? 'porcelain'
    : (state.screen === 'kids-age' || state.category === 'kids')
      ? 'kids'
      : 'college';
  phone.setAttribute('data-theme', theme);

  const app = document.getElementById('app');
  const activeEl = document.activeElement;
  const wasSearch = activeEl && activeEl.id === 'dict-search';
  const selStart = wasSearch ? activeEl.selectionStart : null;

  if (state.screen === 'splash') {
    app.innerHTML = renderTopbar() + renderSplash();
  } else if (state.screen === 'auth') {
    app.innerHTML = renderTopbar() + renderAuth();
  } else if (state.screen === 'chooser') {
    app.innerHTML = renderTopbar() + renderChooser();
  } else if (state.screen === 'kids-age') {
    app.innerHTML = renderTopbar() + renderKidsAgeStage();
  } else {
    const tabContent =
      state.tab === 'dict' ? renderDictTab() :
      state.tab === 'pron' ? renderPronTab() :
      state.tab === 'pass' ? renderPassagesTab() :
      renderQuizTab();

    app.innerHTML = `
      ${renderTopbar()}
      <main class="main-scroll has-nav">
        <div class="section-pad">
          ${renderStreakAndControls()}
          ${tabContent}
        </div>
      </main>
      ${renderBottomNav()}
    `;
  }

  renderOverlays();

  const revealRoot = document.getElementById('splash-reveal-root');
  if (revealRoot) {
    if (state.splashReveal) {
      const wantHold = state.splashReveal === 'hold' || state.splashReveal === 'fade';
      const wantFade = state.splashReveal === 'fade';
      const cls = splashRevealClass(state.splashReveal);
      if (!revealRoot.innerHTML) {
        revealRoot.innerHTML = buildSplashRevealHtml(splashRevealMetrics, cls);
      } else {
        const ov = revealRoot.querySelector ? revealRoot.querySelector('.splash-reveal-overlay') : null;
        if (ov && ov.classList && typeof ov.classList.toggle === 'function') {
          ov.classList.toggle('is-holding', wantHold);
          ov.classList.toggle('is-fading', wantFade);
        } else {
          const hasHold = revealRoot.innerHTML.includes('is-holding');
          const hasFade = revealRoot.innerHTML.includes('is-fading');
          if (hasHold !== wantHold || hasFade !== wantFade) {
            revealRoot.innerHTML = buildSplashRevealHtml(splashRevealMetrics, cls);
          }
        }
      }
    } else if (state.screen === 'splash' && state.splashPhase === 'spread') {
      if (!revealRoot.innerHTML || revealRoot.innerHTML.includes('is-holding') || revealRoot.innerHTML.includes('is-fading')) {
        revealRoot.innerHTML = buildSplashRevealHtml(splashRevealMetrics, '');
      }
    } else if (revealRoot.innerHTML) {
      revealRoot.innerHTML = '';
    }
  }

  if (wasSearch) {
    const ns = document.getElementById('dict-search');
    if (ns) {
      ns.focus();
      if (selStart !== null) {
        try { ns.setSelectionRange(selStart, selStart); } catch (e) {}
      }
    }
  }
}
