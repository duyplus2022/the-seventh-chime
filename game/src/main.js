// Boot and render loop for The Seventh Chime.
// The canvas is fixed at 1280x720 and scaled by CSS; the game draws the
// scene, then the HUD, every frame. In shot mode the animation clock is
// frozen at the staged time so screenshots are deterministic.

import { freshState } from './memory.js';
import { drawScene } from './painter.js';
import { drawHUD } from './ui.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';
import { update } from './world.js';
import { SoundEngine } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = freshState();
const sound = new SoundEngine();

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  applyShot(state, shot);
  // Staged screenshots show the canvas alone, edge to edge.
  const hint = document.querySelector('.hint');
  if (hint) hint.style.display = 'none';
  const stage = document.querySelector('.stage');
  if (stage) {
    stage.style.padding = '0';
    stage.style.gap = '0';
  }
  canvas.style.width = '1280px';
}

attachInput(canvas, state, sound, () => {
  sound.setEnabled(state.soundOn);
});

function draw(t) {
  ctx.clearRect(0, 0, 1280, 720);
  drawScene(ctx, state, t);
  drawHUD(ctx, state);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (state.shot) {
    draw(state.shotTime);
  } else {
    update(state, dt);
    draw(state.time);
  }
  requestAnimationFrame(frame);
}

// Draw once immediately so a headless screenshot captures the staged frame
// even if the animation loop has not ticked yet.
draw(state.shot ? state.shotTime : 0);
requestAnimationFrame(frame);
