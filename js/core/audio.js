/* Phona · Speech voices (US/UK) and chime */
'use strict';

/* =========================
   AUDIO (Web Speech API + gentle Web Audio chime fallback)
   ========================= */
let audioCtx = null;
function playChime(type = 'ok') {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    if (type === 'ok') {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
    } else if (type === 'err') {
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(195, now + 0.16);
    } else {
      osc.frequency.setValueAtTime(620, now);
    }
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch (e) {}
}

function speakText(text, dialect = 'us', key = 'gen', rateOverride = null) {
  const rate = rateOverride ?? state.speed ?? 1.0;
  const langTag = dialect === 'uk' ? 'en-GB' : 'en-US';
  if (audioSimTimer) clearTimeout(audioSimTimer);
  state.playingKey = key;
  render();

  const finish = () => {
    if (state.playingKey === key) {
      state.playingKey = null;
      render();
    }
  };

  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = langTag;
      u.rate = rate;
      const voices = window.speechSynthesis.getVoices() || [];
      const match =
        voices.find(v => v.lang && v.lang.toLowerCase() === langTag.toLowerCase()) ||
        voices.find(v => v.lang && v.lang.toLowerCase().startsWith(dialect === 'uk' ? 'en-gb' : 'en-us')) ||
        voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));
      if (match) u.voice = match;

      let settled = false;
      u.onend = () => { settled = true; finish(); };
      u.onerror = () => {
        if (!settled) {
          settled = true;
          playChime('tap');
          showToast(t('audioSim'), 'top');
          audioSimTimer = setTimeout(finish, 1100);
        }
      };
      window.speechSynthesis.speak(u);
      // fallback guard in case sandbox never fires onend
      const est = Math.min(4800, Math.max(1400, text.length * 85 / rate));
      audioSimTimer = setTimeout(() => { if (!settled) finish(); }, est);
      if (voices.length === 0) {
        showToast(t('audioSim'), 'top');
      }
      return;
    }
  } catch (e) {}
  playChime('tap');
  showToast(t('audioSim'), 'top');
  audioSimTimer = setTimeout(finish, 1100);
}
