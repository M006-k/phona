/* Phona · Individual trees, real daily streak, goals */
'use strict';

/* =========================
   INDIVIDUAL TREES · REAL DAILY STREAK
   ========================= */
function dayKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function daysAgo(n) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d;
}
function blankTree() {
  return { days: [], goals: 0, goalsDate: '', saved: [], mastered: [] };
}
function curTree() {
  if (!state.trees || typeof state.trees !== 'object') state.trees = {};
  if (!state.trees[state.category]) state.trees[state.category] = blankTree();
  return state.trees[state.category];
}
function computeStreak(days) {
  const set = new Set(days);
  let n = 0;
  let i = set.has(dayKey(daysAgo(0))) ? 0 : 1; // today not done yet keeps yesterday's run alive
  while (set.has(dayKey(daysAgo(i)))) { n += 1; i += 1; }
  return n;
}
// Copy the active tree's progress into the working fields
function loadTree() {
  const tr = curTree();
  const today = dayKey(daysAgo(0));
  if (tr.goalsDate !== today) { tr.goals = 0; tr.goalsDate = today; }
  state.savedIds = [...(tr.saved || [])];
  state.masteredIds = [...(tr.mastered || [])];
  state.todayGoals = tr.goals;
  state.streakDays = computeStreak(tr.days || []);
}
// Write the working fields back into the active tree
function storeTree() {
  const tr = curTree();
  tr.saved = [...state.savedIds];
  tr.mastered = [...state.masteredIds];
  tr.goals = state.todayGoals;
  tr.goalsDate = dayKey(daysAgo(0));
}
function switchTree(cat) {
  if (cat === state.category) { loadTree(); return; }
  storeTree();
  state.category = cat;
  state.cardQuizId = null;
  loadTree();
}

function getActiveWords() {
  if (state.category === 'college') return COLLEGE_WORDS;
  return state.kidsAge === '3-10' ? KIDS_3_10_WORDS : KIDS_10_16_WORDS;
}

function findWordAny(id) {
  return [...COLLEGE_WORDS, ...KIDS_3_10_WORDS, ...KIDS_10_16_WORDS].find(w => w.id === id) || null;
}

function getActivePassages() {
  if (state.category === 'college') return PASSAGES.college;
  return state.kidsAge === '3-10' ? PASSAGES.kids3 : PASSAGES.kids10;
}

function userDisplayName() {
  if (!state.email) return 'Learner';
  const prefix = state.email.split('@')[0].replace(/[._-]+/g, ' ');
  return prefix.charAt(0).toUpperCase() + prefix.slice(1);
}

function bumpGoal(wordId = null) {
  if (wordId && !state.masteredIds.includes(wordId)) {
    state.masteredIds.push(wordId);
  }
  const tr = curTree();
  const today = dayKey(daysAgo(0));
  if (tr.goalsDate !== today) { state.todayGoals = 0; tr.goalsDate = today; }
  if (state.todayGoals < 3) {
    state.todayGoals += 1;
    if (state.todayGoals === 3 && !tr.days.includes(today)) {
      tr.days.push(today);
      tr.days = tr.days.slice(-400);
      state.streakDays = computeStreak(tr.days);
      showToast(t('streakDayDone', { n: state.streakDays }));
    } else {
      showToast(t('streakBump'));
    }
  }
  saveState();
}
