/* Phona · All taps, form submit and typing */
'use strict';

/* =========================
   EVENT DELEGATION
   ========================= */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;

  if (act === 'launch-now') {
    startSplashLoading();
    return;
  }
  if (act === 'skip-splash') {
    stopSplashTimers();
    state.screen = 'auth';
    state.splashPhase = 'homescreen';
    state.splashPct = 0;
    render();
    return;
  }
  if (act === 'replay-splash') {
    beginSplashSequence();
    return;
  }
  if (act === 'close-backdrop') {
    if (e.target === el) { state.activeSheet = null; state.clipPlayingId = null; render(); }
    return;
  }
  if (act === 'close-sheet') {
    state.activeSheet = null;
    state.clipPlayingId = null;
    render();
    return;
  }
  if (act === 'set-lang') {
    state.lang = el.dataset.val;
    saveState();
    render();
    return;
  }
  if (act === 'demo-email') {
    stopSplashTimers();
    state.email = 'learner@phona.app';
    const inp = document.getElementById('email-in');
    if (inp) inp.value = state.email;
    saveState();
    state.screen = 'chooser';
    render();
    return;
  }
  if (act === 'sign-out') {
    stopSplashTimers();
    state.screen = 'auth';
    state.activeSheet = null;
    saveState();
    render();
    return;
  }
  if (act === 'go-chooser') {
    stopSplashTimers();
    state.screen = 'chooser';
    state.activeSheet = null;
    render();
    return;
  }
  if (act === 'open-exact-age') {
    switchTree('kids');
    state.screen = 'kids-age';
    state.activeSheet = null;
    render();
    return;
  }
  if (act === 'pick-exact-age') {
    const n = parseInt(el.dataset.val, 10);
    if (n >= 3 && n <= 16) {
      state.kidsExactAge = n;
      state.kidsAge = n < 10 ? '3-10' : n > 10 ? '10-16' : state.age10Track;
      saveState();
      render();
    }
    return;
  }
  if (act === 'set-age10-track') {
    state.age10Track = el.dataset.val;
    if (state.kidsExactAge === 10) state.kidsAge = state.age10Track;
    saveState();
    render();
    return;
  }
  if (act === 'confirm-exact-age') {
    switchTree('kids');
    state.kidsAge = state.kidsExactAge < 10 ? '3-10' : state.kidsExactAge > 10 ? '10-16' : state.age10Track;
    state.screen = 'app';
    state.tab = 'dict';
    state.filter = 'All';
    state.search = '';
    state.quizOrder = [];
    state.clipPlayingId = null;
    saveState();
    render();
    return;
  }
  if (act === 'enter-cat') {
    const nextCat = el.dataset.val;
    switchTree(nextCat);
    state.filter = 'All';
    state.search = '';
    state.quizOrder = [];
    state.clipPlayingId = null;
    if (nextCat === 'kids') {
      state.screen = 'kids-age';
    } else {
      state.screen = 'app';
      state.tab = 'dict';
    }
    saveState();
    render();
    return;
  }
  if (act === 'set-cat') {
    if (state.category !== el.dataset.val) {
      switchTree(el.dataset.val);
      state.filter = 'All';
      state.search = '';
      state.quizOrder = [];
      state.activeSheet = null;
      state.clipPlayingId = null;
      if (state.category === 'kids') {
        state.screen = 'kids-age';
      }
      saveState();
      render();
    }
    return;
  }
  if (act === 'set-age') {
    state.kidsAge = el.dataset.val;
    if (el.dataset.val === '3-10' && state.kidsExactAge > 10) state.kidsExactAge = 7;
    if (el.dataset.val === '10-16' && state.kidsExactAge < 10) state.kidsExactAge = 13;
    if (state.kidsExactAge === 10) state.age10Track = el.dataset.val;
    state.filter = 'All';
    state.search = '';
    state.quizOrder = [];
    state.clipPlayingId = null;
    saveState();
    render();
    return;
  }
  if (act === 'set-dialect') {
    state.dialect = el.dataset.val;
    saveState();
    render();
    return;
  }
  if (act === 'set-speed') {
    state.speed = parseFloat(el.dataset.val);
    saveState();
    render();
    return;
  }
  if (act === 'set-tab') {
    state.tab = el.dataset.val;
    state.clipPlayingId = null;
    render();
    const ms = document.querySelector('.main-scroll');
    if (ms) ms.scrollTop = 0;
    return;
  }
  if (act === 'set-filter') {
    state.filter = el.dataset.val;
    render();
    return;
  }
  if (act === 'toggle-save') {
    const id = el.dataset.val;
    if (state.savedIds.includes(id)) {
      state.savedIds = state.savedIds.filter(x => x !== id);
      showToast(t('removedWord'));
    } else {
      state.savedIds.push(id);
      showToast(t('savedWord'));
    }
    saveState();
    render();
    return;
  }
  if (act === 'toggle-card-quiz') {
    state.cardQuizId = state.cardQuizId === el.dataset.val ? null : el.dataset.val;
    render();
    return;
  }
  if (act === 'open-word') {
    state.activeWordId = el.dataset.val;
    state.activeSheet = 'word';
    state.clipPlayingId = null;
    render();
    return;
  }
  if (act === 'open-lock') {
    state.activeSheet = 'lock';
    render();
    return;
  }
  if (act === 'open-streak') {
    state.activeSheet = 'streak';
    render();
    return;
  }
  if (act === 'open-ipa') {
    state.activeSheet = 'ipa';
    render();
    return;
  }
  if (act === 'bonus-checkin') {
    if (state.todayGoals < 3) {
      bumpGoal();
    } else {
      showToast(t('todayDone'));
    }
    render();
    return;
  }
  if (act === 'next-notif') {
    state.notifIndex += 1;
    saveState();
    render();
    return;
  }
  if (act === 'set-notif-time') {
    state.notifTime = el.dataset.val;
    saveState();
    render();
    return;
  }
  if (act === 'notif-open-word') {
    state.activeWordId = el.dataset.id;
    state.activeSheet = 'word';
    render();
    return;
  }
  if (act === 'speak-word') {
    const w = findWordAny(el.dataset.id);
    if (w) speakText(w.word, el.dataset.dialect, `w_${w.id}_${el.dataset.dialect}`);
    return;
  }
  if (act === 'speak-raw') {
    speakText(el.dataset.text, el.dataset.dialect, el.dataset.key);
    return;
  }
  if (act === 'play-pair') {
    const p = MIN_PAIRS.find(x => x.id === el.dataset.id);
    if (!p) return;
    const pick = state.pairTarget[p.id] || (Math.random() < 0.5 ? 'a' : 'b');
    state.pairTarget[p.id] = pick;
    speakText(pick === 'a' ? p.a : p.b, state.dialect, `pair_${p.id}`);
    return;
  }
  if (act === 'guess-pair') {
    const p = MIN_PAIRS.find(x => x.id === el.dataset.id);
    if (!p) return;
    if (!state.pairTarget[p.id]) {
      state.pairTarget[p.id] = Math.random() < 0.5 ? 'a' : 'b';
      speakText(state.pairTarget[p.id] === 'a' ? p.a : p.b, state.dialect, `pair_${p.id}`);
      return;
    }
    const ok = el.dataset.pick === state.pairTarget[p.id];
    state.pairResult[p.id] = ok ? 'ok' : 'err';
    playChime(ok ? 'ok' : 'err');
    if (ok) bumpGoal();
    render();
    return;
  }
  if (act === 'toggle-record') {
    if (state.recordActive) return;
    state.recordActive = true;
    state.recordMsg = '';
    render();
    setTimeout(() => {
      state.recordActive = false;
      state.recordMsg = t('recordDone');
      playChime('ok');
      bumpGoal();
      render();
    }, 2400);
    return;
  }
  if (act === 'play-clip') {
    const id = el.dataset.id;
    if (state.clipPlayingId === id) {
      state.clipPlayingId = null;
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
      render();
    } else {
      state.clipPlayingId = id;
      const w = findWordAny(id);
      render();
      if (w && w.clipPhrase) {
        speakText(w.clipPhrase, state.dialect, `clip_${id}`);
      }
    }
    return;
  }
  if (act === 'pick-letter') {
    const target = el.dataset.target;
    const c = el.dataset.c;
    const idx = parseInt(el.dataset.idx, 10);
    if (state.spellPicked.length >= target.length) return;
    state.spellPicked.push({ c, idx });
    playChime('tap');
    if (state.spellPicked.length === target.length) {
      const built = state.spellPicked.map(x => x.c).join('');
      if (built === target) {
        state.spellMsg = { ok: true, text: t('spellingOk', { w: target }) };
        playChime('ok');
        speakText(target, state.dialect, `sp_win`);
        bumpGoal(`k_${target}`);
      } else {
        state.spellMsg = { ok: false, text: t('spellingErr') };
        playChime('err');
      }
    }
    render();
    return;
  }
  if (act === 'clear-spell') {
    state.spellPicked = [];
    state.spellMsg = null;
    render();
    return;
  }
  if (act === 'next-spell') {
    state.spellIdx += 1;
    state.spellPicked = [];
    state.spellMsg = null;
    render();
    return;
  }
  if (act === 'ans-comp') {
    const pid = el.dataset.pid;
    const idx = parseInt(el.dataset.idx, 10);
    const p = getActivePassages().find(x => x.id === pid);
    if (!p) return;
    const ok = idx === p.answer;
    state.passageComp[pid] = { picked: idx, ok };
    playChime(ok ? 'ok' : 'err');
    if (ok) bumpGoal();
    render();
    return;
  }
  if (act === 'check-write') {
    const pid = el.dataset.pid;
    const p = getActivePassages().find(x => x.id === pid);
    if (!p) return;
    const txt = (state.passageWrite[pid] || '').toLowerCase().trim();
    const hit = p.keywords.some(k => txt.includes(k.toLowerCase()));
    if (txt.length >= 8 && hit) {
      state.passageWriteMsg[pid] = { ok: true, text: t('writeGood') };
      playChime('ok');
      bumpGoal();
    } else {
      state.passageWriteMsg[pid] = { ok: false, text: t('writeHint', { w: p.keywords.slice(0, 2).join(', ') }) };
      playChime('err');
    }
    render();
    return;
  }
  if (act === 'ans-word-quiz') {
    const id = el.dataset.id;
    const idx = parseInt(el.dataset.idx, 10);
    const w = findWordAny(id);
    if (!w) return;
    const ok = idx === w.quiz.answer;
    state.wordQuizState[id] = { picked: idx, ok };
    playChime(ok ? 'ok' : 'err');
    if (ok) bumpGoal(id);
    render();
    return;
  }
  if (act === 'ans-quiz') {
    const idx = parseInt(el.dataset.idx, 10);
    const words = getActiveWords();
    const curWord = words.find(w => w.id === state.quizOrder[state.quizIdx]);
    if (!curWord) return;
    state.quizPicked = idx;
    const ok = idx === curWord.quiz.answer;
    if (ok) {
      state.quizScore += 1;
      playChime('ok');
      bumpGoal(curWord.id);
    } else {
      playChime('err');
    }
    render();
    return;
  }
  if (act === 'next-quiz') {
    if (state.quizIdx + 1 >= state.quizOrder.length) {
      state.quizDone = true;
    } else {
      state.quizIdx += 1;
      state.quizPicked = null;
    }
    render();
    return;
  }
  if (act === 'restart-quiz') {
    state.quizOrder = [];
    state.quizIdx = 0;
    state.quizScore = 0;
    state.quizPicked = null;
    state.quizDone = false;
    render();
    return;
  }
});

document.addEventListener('submit', (e) => {
  if (e.target && e.target.id === 'auth-form') {
    e.preventDefault();
    const inp = document.getElementById('email-in');
    const err = document.getElementById('email-err');
    const val = (inp ? inp.value : '').trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      if (err) { err.textContent = t('invalidEmail'); err.style.display = 'block'; }
      return;
    }
    stopSplashTimers();
    state.email = val;
    state.screen = 'chooser';
    saveState();
    render();
  }
});

document.addEventListener('input', (e) => {
  if (e.target && e.target.id === 'dict-search') {
    state.search = e.target.value;
    render();
  } else if (e.target && e.target.dataset && e.target.dataset.writeId) {
    state.passageWrite[e.target.dataset.writeId] = e.target.value;
  }
});
