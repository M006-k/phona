/* Phona · Bottom navigation */
'use strict';

/* =========================
   BOTTOM NAV
   ========================= */
function renderBottomNav() {
  const secondLabel = state.category === 'kids' ? t('navClips') : t('navPron');
  const items = [
    { id: 'dict', icon: ICONS.book(), label: t('navDict') },
    { id: 'pron', icon: ICONS.sound(), label: secondLabel },
    { id: 'pass', icon: ICONS.doc(), label: t('navPass') },
    { id: 'quiz', icon: ICONS.check(), label: t('navQuiz') }
  ];
  return `
    <nav class="bottom-nav" aria-label="Main navigation">
      ${items.map(it => `
        <button class="nav-tab ${state.tab === it.id ? 'active' : ''}" data-act="set-tab" data-val="${it.id}">
          ${it.icon}
          <span>${esc(it.label)}</span>
        </button>
      `).join('')}
    </nav>
  `;
}
