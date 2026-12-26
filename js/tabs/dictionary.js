/* Phona · Tab 1: Dictionary */
'use strict';

/* =========================
   TAB 1: DICTIONARY (Replaces Word of the Day inside main UI!)
   ========================= */
function renderDictTab() {
  const allWords = getActiveWords();
  const tags = ['All', ...new Set(allWords.map(w => w.tag))];
  if (!tags.includes(state.filter)) state.filter = 'All';

  const q = state.search.trim().toLowerCase();
  const words = allWords.filter(w => {
    const okTag = state.filter === 'All' || w.tag === state.filter;
    const okQ = !q || w.word.toLowerCase().includes(q) || w.ar.includes(q) || w.tag.toLowerCase().includes(q);
    return okTag && okQ;
  });

  const cards = words.length ? words.map(w => {
    const mastered = state.masteredIds.includes(w.id);
    const isVowel = ch => 'aeiou'.includes(ch.toLowerCase());
    const tiles = (state.category === 'kids' && state.kidsAge === '3-10' && w.letters)
      ? `<div class="tile-row">${w.letters.map(l => `<span class="letter-tile ${isVowel(l) ? 'vowel' : ''}">${l.toUpperCase()}</span>`).join('')}</div>`
      : '';

    const posCls = w.pos === 'noun' ? 'noun' : w.pos === 'verb' ? 'verb' : w.pos === 'adj' ? 'adj' : w.pos === 'slang' ? 'slang' : '';
    const usKey = `w_${w.id}_us`;
    const ukKey = `w_${w.id}_uk`;
    const exUsKey = `wex_${w.id}_us`;
    const exUkKey = `wex_${w.id}_uk`;
    const quizOpen = state.cardQuizId === w.id;
    const qState = state.wordQuizState[w.id];

    return `
      <article class="word-card">
        <div class="word-card-top">
          <button class="word-term-btn" data-act="open-word" data-val="${w.id}">
            <div class="word-en">
              <span>${esc(w.word)}</span>
              <span class="pos-pill ${posCls}">${esc(w.tag)}</span>
              ${mastered ? `<span class="pos-pill done">✓</span>` : ''}
            </div>
            <div class="word-ar">${esc(w.ar)}</div>
          </button>
          <button class="icon-btn" style="width:32px;height:32px;font-size:14px;" data-act="toggle-save" data-val="${w.id}" aria-label="${esc(t('save'))}">
            ${state.savedIds.includes(w.id) ? '★' : '☆'}
          </button>
        </div>

        ${tiles}

        <div class="word-audio-row">
          <button class="audio-chip ${state.playingKey === usKey ? 'playing' : ''}" data-act="speak-word" data-id="${w.id}" data-dialect="us">
            ${waveHtml(usKey)} <span>US</span> <span class="ipa">${esc(w.usIpa)}</span>
          </button>
          <button class="audio-chip uk ${state.playingKey === ukKey ? 'playing' : ''}" data-act="speak-word" data-id="${w.id}" data-dialect="uk">
            ${waveHtml(ukKey)} <span>UK</span> <span class="ipa">${esc(w.ukIpa)}</span>
          </button>
        </div>

        <div class="word-example">
          <div class="we-label">${esc(t('exampleShort'))}</div>
          <p class="we-en" dir="ltr">“${esc(w.exampleEn)}”</p>
          <p class="we-ar" dir="rtl" lang="ar">${esc(w.exampleAr)}</p>
          <div class="we-voices" dir="ltr">
            <button class="audio-chip ${state.playingKey === exUsKey ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(w.exampleEn)}" data-dialect="us" data-key="${exUsKey}">${waveHtml(exUsKey)} ${esc(t('voiceUs'))}</button>
            <button class="audio-chip uk ${state.playingKey === exUkKey ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(w.exampleEn)}" data-dialect="uk" data-key="${exUkKey}">${waveHtml(exUkKey)} ${esc(t('voiceUk'))}</button>
          </div>
        </div>

        <div class="word-card-foot">
          ${state.category === 'kids' && state.kidsAge === '10-16'
            ? `<button class="mini-action clip-btn" data-act="open-word" data-val="${w.id}">▶ ${esc(t('watchClip'))}</button>`
            : '<span></span>'}
          <button class="mini-action ${quizOpen ? 'on' : ''}" data-act="toggle-card-quiz" data-val="${w.id}" aria-expanded="${quizOpen}">${esc(quizOpen ? t('quizHide') : t('quizWord'))}</button>
        </div>

        ${quizOpen ? `
          <div class="card-quiz">
            <div class="cq-q">${esc(state.lang === 'ar' ? w.quiz.qAr : w.quiz.qEn)}</div>
            <div class="cq-opts">
              ${w.quiz.options.map((opt, idx) => {
                const cls = qState ? (idx === w.quiz.answer ? 'correct' : (qState.picked === idx ? 'wrong' : '')) : '';
                return `<button class="choice-btn ${cls}" data-act="ans-word-quiz" data-id="${w.id}" data-idx="${idx}" ${qState ? 'disabled' : ''}>${esc(opt)}</button>`;
              }).join('')}
            </div>
            ${qState ? `<div class="feedback-banner ${qState.ok ? 'ok' : 'err'}">${esc(qState.ok ? t('correctAns') : t('wrongAns'))}</div>` : ''}
          </div>
        ` : ''}
      </article>
    `;
  }).join('') : `<div class="lab-card" style="text-align:center;color:var(--ink-muted);">${esc(t('noMatches'))}</div>`;

  return `
    <div class="sec-head">
      <h2>${esc(t('dictTitle'))}</h2>
      <span class="sec-meta">${esc(t('dictSub', { n: allWords.length }))}</span>
    </div>

    <div class="search-box">
      <span class="search-icon">${ICONS.search()}</span>
      <input id="dict-search" type="search" value="${esc(state.search)}" placeholder="${esc(t('searchPlaceholder'))}" />
    </div>

    <div class="chip-strip">
      ${tags.map(tag => `<button class="f-chip ${state.filter === tag ? 'active' : ''}" data-act="set-filter" data-val="${esc(tag)}">${esc(tag === 'All' ? t('all') : tag)}</button>`).join('')}
    </div>

    <div class="word-list">${cards}</div>
  `;
}
