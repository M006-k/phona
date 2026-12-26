/* Phona · App state, save/load, t() translation helper */
'use strict';

/* =========================
   STATE MANAGEMENT
   ========================= */
const DEFAULT_STATE = {
  lang: 'en',
  screen: 'splash',     // 'splash' | 'auth' | 'chooser' | 'kids-age' | 'app'
  splashPhase: 'homescreen', // 'homescreen' | 'loading' | 'spread'
  splashPct: 0,
  splashReveal: null,   // null | 'expand' | 'hold' | 'fade'
  email: '',
  category: 'college',  // 'college' | 'kids'
  kidsAge: '3-10',      // '3-10' | '10-16'
  kidsExactAge: 6,      // individual age 3..16
  age10Track: '3-10',   // bridge choice when exact age === 10
  dialect: 'us',        // 'us' | 'uk'
  speed: 1.0,
  tab: 'dict',          // 'dict' | 'pron' | 'pass' | 'quiz'
  search: '',
  filter: 'All',
  savedIds: [],
  masteredIds: [],
  streakDays: 0,        // computed from the active tree's real practice days
  todayGoals: 0,        // out of 3, resets each new day
  // Individual trees: each category keeps its own progress (point 5)
  trees: {
    college: { days: [], goals: 0, goalsDate: '', saved: [], mastered: [] },
    kids: { days: [], goals: 0, goalsDate: '', saved: [], mastered: [] }
  },
  cardQuizId: null,     // word whose quiz is open inline in the dictionary list
  notifIndex: 0,
  notifTime: '08:00 AM',
  // transient UI
  activeWordId: null,
  activeSheet: null,    // null | 'word' | 'streak' | 'ipa' | 'lock'
  playingKey: null,
  clipPlayingId: null,
  pairTarget: {},       // mpId -> 'a'|'b'
  pairResult: {},       // mpId -> 'ok'|'err'
  spellIdx: 0,
  spellPicked: [],
  spellMsg: null,
  passageComp: {},      // pId -> {picked, ok}
  passageWrite: {},     // pId -> text
  passageWriteMsg: {},  // pId -> {ok, msg}
  wordQuizState: {},    // wId -> {picked, ok}
  quizIdx: 0,
  quizScore: 0,
  quizPicked: null,
  quizDone: false,
  quizOrder: [],
  recordActive: false,
  recordMsg: ''
};

// Filled in by main.js once every file has loaded
let state = null;

let toastTimer = null;
let audioSimTimer = null;
let splashTimers = [];
let splashInterval = null;
let splashRevealMetrics = null;
const DEFAULT_REVEAL_METRICS = { x: '50%', y: '40%', scale: 1.75 };

function loadState() {
  try {
    const raw = localStorage.getItem('phona_state_v2');
    if (raw) {
      const parsed = JSON.parse(raw);
      // Older saves kept one shared progress: move it into the tree it belonged to
      if (!parsed.trees || typeof parsed.trees !== 'object') {
        const cat = parsed.category === 'kids' ? 'kids' : 'college';
        parsed.trees = { college: blankTree(), kids: blankTree() };
        parsed.trees[cat].saved = Array.isArray(parsed.savedIds) ? parsed.savedIds : [];
        parsed.trees[cat].mastered = Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [];
      }
      delete parsed.streakDays; delete parsed.todayGoals; delete parsed.savedIds; delete parsed.masteredIds;
      return {
        ...DEFAULT_STATE,
        ...parsed,
        screen: 'splash', // always play startup icon simulation on open
        splashPhase: 'homescreen',
        splashPct: 0,
        splashReveal: null,
        activeSheet: null,
        activeWordId: null,
        playingKey: null,
        clipPlayingId: null,
        recordActive: false,
        recordMsg: ''
      };
    }
  } catch (e) {}
  return { ...DEFAULT_STATE };
}

function saveState() {
  try {
    const toSave = {
      lang: state.lang,
      email: state.email,
      category: state.category,
      kidsAge: state.kidsAge,
      kidsExactAge: state.kidsExactAge,
      age10Track: state.age10Track,
      dialect: state.dialect,
      speed: state.speed,
      trees: (storeTree(), state.trees),
      notifTime: state.notifTime,
      notifIndex: state.notifIndex
    };
    localStorage.setItem('phona_state_v2', JSON.stringify(toSave));
  } catch (e) {}
}

function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.en;
  let s = dict[key] ?? I18N.en[key] ?? key;
  Object.keys(vars).forEach(k => { s = s.replaceAll(`{${k}}`, String(vars[k])); });
  return s;
}
