/* Phona · Tab 3: Passages */
'use strict';

/* =========================
   TAB 3: PASSAGES (Listening + Highlighted Quick Pop-ups + Writing)
   ========================= */
function renderPassagesTab() {
  const list = getActivePassages();
  return `
    <div class="sec-head">
      <h2>${esc(t('passTitle'))}</h2>
    </div>
    <p style="font-size:12.5px;color:var(--col-muted);margin-bottom:10px;">${esc(t('passSub'))}</p>
    ${list.map(p => {
      const plain = p.text.replace(/<\/?w:[^>]+>/g, '');
      const rich = p.text.replace(/<w:([^|>]+)(?:\|([^>]+))?>([^<]+)<\/w:[^>]+>/g, (_, id, cls, label) =>
        `<button type="button" class="hl-word ${cls || ''}" data-act="open-word" data-val="${id}">${label}</button>`
      );
      const comp = state.passageComp[p.id];
      const wMsg = state.passageWriteMsg[p.id];
      const pk = `pass_${p.id}`;
      return `
        <article class="lab-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <div>
              <span class="pos-pill" style="margin-bottom:5px;display:inline-block;">${esc(p.tag)}</span>
              <h3>${esc(state.lang === 'ar' ? p.titleAr : p.titleEn)}</h3>
            </div>
            <div style="display:flex;gap:5px;">
              <button class="audio-chip ${state.playingKey === pk + '_us' ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(plain)}" data-dialect="us" data-key="${pk}_us">${waveHtml(pk + '_us')} US</button>
              <button class="audio-chip uk ${state.playingKey === pk + '_uk' ? 'playing' : ''}" data-act="speak-raw" data-text="${esc(plain)}" data-dialect="uk" data-key="${pk}_uk">${waveHtml(pk + '_uk')} UK</button>
            </div>
          </div>

          <div class="passage-body">${rich}</div>
          <div class="passage-ar">${esc(p.ar)}</div>

          <div style="margin-top:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--col-primary);margin-bottom:5px;">${esc(t('compCheck'))}</div>
            <div style="font-size:13px;font-weight:600;margin-bottom:8px;">${esc(state.lang === 'ar' ? p.qAr : p.qEn)}</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${p.options.map((opt, idx) => {
                const cls = comp ? (idx === p.answer ? 'correct' : (comp.picked === idx ? 'wrong' : '')) : '';
                return `<button class="choice-btn ${cls}" style="text-align:start;padding:9px 12px;font-size:12.5px;" data-act="ans-comp" data-pid="${p.id}" data-idx="${idx}">${esc(opt)}</button>`;
              }).join('')}
            </div>
          </div>

          <div style="margin-top:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--col-primary);margin-bottom:3px;">${esc(t('writePrompt'))}</div>
            <div style="font-size:12px;color:var(--col-muted);">${esc(state.lang === 'ar' ? p.promptAr : p.promptEn)}</div>
            <textarea class="write-box" data-write-id="${p.id}" placeholder="${esc(t('dictationPlaceholder'))}">${esc(state.passageWrite[p.id] || '')}</textarea>
            <button class="btn-soft" style="margin-top:7px;" data-act="check-write" data-pid="${p.id}">${esc(t('checkWriting'))}</button>
            ${wMsg ? `<div class="feedback-banner ${wMsg.ok ? 'ok' : 'err'}">${esc(wMsg.text)}</div>` : ''}
          </div>
        </article>
      `;
    }).join('')}
  `;
}
