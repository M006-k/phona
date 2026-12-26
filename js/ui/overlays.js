/* Phona · Pop-ups: lock screen, streak, IPA, word sheet */
'use strict';

/* =========================
   OVERLAYS: WORD SHEET / STREAK / IPA / LOCK-SCREEN NOTIFICATION
   ========================= */
function renderOverlays() {
  const root = document.getElementById('overlay-root');
  if (!state.activeSheet) {
    root.innerHTML = '';
    return;
  }

  if (state.activeSheet === 'lock') {
    const words = getActiveWords();
    const nw = words[state.notifIndex % words.length];
    const nk = `notif_${nw.id}`;
    const nowLabel = state.category === 'college'
      ? (state.lang === 'ar' ? 'الجامعة · كلمة اليوم' : 'College · Word of the Day')
      : state.kidsAge === '3-10'
        ? (state.lang === 'ar' ? 'الأطفال 3–10 · كلمة اليوم' : 'Kids 3–10 · Word of the Day')
        : (state.lang === 'ar' ? 'الأطفال 10–16 · عامية اليوم' : 'Kids 10–16 · Slang of the Day');

    root.innerHTML = `
      <div class="lockscreen-overlay" role="dialog" aria-modal="true" aria-label="${esc(t('lockTitle'))}">
        <div class="ls-top">
          <div class="ls-date">${esc(new Date().toLocaleDateString(state.lang === 'ar' ? 'ar' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }))}</div>
          <div class="ls-clock">${esc(clockNow())}</div>
          <span class="ls-label">${esc(t('lockPreviewLabel'))}</span>
        </div>

        <div>
          <div class="ls-notif-card">
            <div class="ls-notif-head">
              <span class="ls-app-badge">${ICONS.wave(14, state.category === 'kids' ? '#C2256E' : '#0F3D8C')} ${esc(t('brand').toUpperCase())} · ${esc(nowLabel)}</span>
              <span>${esc(t('nowShort'))}</span>
            </div>
            <div class="ls-word">
              <span>${esc(nw.word)}</span>
              <span class="ls-ar">${esc(nw.ar)}</span>
            </div>
            <div class="ls-body">
              <div style="font-family:var(--font-mono);font-size:11.5px;color:#52607A;margin-bottom:4px;direction:ltr;">
                US ${esc(nw.usIpa)} · UK ${esc(nw.ukIpa)}
              </div>
              <div>${esc(state.lang === 'ar' ? nw.exampleAr : nw.exampleEn)}</div>
            </div>
            <div class="ls-actions">
              <button class="ls-btn" data-act="speak-raw" data-text="${esc(nw.word)}" data-dialect="us" data-key="${nk}_us">${waveHtml(nk + '_us')} US</button>
              <button class="ls-btn" data-act="speak-raw" data-text="${esc(nw.word)}" data-dialect="uk" data-key="${nk}_uk">${waveHtml(nk + '_uk')} UK</button>
              <button class="ls-btn primary" data-act="notif-open-word" data-id="${nw.id}">${esc(t('lockOpenDict'))}</button>
            </div>
          </div>

          <div class="ls-schedule">
            <div style="font-weight:700;">${esc(t('lockSchedTitle'))}</div>
            <div class="ls-times">
              ${['08:00 AM', '12:30 PM', '07:00 PM'].map(tm => `<button class="ls-time-btn ${state.notifTime === tm ? 'active' : ''}" data-act="set-notif-time" data-val="${tm}">${tm}</button>`).join('')}
            </div>
            <div style="margin-top:8px;font-size:11.5px;color:rgba(255,255,255,0.74);line-height:1.45;">
              ${esc(t('lockNote'))}
            </div>
          </div>

          <div style="display:flex;gap:8px;margin-top:10px;">
            <button class="ls-dismiss" style="margin-top:0;" data-act="next-notif">${esc(t('lockNext'))}</button>
            <button class="ls-dismiss" style="margin-top:0;background:rgba(255,255,255,0.28);" data-act="close-sheet">${esc(t('lockDismiss'))}</button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (state.activeSheet === 'streak') {
    const doneSet = new Set(curTree().days || []);
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = daysAgo(6 - i);
      return {
        label: d.toLocaleDateString(state.lang === 'ar' ? 'ar' : 'en-GB', { weekday: 'short' }),
        done: doneSet.has(dayKey(d)),
        today: i === 6
      };
    });
    const soft = state.category === 'kids' ? 'var(--kids-pink-soft)' : 'var(--col-accent-soft)';
    root.innerHTML = `
      <div class="overlay center" data-act="close-backdrop">
        <div class="sheet" role="dialog" aria-modal="true">
          <div class="sheet-head">
            <div>
              <h3 style="font-size:19px;font-weight:800;">${esc(t('streakSheetTitle'))}</h3>
              <p style="font-size:12.5px;color:var(--ink-muted);margin-top:3px;">${esc(t('streakSheetSub'))}</p>
            </div>
            <button class="close-btn" data-act="close-sheet">×</button>
          </div>
          <div style="text-align:center;padding:12px 0;">
            <div style="font-size:44px;font-weight:800;color:${state.category === 'kids' ? 'var(--kids-pink-deep)' : 'var(--col-primary)'};">${state.streakDays}</div>
            <div style="font-size:13px;font-weight:700;color:var(--ink-muted);">${esc(t('streakTitle', { n: state.streakDays }))} · ${esc(t('streakToday', { d: state.todayGoals }))}</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:10px 0 14px;direction:ltr;">
            ${week.map(d => `
              <div style="text-align:center;padding:8px 2px;border-radius:12px;background:${d.done ? soft : d.today ? '#FEF3C7' : '#F1F3F7'};">
                <div style="font-size:10px;font-weight:700;color:var(--ink-muted);white-space:nowrap;overflow:hidden;">${esc(d.label)}</div>
                <div style="font-size:14px;margin-top:3px;">${d.done ? '✓' : d.today ? `${state.todayGoals}/3` : '·'}</div>
              </div>
            `).join('')}
          </div>
          <p style="font-size:12px;line-height:1.5;color:var(--ink-muted);margin:-4px 0 12px;">${esc(t('streakNoteReal'))}</p>
          <button class="btn-solid" style="width:100%;" data-act="bonus-checkin">
            ${esc(state.todayGoals >= 3 ? t('todayDone') : t('markToday'))}
          </button>
        </div>
      </div>
    `;
    return;
  }

  if (state.activeSheet === 'ipa') {
    root.innerHTML = `
      <div class="overlay" data-act="close-backdrop">
        <div class="sheet" role="dialog" aria-modal="true">
          <div class="sheet-handle"></div>
          <div class="sheet-head">
            <div>
              <h3 style="font-size:18px;font-weight:800;color:var(--col-primary);">${esc(t('ipaSheetTitle'))}</h3>
              <p style="font-size:12.5px;color:var(--col-muted);margin-top:2px;">${esc(t('ipaSheetSub'))}</p>
            </div>
            <button class="close-btn" data-act="close-sheet">×</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${IPA_GUIDE.map(item => `
              <div class="detail-box" style="margin-top:0;display:flex;align-items:center;gap:12px;">
                <span style="font-family:var(--font-mono);font-size:17px;font-weight:800;color:var(--col-primary);min-width:68px;direction:ltr;">${esc(item.sym)}</span>
                <div>
                  <div style="font-size:13px;font-weight:700;direction:ltr;text-align:start;">${esc(item.ex)}</div>
                  <div style="font-family:var(--font-ar);font-size:12px;color:var(--col-muted);">${esc(item.ar)}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (state.activeSheet === 'word') {
    const w = findWordAny(state.activeWordId);
    if (!w) { root.innerHTML = ''; return; }
    const qState = state.wordQuizState[w.id];
    const isVowel = ch => 'aeiou'.includes(ch.toLowerCase());
    const usKey = `sh_${w.id}_us`, ukKey = `sh_${w.id}_uk`;
    const exUs = `ex_${w.id}_us`, exUk = `ex_${w.id}_uk`;
    const tipText = w.grammarEn
      ? (state.lang === 'ar' ? w.grammarAr : w.grammarEn)
      : w.nativeTipEn
        ? (state.lang === 'ar' ? w.nativeTipAr : w.nativeTipEn)
        : (state.lang === 'ar' ? w.tipAr : w.tipEn);
    const tipHead = w.grammarEn ? t('grammarTitle') : w.nativeTipEn ? t('nativeTipTitle') : t('phoneticTipTitle');

    root.innerHTML = `
      <div class="overlay" data-act="close-backdrop">
        <div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(w.word)}">
          <div class="sheet-handle"></div>
          <div class="sheet-head">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h3 style="font-size:24px;font-weight:800;color:${w.id.startsWith('k_') || w.id.startsWith('t_') ? 'var(--kids-pink-deep)' : 'var(--col-primary)'};">${esc(w.word)}</h3>
                <span class="pos-pill">${esc(w.tag)}</span>
              </div>
              <div class="word-ar" style="font-size:17px;margin-top:3px;">${esc(w.ar)}</div>
            </div>
            <button class="close-btn" data-act="close-sheet">×</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:7px;align-items:center;direction:ltr;">
            <button class="audio-chip ${state.playingKey === usKey ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(w.word)}" data-dialect="us" data-key="${usKey}">
              ${waveHtml(usKey)} <strong>US</strong> <span class="ipa">${esc(w.usIpa)}</span>
            </button>
            <button class="audio-chip uk ${state.playingKey === ukKey ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(w.word)}" data-dialect="uk" data-key="${ukKey}">
              ${waveHtml(ukKey)} <strong>UK</strong> <span class="ipa">${esc(w.ukIpa)}</span>
            </button>
            <div class="speed-pill">
              <button class="${state.speed === 0.75 ? 'active' : ''}" data-act="set-speed" data-val="0.75">0.75x</button>
              <button class="${state.speed === 1.0 ? 'active' : ''}" data-act="set-speed" data-val="1.0">1.0x</button>
            </div>
          </div>

          <div class="detail-box">
            <h4>${esc(t('syllablesTitle'))}</h4>
            ${w.letters ? `
              <div class="tile-row">
                ${w.letters.map(l => `<button class="letter-tile big ${isVowel(l) ? 'vowel' : ''}" data-act="speak-raw" data-text="${l}" data-dialect="${state.dialect}" data-key="lt_${l}">${l.toUpperCase()}</button>`).join('')}
              </div>
            ` : `<div style="font-family:var(--font-mono);font-size:14px;font-weight:700;direction:ltr;">${esc(w.syllables)}</div>`}
          </div>

          <div class="detail-box">
            <h4>${esc(tipHead)}</h4>
            <p style="font-size:13px;line-height:1.55;">${esc(tipText)}</p>
          </div>

          ${w.clipPhrase ? `
            <div class="clip-stage ${state.clipPlayingId === w.id ? 'animating' : ''}" style="margin-top:10px;">
              <span class="clip-badge">${esc(t('animatedClip'))}</span>
              <img class="clip-owl" src="${MASCOTS.owl}" alt="Owl mascot" />
              <div class="clip-phrase">“${esc(w.clipPhrase)}”</div>
              <div class="clip-caption">${esc(state.lang === 'ar' ? w.clipLineAr : w.clipLineEn)}</div>
              <div class="clip-progress"><span></span></div>
              <button class="btn-solid" style="padding:6px 12px;font-size:12px;" data-act="play-clip" data-id="${w.id}">
                ${state.clipPlayingId === w.id ? '⏸ ' + esc(t('stopClip')) : '▶ ' + esc(t('playClip'))}
              </button>
            </div>
          ` : ''}

          <div class="detail-box">
            <h4>${esc(t('exampleTitle'))}</h4>
            <p style="font-size:14px;font-weight:600;line-height:1.5;direction:ltr;text-align:left;">“${esc(w.exampleEn)}”</p>
            <p style="font-family:var(--font-ar);font-size:13px;color:var(--ink-muted);margin-top:4px;direction:rtl;text-align:right;">${esc(w.exampleAr)}</p>
            <div style="display:flex;gap:6px;margin-top:8px;direction:ltr;">
              <button class="audio-chip ${state.playingKey === exUs ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(w.exampleEn)}" data-dialect="us" data-key="${exUs}">${waveHtml(exUs)} ${esc(t('voiceoverUs'))}</button>
              <button class="audio-chip uk ${state.playingKey === exUk ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(w.exampleEn)}" data-dialect="uk" data-key="${exUk}">${waveHtml(exUk)} ${esc(t('voiceoverUk'))}</button>
            </div>
          </div>

          <div class="detail-box">
            <h4>${esc(t('quizTitle'))}</h4>
            <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">${esc(state.lang === 'ar' ? w.quiz.qAr : w.quiz.qEn)}</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${w.quiz.options.map((opt, idx) => {
                const cls = qState ? (idx === w.quiz.answer ? 'correct' : (qState.picked === idx ? 'wrong' : '')) : '';
                return `<button class="choice-btn ${cls}" style="text-align:start;padding:9px 12px;font-size:13px;" data-act="ans-word-quiz" data-id="${w.id}" data-idx="${idx}">${esc(opt)}</button>`;
              }).join('')}
            </div>
            ${qState ? `<div class="feedback-banner ${qState.ok ? 'ok' : 'err'}">${esc(qState.ok ? t('correctAns') : t('wrongAns'))}</div>` : ''}
          </div>
        </div>
      </div>
    `;
  }
}
