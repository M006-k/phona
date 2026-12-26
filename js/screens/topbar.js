/* Phona · Top bar */
'use strict';

/* =========================
   RENDER HEADER
   ========================= */
function renderTopbar() {
  let leftHtml = '';
  if (state.screen === 'splash') {
    leftHtml = `<div class="brand-chip">${ICONS.wave(20, '#1648A6')}<span>${esc(t('brand'))}</span></div>`;
  } else if (state.screen === 'auth' || state.screen === 'chooser') {
    leftHtml = `
      <div class="brand-chip">${ICONS.wave(22, '#1648A6')}<span>${esc(t('brand'))}</span></div>
      <button class="replay-btn" data-act="replay-splash" title="${esc(t('replayLaunch'))}">↻ ${esc(t('replayLaunch'))}</button>
    `;
  } else if (state.screen === 'kids-age') {
    leftHtml = `
      <button class="icon-btn" data-act="go-chooser" title="${esc(t('switchPath'))}" aria-label="${esc(t('switchPath'))}">${ICONS.back()}</button>
      <div class="brand-chip" style="color:var(--kids-pink-deep);">${esc(t('kidsName'))} · ${esc(t('pickAgeTitle'))}</div>
    `;
  } else {
    leftHtml = `
      <button class="icon-btn" data-act="go-chooser" title="${esc(t('switchPath'))}" aria-label="${esc(t('switchPath'))}">${ICONS.back()}</button>
      <div class="learner-switch">
        <button class="${state.category === 'college' ? 'active-college' : ''}" data-act="set-cat" data-val="college">${esc(t('collegeName'))}</button>
        <button class="${state.category === 'kids' ? 'active-kids' : ''}" data-act="set-cat" data-val="kids">${esc(t('kidsName'))}</button>
      </div>
    `;
  }

  const notifBtn = state.screen === 'app'
    ? `<button class="icon-btn" data-act="open-lock" title="${esc(t('lockTitle'))}" aria-label="${esc(t('lockTitle'))}">${ICONS.bell()}<span class="notif-badge"></span></button>`
    : '';
  const langToggle = (state.screen !== 'splash' && state.screen !== 'auth')
    ? `<div class="lang-pill" role="group" aria-label="Language toggle">
          <button class="${state.lang === 'en' ? 'active' : ''}" data-act="set-lang" data-val="en">EN</button>
          <button class="${state.lang === 'ar' ? 'active' : ''}" data-act="set-lang" data-val="ar">AR</button>
        </div>`
    : '';
  const rightHtml = (notifBtn || langToggle)
    ? `<div class="topbar-right">
        ${notifBtn}
        ${langToggle}
      </div>`
    : '';

  return `
    <header class="topbar">
      <div class="topbar-left">${leftHtml}</div>
      ${rightHtml}
    </header>
  `;
}
