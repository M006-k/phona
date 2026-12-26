/* Phona · Stage 1: sign-in screen */
'use strict';

/* =========================
   RENDER STAGE 1: AUTH (Porcelain white + blue word scroll, ZERO pink)
   ========================= */
function renderAuth() {
  const row1 = [
    ['phoneme', '/ˈfoʊ.niːm/'], ['schedule', '/ˈskedʒ.uːl/'], ['syntax', '/ˈsɪn.tæks/'],
    ['metaphor', '/ˈmet.ə.fɔːr/'], ['paradigm', '/ˈpær.ə.daɪm/'], ['ephemeral', '/ɪˈfem.ər.əl/']
  ];
  const row2 = [
    ['walk · يمشي', 'WAWK'], ['smile · يبتسم', 'SMY-ul'], ['no cap · بجد', 'slang'],
    ['catch up', '/kætʃ ʌp/'], ['catalyst', '/ˈkæt.əl.ɪst/'], ['vibe · أجواء', '/vaɪb/']
  ];
  const mkRow = (items, solidAlt) => [...items, ...items].map(([w, ipa], i) => `
    <span class="marquee-chip ${solidAlt && i % 3 === 0 ? 'solid' : ''}">
      <span>${esc(w)}</span>
      <span class="m-ipa">${esc(ipa)}</span>
    </span>`).join('');

  return `
    <main class="main-scroll">
      <div class="auth-wrap">
        <div class="marquee-band" aria-hidden="true">
          <div class="marquee-row">${mkRow(row1, true)}</div>
          <div class="marquee-row rev">${mkRow(row2, false)}</div>
        </div>

        <div class="auth-hero">
          <div class="auth-logo-mark">${ICONS.wave(32, '#FFFFFF')}</div>
          <h1>${esc(t('heroTitle'))}</h1>
        </div>

        <form class="auth-card" id="auth-form" novalidate>
          <h2>${esc(t('signInTitle'))}</h2>
          <label class="field-label" for="email-in">${esc(t('emailLabel'))}</label>
          <input id="email-in" class="text-input" type="email" value="${esc(state.email)}" placeholder="${esc(t('emailPlaceholder'))}" autocomplete="email" dir="ltr" />
          <div id="email-err" class="input-error" style="display:none;"></div>
          <button type="submit" class="btn-primary-blue">${esc(t('continueBtn'))} →</button>
          <div class="demo-row">
            <button type="button" class="link-btn" data-act="demo-email">${esc(t('demoBtn'))}</button>
          </div>
        </form>

        <div class="notif-note-strip">
          <span style="flex-shrink:0;">${ICONS.bell()}</span>
          <span>${esc(t('notifStrip'))}</span>
        </div>
      </div>
    </main>
  `;
}
