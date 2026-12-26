/* Phona · Startup: load saved state, prime voices, start launch animation */
'use strict';

state = loadState();
state.trees = state.trees && typeof state.trees === 'object'
  ? state.trees
  : { college: blankTree(), kids: blankTree() };
loadTree();

// Prime speech voices if available
try {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {};
  }
} catch (e) {}

beginSplashSequence();
