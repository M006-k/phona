/* Phona · Streak bar, dialect + speed row, kids age card */
'use strict';

/* =========================
   SHARED STREAK & DIALECT HEADER INSIDE TREES
   ========================= */
function renderStreakAndControls() {
  const doneSet = new Set(curTree().days || []);
  const dots = Array.from({ length: 7 }, (_, i) => {
    const key = dayKey(daysAgo(6 - i));
    const cls = doneSet.has(key) ? 'done' : (i === 6 ? 'today' : '');
    return `<span class="s-dot ${cls}"></span>`;
  }).join('');
  const streakHead = state.streakDays > 0 ? t('streakTitle', { n: state.streakDays }) : t('streakZero');

  const ageProf = getAgeProfile(state.kidsExactAge);
  const kidsExtras = state.category === 'kids' ? `
    <div class="age-picker-card">
      <div class="age-summary-chip-row">
        <div class="age-pill-inline">
          <img src="${ageProf.icon}" alt="Age guide" />
          <div>
            <strong style="display:block;font-size:13px;color:var(--kids-ink);">${esc(t('exactAgeBadge', { n: state.kidsExactAge }))}</strong>
            <span style="display:block;font-size:11px;color:var(--kids-pink-deep);font-weight:700;">${esc(state.lang === 'ar' ? ageProf.stageAr : ageProf.stageEn)}</span>
          </div>
        </div>
        <button class="btn-soft" style="border-radius:9999px;padding:7px 12px;font-size:12px;" data-act="open-exact-age">${esc(t('changeExactAge'))}</button>
      </div>
      ${state.kidsExactAge === 10 ? `
        <div class="age-grid" style="margin-top:9px;">
          <button class="age-btn ${state.kidsAge === '3-10' ? 'active' : ''}" style="justify-content:center;padding:7px;" data-act="set-age10-track" data-val="3-10">
            <strong style="font-size:12px;">${esc(t('age10BasicsOpt'))}</strong>
          </button>
          <button class="age-btn ${state.kidsAge === '10-16' ? 'active' : ''}" style="justify-content:center;padding:7px;" data-act="set-age10-track" data-val="10-16">
            <strong style="font-size:12px;">${esc(t('age10SlangOpt'))}</strong>
          </button>
        </div>
      ` : ''}
    </div>

    <div class="kids-banner">
      <img src="${ageProf.icon}" alt="Mascot friend" />
      <div>
        <h2>${esc(state.lang === 'ar' ? ageProf.bannerTitleAr : ageProf.bannerTitleEn)}</h2>
        <p>${esc(state.lang === 'ar' ? ageProf.bannerSubAr : ageProf.bannerSubEn)}</p>
      </div>
    </div>
  ` : '';

  return `
    <button type="button" class="streak-bar" data-act="open-streak">
      <div class="streak-left">
        <div class="streak-flame">${state.category === 'kids' ? '⭐' : '🔥'}</div>
        <div>
          <div class="streak-title">${esc(streakHead)}</div>
          <div class="streak-sub">${esc(t('streakToday', { d: state.todayGoals }))} · ${esc(t('streakTap'))}</div>
        </div>
      </div>
      <div class="streak-dots">${dots}</div>
    </button>

    <div class="dialect-row">
      <span class="dialect-label">${esc(t('dialectLabel'))}</span>
      <div style="display:flex;align-items:center;gap:6px;">
        <div class="speed-pill">
          <button class="${state.speed === 0.75 ? 'active' : ''}" data-act="set-speed" data-val="0.75">${esc(state.category === 'kids' ? t('slowKid') : t('speedSlow'))}</button>
          <button class="${state.speed === 1.0 ? 'active' : ''}" data-act="set-speed" data-val="1.0">${esc(state.category === 'kids' ? t('normKid') : t('speedNormal'))}</button>
        </div>
        <div class="dialect-toggle">
          <button class="${state.dialect === 'us' ? 'active' : ''}" data-act="set-dialect" data-val="us">US</button>
          <button class="${state.dialect === 'uk' ? 'active' : ''}" data-act="set-dialect" data-val="uk">UK</button>
        </div>
      </div>
    </div>
    ${kidsExtras}
  `;
}
