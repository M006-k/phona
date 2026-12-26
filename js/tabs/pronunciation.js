/* Phona · Tab 2: Pronunciation lab / Speak & Clips */
'use strict';

/* =========================
   TAB 2: PRONUNCIATION LAB / SPEAK & CLIPS
   ========================= */
function renderPronTab() {
  if (state.category === 'college') {
    const diffs = DIALECT_DIFFS.map(d => {
      const ukKey = `diff_${d.id}_uk`, usKey = `diff_${d.id}_us`;
      return `
        <div class="lab-card">
          <h3>${esc(d.word)} <span style="font-weight:500;font-size:12px;color:var(--col-muted);">· ${esc(state.lang === 'ar' ? d.titleAr : d.titleEn)}</span></h3>
          <div class="diff-grid">
            <div class="diff-box">
              <div class="flag">US</div>
              <div class="ipa-big">${esc(d.usIpa)}</div>
              <div class="hint">${esc(d.usHint)}</div>
              <button class="audio-chip ${state.playingKey === usKey ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(d.word)}" data-dialect="us" data-key="${usKey}">
                ${waveHtml(usKey)} US
              </button>
            </div>
            <div class="diff-box">
              <div class="flag">UK</div>
              <div class="ipa-big">${esc(d.ukIpa)}</div>
              <div class="hint">${esc(d.ukHint)}</div>
              <button class="audio-chip ${state.playingKey === ukKey ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(d.word)}" data-dialect="uk" data-key="${ukKey}">
                ${waveHtml(ukKey)} UK
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const pairs = MIN_PAIRS.map(p => {
      const res = state.pairResult[p.id];
      const target = state.pairTarget[p.id];
      return `
        <div class="lab-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3>${esc(p.a)} vs ${esc(p.b)}</h3>
            <button class="btn-soft" data-act="play-pair" data-id="${p.id}">
              ${waveHtml(`pair_${p.id}`)} ${esc(t('playTarget'))}
            </button>
          </div>
          <p>${esc(state.lang === 'ar' ? p.tipAr : p.tipEn)}</p>
          <div class="pair-btns">
            <button class="choice-btn ${res && target === 'a' ? 'correct' : ''}" data-act="guess-pair" data-id="${p.id}" data-pick="a">
              ${esc(p.a)} <span style="font-family:var(--font-mono);font-size:11px;display:block;color:var(--col-muted);">${esc(p.aIpa)}</span>
            </button>
            <button class="choice-btn ${res && target === 'b' ? 'correct' : ''}" data-act="guess-pair" data-id="${p.id}" data-pick="b">
              ${esc(p.b)} <span style="font-family:var(--font-mono);font-size:11px;display:block;color:var(--col-muted);">${esc(p.bIpa)}</span>
            </button>
          </div>
          ${res ? `<div class="feedback-banner ${res === 'ok' ? 'ok' : 'err'}">${esc(res === 'ok' ? t('correctAns') : t('wrongAns'))}</div>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="sec-head">
        <h2>${esc(t('pronLabTitle'))}</h2>
        <button class="mini-action" data-act="open-ipa">${esc(t('ipaGuideBtn'))}</button>
      </div>
      <p style="font-size:12.5px;color:var(--col-muted);margin-bottom:10px;">${esc(t('pronLabSub'))}</p>
      ${diffs}

      <div class="sec-head"><h2>${esc(t('minPairsTitle'))}</h2></div>
      <p style="font-size:12.5px;color:var(--col-muted);margin-bottom:10px;">${esc(t('minPairsSub'))}</p>
      ${pairs}

      <div class="lab-card">
        <h3>${esc(t('recordTitle'))}</h3>
        <p>${esc(t('recordSub'))}</p>
        <p style="margin-top:6px;font-weight:700;color:var(--col-primary);direction:ltr;">“The phonology seminar changed its schedule before midterms.”</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button class="btn-soft" data-act="speak-raw" data-text="The phonology seminar changed its schedule before midterms." data-dialect="${state.dialect}" data-key="shad">
            ${waveHtml('shad')} ${state.dialect.toUpperCase()} · ${state.speed}x
          </button>
          <button class="btn-solid" data-act="toggle-record">${ICONS.mic()} ${esc(state.recordActive ? t('recording') : t('recordBtn'))}</button>
        </div>
        ${state.recordMsg ? `<div class="feedback-banner ok">${esc(state.recordMsg)}</div>` : ''}
      </div>
    `;
  }

  // KIDS 3-10: Bear Spelling Builder + Ear Playground
  if (state.kidsAge === '3-10') {
    const spellWords = ['walk', 'talk', 'book', 'smile', 'play', 'help'];
    const cur = spellWords[state.spellIdx % spellWords.length];
    const wObj = KIDS_3_10_WORDS.find(x => x.word === cur) || KIDS_3_10_WORDS[0];
    const scrambled = cur.split('').map((c, idx) => ({ c, idx })).sort((a, b) => ((a.c.charCodeAt(0) * 13 + a.idx * 7) % 19) - ((b.c.charCodeAt(0) * 13 + b.idx * 7) % 19));

    return `
      <div class="sec-head">
        <h2>${esc(t('spellTitle'))}</h2>
        <span class="sec-meta">${(state.spellIdx % spellWords.length) + 1} / ${spellWords.length}</span>
      </div>
      <div class="lab-card" style="text-align:center;">
        <img src="${getAgeProfile(state.kidsExactAge).icon}" alt="Bear friend" style="width:76px;height:76px;border-radius:24px;object-fit:cover;border:3px solid #fff;box-shadow:0 8px 18px rgba(255,98,165,0.18);" />
        <p style="margin-top:4px;">${esc(t('spellSub'))}</p>
        <div style="font-family:var(--font-ar);font-size:17px;font-weight:800;color:var(--kids-pink-deep);margin-top:6px;">${esc(wObj.ar)}</div>

        <div style="display:flex;justify-content:center;gap:6px;margin-top:8px;">
          <button class="audio-chip" data-act="speak-raw" data-text="${cur}" data-dialect="us" data-key="sp_us">${waveHtml('sp_us')} US</button>
          <button class="audio-chip uk" data-act="speak-raw" data-text="${cur}" data-dialect="uk" data-key="sp_uk">${waveHtml('sp_uk')} UK</button>
        </div>

        <div class="builder-slots">
          ${cur.split('').map((_, i) => `<div class="b-slot ${state.spellPicked[i] ? 'filled' : ''}">${state.spellPicked[i] ? state.spellPicked[i].c.toUpperCase() : ''}</div>`).join('')}
        </div>

        <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:7px;margin:10px 0;direction:ltr;">
          ${scrambled.map(item => {
            const used = state.spellPicked.some(p => p.idx === item.idx);
            return `<button class="letter-tile big ${'aeiou'.includes(item.c) ? 'vowel' : ''}" style="${used ? 'opacity:0.3;' : ''}" data-act="pick-letter" data-c="${item.c}" data-idx="${item.idx}" data-target="${cur}" ${used ? 'disabled' : ''}>${item.c.toUpperCase()}</button>`;
          }).join('')}
        </div>

        <div style="display:flex;justify-content:center;gap:8px;margin-top:10px;">
          <button class="btn-soft" data-act="clear-spell">${esc(t('clear'))}</button>
          <button class="btn-solid" data-act="next-spell">→ ${esc(t('nextQ'))}</button>
        </div>
        ${state.spellMsg ? `<div class="feedback-banner ${state.spellMsg.ok ? 'ok' : 'err'}">${esc(state.spellMsg.text)}</div>` : ''}
      </div>
    `;
  }

  // KIDS 10-16: Native Slang Animated Clips Feed (GIF-style previews)
  const clipWords = KIDS_10_16_WORDS.filter(w => w.clipPhrase).slice(0, 5);
  return `
    <div class="sec-head">
      <h2>${esc(t('clipsTitle'))}</h2>
    </div>
    <p style="font-size:12.5px;color:var(--kids-muted);margin-bottom:10px;">${esc(t('clipsSub'))}</p>
    ${clipWords.map(w => {
      const playing = state.clipPlayingId === w.id;
      return `
        <div class="lab-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3>${esc(w.word)} <span class="pos-pill slang" style="margin-inline-start:6px;">${esc(w.tag)}</span></h3>
              <div class="word-ar" style="font-size:13px;">${esc(w.ar)}</div>
            </div>
            <button class="btn-solid" style="padding:7px 12px;font-size:12px;" data-act="play-clip" data-id="${w.id}">
              ${playing ? '⏸ ' + esc(t('stopClip')) : '▶ ' + esc(t('playClip'))}
            </button>
          </div>
          <div class="clip-stage ${playing ? 'animating' : ''}">
            <span class="clip-badge">${esc(t('animatedClip'))}</span>
            <img class="clip-owl" src="${MASCOTS.owl}" alt="Teen owl mascot" />
            <div class="clip-phrase">“${esc(w.clipPhrase)}”</div>
            <div class="clip-caption">${esc(state.lang === 'ar' ? w.clipLineAr : w.clipLineEn)}</div>
            <div class="clip-progress"><span></span></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;gap:6px;flex-wrap:wrap;">
            <div style="display:flex;gap:6px;">
              <button class="audio-chip" data-act="speak-raw" data-text="${esc(w.clipPhrase)}" data-dialect="us" data-key="cl_${w.id}_us">US</button>
              <button class="audio-chip uk" data-act="speak-raw" data-text="${esc(w.clipPhrase)}" data-dialect="uk" data-key="cl_${w.id}_uk">UK</button>
            </div>
            <button class="mini-action" data-act="open-word" data-val="${w.id}">${esc(t('quizWord'))}</button>
          </div>
        </div>
      `;
    }).join('')}
  `;
}
