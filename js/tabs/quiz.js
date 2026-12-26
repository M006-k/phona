/* Phona · Tab 4: Quiz */
'use strict';

/* =========================
   TAB 4: QUIZ RUNNER
   ========================= */
function ensureQuizOrder() {
  const words = getActiveWords();
  const valid = state.quizOrder.length === 5 && state.quizOrder.every(id => words.some(w => w.id === id));
  if (!valid) {
    state.quizOrder = words.slice(0, 5).map(w => w.id);
    state.quizIdx = 0;
    state.quizScore = 0;
    state.quizPicked = null;
    state.quizDone = false;
  }
}

function renderQuizTab() {
  ensureQuizOrder();
  const words = getActiveWords();
  const total = state.quizOrder.length;

  if (state.quizDone) {
    return `
      <div class="sec-head"><h2>${esc(t('quizRunnerTitle'))}</h2></div>
      <div class="lab-card" style="text-align:center;padding:24px 16px;">
        ${state.category === 'kids' ? `<img src="${getAgeProfile(state.kidsExactAge).icon}" alt="Mascot" style="width:86px;height:86px;border-radius:26px;object-fit:cover;border:3.5px solid #fff;box-shadow:0 8px 22px rgba(255,98,165,0.2);margin-bottom:10px;" />` : `<div style="font-size:38px;margin-bottom:6px;">🎯</div>`}
        <h3 style="font-size:21px;margin-bottom:6px;">${esc(t('scoreMsg', { s: state.quizScore, t: total }))}</h3>
        <p>${esc(state.streakDays > 0 ? t('streakTitle', { n: state.streakDays }) : t('streakZero'))}</p>
        <button class="btn-solid" style="margin-top:14px;" data-act="restart-quiz">${esc(t('restartQuiz'))}</button>
      </div>
    `;
  }

  const curWord = words.find(w => w.id === state.quizOrder[state.quizIdx]) || words[0];
  const pct = Math.round(((state.quizIdx + (state.quizPicked !== null ? 1 : 0)) / total) * 100);
  const qk = `qr_${curWord.id}`;

  return `
    <div class="sec-head">
      <h2>${esc(t('quizRunnerTitle'))}</h2>
      <span class="sec-meta">${esc(t('questionOf', { i: state.quizIdx + 1, t: total }))}</span>
    </div>
    <div class="progress-bar-bg" style="margin-bottom:12px;"><div class="progress-bar-fill" style="width:${pct}%;"></div></div>

    <div class="lab-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <div>
          <div class="word-en" style="font-size:21px;">${esc(curWord.word)}</div>
          <div class="word-ar" style="font-size:13.5px;">${esc(curWord.ar)}</div>
        </div>
        <button class="audio-chip ${state.playingKey === qk ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(curWord.word)}" data-dialect="${state.dialect}" data-key="${qk}">
          ${waveHtml(qk)} ${state.dialect.toUpperCase()}
        </button>
      </div>
      <div style="font-size:14px;font-weight:700;margin:10px 0 12px;line-height:1.45;">
        ${esc(state.lang === 'ar' ? curWord.quiz.qAr : curWord.quiz.qEn)}
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${curWord.quiz.options.map((opt, idx) => {
          const cls = state.quizPicked !== null
            ? (idx === curWord.quiz.answer ? 'correct' : (state.quizPicked === idx ? 'wrong' : ''))
            : '';
          return `<button class="choice-btn ${cls}" style="text-align:start;" data-act="ans-quiz" data-idx="${idx}" ${state.quizPicked !== null ? 'disabled' : ''}>${esc(opt)}</button>`;
        }).join('')}
      </div>

      ${state.quizPicked !== null ? `
        <div class="feedback-banner ${state.quizPicked === curWord.quiz.answer ? 'ok' : 'err'}">
          ${esc(state.quizPicked === curWord.quiz.answer ? t('correctAns') : t('wrongAns'))}
        </div>
        <button class="btn-solid" style="width:100%;margin-top:12px;" data-act="next-quiz">
          ${esc(state.quizIdx + 1 >= total ? t('finishQuiz') : t('nextQ'))} →
        </button>
      ` : ''}
    </div>
  `;
}
