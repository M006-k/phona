/* Phona · Stage 2: College / Kids chooser */
'use strict';

/* =========================
   RENDER STAGE 2: CATEGORY TREE CHOOSER (Porcelain white, NO heavy pink)
   ========================= */
function renderChooser() {
  return `
    <main class="main-scroll">
      <div class="chooser-wrap">
        <div class="chooser-head">
          <div class="chooser-user-pill">
            <span>●</span>
            <span dir="ltr">${esc(state.email)}</span>
          </div>
          <h1>${esc(t('chooserTitle'))}</h1>
          <p>${esc(t('chooserSub'))}</p>
        </div>

        <svg class="tree-connector" viewBox="0 0 320 34" fill="none" aria-hidden="true">
          <path d="M160 0 V14 Q160 22 150 22 H82 Q72 22 72 34" stroke="#B7C8E6" stroke-width="2" stroke-linecap="round"/>
          <path d="M160 0 V14 Q160 22 170 22 H238 Q248 22 248 34" stroke="#A6D5F2" stroke-width="2" stroke-linecap="round"/>
          <circle cx="160" cy="4" r="4" fill="#1648A6"/>
        </svg>

        <div class="tree-grid">
          <button type="button" class="tree-card college-card" data-act="enter-cat" data-val="college">
            <div class="tree-card-top">
              <div class="tree-icon-box">${ICONS.openBook()}</div>
              <div>
                <div class="tree-card-title">${esc(t('collegeName'))}</div>
                <div class="tree-card-sub">${esc(t('collegeDesc'))}</div>
              </div>
            </div>
            <div class="tree-branches">
              ${I18N[state.lang].collegeTags.map(tag => `<span class="branch-tag">${esc(tag)}</span>`).join('')}
            </div>
            <span class="tree-cta">${esc(t('collegeEnter'))} →</span>
          </button>

          <button type="button" class="tree-card kids-card" data-act="enter-cat" data-val="kids">
            <div class="tree-card-top">
              <div class="tree-icon-box"><img src="${MASCOTS.bunny}" alt="Friendly bunny guide" /></div>
              <div>
                <div class="tree-card-title">${esc(t('kidsName'))}</div>
                <div class="tree-card-sub">${esc(t('kidsDesc'))}</div>
              </div>
            </div>
            <div class="tree-branches">
              ${I18N[state.lang].kidsTags.map(tag => `<span class="branch-tag">${esc(tag)}</span>`).join('')}
            </div>
            <span class="tree-cta">${esc(t('kidsEnter'))} →</span>
          </button>
        </div>

        <div class="signout-row">
          <button type="button" class="link-btn" data-act="sign-out">${esc(t('switchEmail'))}</button>
        </div>
      </div>
    </main>
  `;
}
