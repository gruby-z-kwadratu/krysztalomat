import { t } from './jezyki.js';

const byId = (id) => document.getElementById(id);
const dialog = byId('scene');
const stage = byId('media-stage');
const video = byId('concert-video');
const chorusStart = 3 * 60 + 40;
let sceneTimer;
let audioContext;
let session = 0;

function signal() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    const context = new Audio();
    audioContext = context;
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    const t = context.currentTime;
    oscillator.type = 'sine';
    oscillator.frequency.value = 425;
    volume.gain.setValueAtTime(0.001, t);
    volume.gain.exponentialRampToValueAtTime(0.055, t + 0.035);
    volume.gain.setValueAtTime(0.055, t + 0.3);
    volume.gain.exponentialRampToValueAtTime(0.001, t + 0.37);
    oscillator.connect(volume).connect(context.destination);
    oscillator.onended = () => {
      if (context.state !== 'closed') context.close().catch(() => {});
      if (audioContext === context) audioContext = undefined;
    };
    oscillator.start(t);
    oscillator.stop(t + 0.4);
    if (context.state === 'suspended') context.resume().catch(() => {});
  } catch {
    // The local scene also works when the browser has no usable audio device.
  }
}

function showHelp() {
  byId('scene-bottom').hidden = false;
  byId('help-footer').hidden = false;
}

function showConcert() {
  const opening = session;
  const stillOpen = () => opening === session && dialog.open && !stage.hidden;
  byId('scene-kicker').textContent = t('onAir');
  byId('scene-title').textContent = t('rickTitle');
  byId('scene-copy').textContent = t('rickCopy');
  stage.hidden = false;
  video.hidden = false;
  byId('concert-still').hidden = true;
  showHelp();
  if (!video.hasAttribute('src') || video.error) video.src = './assets/scena/r-87.mp4#t=' + chorusStart;
  else if (video.readyState >= HTMLMediaElement.HAVE_METADATA) video.currentTime = chorusStart;

  // Call play in the original click so browsers can grant sound with that gesture.
  video.play().catch(async (error) => {
    if (!stillOpen() || error.name !== 'NotAllowedError') return;
    video.muted = true;
    try {
      await video.play();
    } catch {
      // The poster and native controls remain available if playback is disabled.
    }
  });
}

video.addEventListener('loadedmetadata', () => {
  // Some inline players expose metadata before applying the URL's time fragment.
  if (dialog.open && !stage.hidden && Math.abs(video.currentTime - chorusStart) > 0.25) {
    video.currentTime = chorusStart;
  }
});

video.addEventListener('error', () => {
  if (!dialog.open || stage.hidden) return;
  video.hidden = true;
  byId('concert-still').hidden = false;
});

export function openScene(kind) {
  if (dialog.open) return;
  session++;
  clearTimeout(sceneTimer);
  video.pause();
  stage.hidden = true;
  byId('scene-bottom').hidden = true;
  dialog.showModal();
  if (kind !== 'kgp') {
    showConcert();
    return;
  }
  byId('scene-kicker').textContent = t('backupKicker');
  byId('scene-title').textContent = t('connecting');
  byId('scene-copy').textContent = t('waiting');
  signal();
  sceneTimer = setTimeout(() => {
    if (!dialog.open) return;
    byId('scene-kicker').textContent = t('backupUnit');
    byId('scene-title').textContent = t('backupTitle');
    byId('scene-copy').textContent = t('backupAnswer');
    showHelp();
  }, 1900);
}

dialog.addEventListener('close', () => {
  if (dialog.open) return;
  session++;
  clearTimeout(sceneTimer);
  video.pause();
  stage.hidden = true;
  if (audioContext && audioContext.state !== 'closed') audioContext.close().catch(() => {});
  audioContext = undefined;
});
