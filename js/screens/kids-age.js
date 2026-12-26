/* Phona · Stage 2B: exact age picker */
'use strict';

/* =========================
   RENDER STAGE 2B: DEDICATED EXACT INDIVIDUAL KIDS AGE CHOOSER (3-16)
   ========================= */
function renderKidsAgeStage() {
  const ages = Array.from({ length: 14 }, (_, i) => i + 3); // 3..16 inclusive
  const prof = getAgeProfile(state.kidsExactAge);
  const isTen = state.kidsExactAge === 10;

  return `
    <main class="main-scroll">
      <div class="exact-age-wrap">
        <div class="exact-age-hero">
          <img src="${prof.icon}" alt="Age guide icon" />
          <h1>${esc(t('exactAgeTitle'))}</h1>
          <p>${esc(t('exactAgeSub'))}</p>
        </div>

        <div class="exact-age-panel">
          <div class="exact-age-grid">
            ${ages.map(n => `
              <button type="button" class="num-age-btn ${n > 10 ? 'teen-band' : ''} ${state.kidsExactAge === n ? 'active' : ''}" data-act="pick-exact-age" data-val="${n}" aria-label="${esc(t('exactAgeBadge', { n }))}">
                <span>${n}</span>
              </button>
            `).join('')}
          </div>
          <div class="age-legend">
            <span><i style="background:#FF6BA9;"></i>${esc(t('legendPrimary'))}</span>
            <span><i style="background:#3BB7F5;"></i>${esc(t('legendTeen'))}</span>
          </div>
        </div>

        <div class="age-preview-card">
          <div class="age-preview-head">
            <img src="${prof.icon}" alt="Selected mascot" />
            <div>
              <strong>${esc(t('exactAgeBadge', { n: state.kidsExactAge }))}</strong>
              <span>${esc(state.lang === 'ar' ? prof.stageAr : prof.stageEn)}</span>
            </div>
          </div>
          <p style="font-size:12.5px;line-height:1.5;color:var(--kids-muted);">
            ${esc(state.lang === 'ar' ? prof.descAr : prof.descEn)}
          </p>
          <div class="tree-branches">
            ${(state.lang === 'ar' ? prof.chipsAr : prof.chipsEn).map(c => `<span class="branch-tag" style="background:rgba(255,255,255,0.88);color:var(--kids-pink-deep);">${esc(c)}</span>`).join('')}
          </div>

          ${isTen ? `
            <div style="padding-top:4px;border-top:1px dashed rgba(255,118,178,0.28);">
              <div style="font-size:11.5px;font-weight:800;color:var(--kids-ink);margin-bottom:6px;">${esc(t('age10BridgeNote'))}</div>
              <div class="age-grid">
                <button type="button" class="age-btn ${state.age10Track === '3-10' ? 'active' : ''}" style="justify-content:center;padding:8px;" data-act="set-age10-track" data-val="3-10">
                  <strong style="font-size:12px;">${esc(t('age10BasicsOpt'))}</strong>
                </button>
                <button type="button" class="age-btn ${state.age10Track === '10-16' ? 'active' : ''}" style="justify-content:center;padding:8px;" data-act="set-age10-track" data-val="10-16">
                  <strong style="font-size:12px;">${esc(t('age10SlangOpt'))}</strong>
                </button>
              </div>
            </div>
          ` : ''}

          <button type="button" class="btn-solid" style="width:100%;padding:12px;border-radius:14px;font-size:14px;" data-act="confirm-exact-age">
            ${esc(t('startAtAge', { n: state.kidsExactAge }))} →
          </button>
        </div>
      </div>
    </main>
  `;
}
