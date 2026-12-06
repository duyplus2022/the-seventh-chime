// Scene painting for The Seventh Chime: three gouache-style painted rooms and
// the dawn ending, all drawn with Canvas 2D shapes — no images, no assets.
// The lighthouse signal blinks three short, one long (Notch IV) on a fixed
// 4.4-second cycle, so staged screenshots are deterministic.

import { mulberry32, clamp, speckle, radialGlow, drawGear, fillRoundRect, strokeRoundRect } from './util.js';
import { drawMaren, drawBarnaby, drawOrin } from './characters.js';

const W = 1280;
const TOP = 56;
const FLOOR_Y = 468;
const BOTTOM = 600;

// True while the lighthouse lamp is lit, on its fixed signal cycle.
export function signalLit(t) {
  const c = ((t % 4.4) + 4.4) % 4.4;
  return (c < 0.35) || (c >= 0.7 && c < 1.05) || (c >= 1.4 && c < 1.75) || (c >= 2.1 && c < 3.1);
}

function drawWall(ctx, rng, base, panel) {
  ctx.fillStyle = base;
  ctx.fillRect(0, TOP, W, BOTTOM - TOP);
  ctx.fillStyle = panel;
  for (let x = 0; x < W; x += 160) {
    ctx.fillRect(x, TOP, 4, BOTTOM - TOP);
    ctx.fillRect(x + 76, TOP, 2, BOTTOM - TOP);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, TOP, W, 10);
  speckle(ctx, rng, 0, TOP, W, BOTTOM - TOP, 260, '#e8d9b0', 0.14);
}

function drawFloor(ctx, y0, y1, base, seam) {
  ctx.fillStyle = base;
  ctx.fillRect(0, y0, W, y1 - y0);
  ctx.strokeStyle = seam;
  ctx.lineWidth = 1;
  for (let y = y0 + 14; y < y1; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  for (let x = -40; x < W + 40; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x + (x - 640) * 0.35, y1);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(0, y0, W, 6);
}

function drawVignette(ctx) {
  const g = ctx.createRadialGradient(640, 330, 260, 640, 330, 760);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, TOP, W, BOTTOM - TOP);
}

function drawWindowSea(ctx, t, x, y, w, h, dawn) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  if (dawn) {
    sky.addColorStop(0, '#f2b25c');
    sky.addColorStop(0.55, '#e88a4d');
    sky.addColorStop(1, '#3d6a8a');
  } else {
    sky.addColorStop(0, '#101c3a');
    sky.addColorStop(0.6, '#1d3a5e');
    sky.addColorStop(1, '#2a4a66');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Moon / sun
  ctx.fillStyle = dawn ? '#ffe9a8' : '#e8e2d4';
  ctx.beginPath();
  ctx.arc(x + w * 0.24, y + h * 0.2, dawn ? 26 : 20, 0, Math.PI * 2);
  ctx.fill();
  if (!dawn) {
    const lit = signalLit(t);
    // Lighthouse with a blinking lamp
    ctx.fillStyle = '#e8e2d4';
    ctx.fillRect(x + w * 0.66, y + h * 0.42, 12, h * 0.3);
    ctx.fillStyle = '#b3402e';
    ctx.fillRect(x + w * 0.66, y + h * 0.52, 12, 8);
    ctx.fillStyle = lit ? '#ffe9a8' : '#8a7a5a';
    ctx.beginPath();
    ctx.arc(x + w * 0.66 + 6, y + h * 0.4, 6, 0, Math.PI * 2);
    ctx.fill();
    if (lit) {
      ctx.fillStyle = 'rgba(255,233,168,0.28)';
      ctx.beginPath();
      ctx.moveTo(x + w * 0.66, y + h * 0.4);
      ctx.lineTo(x + w * 0.2, y + h * 0.28);
      ctx.lineTo(x + w * 0.2, y + h * 0.52);
      ctx.closePath();
      ctx.fill();
    }
  } else {
    ctx.fillStyle = '#f2e6c8';
    ctx.fillRect(x + w * 0.62, y + h * 0.42, 12, h * 0.3);
    ctx.fillStyle = '#b3402e';
    ctx.fillRect(x + w * 0.62, y + h * 0.52, 12, 8);
  }
  // Sea
  ctx.fillStyle = dawn ? '#4a7a96' : '#16324a';
  ctx.fillRect(x, y + h * 0.66, w, h * 0.34);
  ctx.strokeStyle = dawn ? 'rgba(255,220,150,0.5)' : 'rgba(140,190,220,0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    const wy = y + h * (0.7 + i * 0.07);
    ctx.beginPath();
    for (let px = x; px <= x + w; px += 12) {
      const py = wy + Math.sin(px * 0.05 + t * 0.7 + i) * 2;
      if (px === x) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  // Dawn Ferry #7, waiting outside the breakwater
  ctx.fillStyle = '#101826';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.3, y + h * 0.68);
  ctx.lineTo(x + w * 0.62, y + h * 0.68);
  ctx.lineTo(x + w * 0.58, y + h * 0.76);
  ctx.lineTo(x + w * 0.34, y + h * 0.76);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  for (let i = 0; i < 3; i++) ctx.fillRect(x + w * (0.36 + i * 0.07), y + h * 0.7, 4, 4);
  ctx.restore();
  // Window frame
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 10;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function drawTideClock(ctx, t, restored) {
  const cx = 640;
  const cy = 252;
  const r = 112;
  // Case
  ctx.fillStyle = '#4a3220';
  fillRoundRect(ctx, cx - 128, cy - 128, 256, 300, 18, '#4a3220');
  ctx.fillStyle = '#2b1d12';
  fillRoundRect(ctx, cx - 116, cy + 84, 232, 76, 10, '#2b1d12');
  // Brass ring
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6d1e';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.fill();
  // Face
  ctx.fillStyle = '#f2e6c8';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e4a66';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  // Tick marks + numerals
  ctx.fillStyle = '#2b2620';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const nums = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const nx = cx + Math.cos(a) * (r - 26);
    const ny = cy + Math.sin(a) * (r - 26);
    ctx.fillText(nums[i], nx, ny);
  }
  // Hands: stopped at 6:47, or running at 7:00 when restored
  const minAngle = restored ? -Math.PI / 2 : (47 / 60) * Math.PI * 2 - Math.PI / 2;
  const hourAngle = restored
    ? (7 / 12) * Math.PI * 2 - Math.PI / 2
    : ((6 + 47 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#2b2620';
  ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourAngle) * r * 0.5, cy + Math.sin(hourAngle) * r * 0.5);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minAngle) * r * 0.78, cy + Math.sin(minAngle) * r * 0.78);
  ctx.stroke();
  ctx.fillStyle = '#b3402e';
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fill();
  // Pendulum: still when stopped, swinging when restored
  const swing = restored ? Math.sin(t * 1.8) * 0.28 : 0;
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy + r + 8);
  ctx.lineTo(cx + Math.sin(swing) * 52, cy + r + 60);
  ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(cx + Math.sin(swing) * 52, cy + r + 66, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6d1e';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawAtelier(ctx, state, t) {
  const rng = mulberry32(20261206);
  const dawn = state.ending;
  drawWall(ctx, rng, dawn ? '#4a3448' : '#232c4a', dawn ? '#5a4058' : '#1a2340');
  // Tide chart on the wall
  ctx.fillStyle = '#f2e6c8';
  fillRoundRect(ctx, 300, 96, 110, 66, 4, '#f2e6c8');
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 3;
  strokeRoundRect(ctx, 300, 96, 110, 66, 4, '#4a3220', 3);
  ctx.strokeStyle = '#2e4a66';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(310, 140);
  ctx.quadraticCurveTo(340, 108, 370, 132);
  ctx.quadraticCurveTo(385, 142, 400, 128);
  ctx.stroke();
  ctx.fillStyle = '#b3402e';
  ctx.beginPath();
  ctx.arc(372, 128, 4, 0, Math.PI * 2);
  ctx.fill();
  drawWindowSea(ctx, t, 110, 120, 170, 240, dawn);
  // Candle on the left wall
  radialGlow(ctx, 64, 190, 60, 'rgba(255,200,110,0.30)', 'rgba(255,200,110,0)');
  ctx.fillStyle = '#f2e6c8';
  ctx.fillRect(58, 168, 12, 34);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.ellipse(64, 164, 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Mail chute: brass tube with hanging bottles
  ctx.fillStyle = '#c9962e';
  ctx.fillRect(806, 96, 34, 220);
  ctx.fillStyle = '#8a6d1e';
  ctx.fillRect(806, 96, 8, 220);
  const bottleColors = ['#7fd4c0', '#e8b64c', '#d98a6a'];
  for (let i = 0; i < 3; i++) {
    const bx = 850 + i * 34;
    ctx.strokeStyle = '#c9962e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx, 150);
    ctx.lineTo(bx, 176);
    ctx.stroke();
    ctx.fillStyle = bottleColors[i];
    fillRoundRect(ctx, bx - 8, 176, 16, 26, 5, bottleColors[i]);
    ctx.fillStyle = '#f2e6c8';
    ctx.beginPath();
    ctx.arc(bx, 214, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Workbench with lamp and letter
  ctx.fillStyle = '#54371f';
  ctx.fillRect(880, 400, 260, 16);
  ctx.fillRect(900, 416, 12, 52);
  ctx.fillRect(1108, 416, 12, 52);
  radialGlow(ctx, 1000, 380, 90, 'rgba(255,200,110,0.30)', 'rgba(255,200,110,0)');
  ctx.fillStyle = '#2e6f6a';
  ctx.beginPath();
  ctx.arc(1000, 372, 26, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#f2e6c8';
  fillRoundRect(ctx, 920, 330, 46, 56, 3, '#f2e6c8');
  ctx.fillStyle = '#b3402e';
  ctx.beginPath();
  ctx.arc(943, 352, 8, 0, Math.PI * 2);
  ctx.fill();
  // Blue door
  ctx.fillStyle = '#2e4a66';
  ctx.beginPath();
  ctx.moveTo(1136, 468);
  ctx.lineTo(1136, 240);
  ctx.quadraticCurveTo(1190, 180, 1244, 240);
  ctx.lineTo(1244, 468);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7fd4c0';
  ctx.beginPath();
  ctx.arc(1190, 300, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(1190, 300, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(1152, 380, 5, 0, Math.PI * 2);
  ctx.fill();
  // Stair cupboard on the left of the clock
  ctx.fillStyle = '#2b1d12';
  fillRoundRect(ctx, 380, 250, 84, 218, 8, '#2b1d12');
  ctx.fillStyle = '#54371f';
  for (let i = 0; i < 5; i++) ctx.fillRect(392, 268 + i * 36, 60, 8);
  drawTideClock(ctx, t, dawn);
  // Warm lamp halo over the clock when dawn breaks
  if (dawn) radialGlow(ctx, 640, 252, 260, 'rgba(255,210,120,0.22)', 'rgba(255,210,120,0)');
  drawFloor(ctx, FLOOR_Y, BOTTOM, dawn ? '#5a4630' : '#3a2c1e', dawn ? '#6b563e' : '#4a3826');
  drawBarnaby(ctx, 1010, 452, 1.15);
  drawMaren(ctx, state.marenX, 500, 1.15, state.marenFacing, state.marenWalking, t);
  drawVignette(ctx);
}

function drawPier(ctx, state, t) {
  const rng = mulberry32(20261207);
  const sky = ctx.createLinearGradient(0, TOP, 0, 420);
  sky.addColorStop(0, '#0d1a30');
  sky.addColorStop(0.6, '#16324a');
  sky.addColorStop(1, '#1d4258');
  ctx.fillStyle = sky;
  ctx.fillRect(0, TOP, W, 420 - TOP);
  // Clouds
  ctx.fillStyle = 'rgba(90,120,150,0.25)';
  for (let i = 0; i < 7; i++) {
    const cx = 60 + i * 180 + ((i * 37) % 60);
    const cy = 90 + ((i * 53) % 90);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 90, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  speckle(ctx, rng, 0, TOP, W, 300, 140, '#e8e2d4', 0.5);
  // Moon
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.arc(880, 140, 34, 0, Math.PI * 2);
  ctx.fill();
  radialGlow(ctx, 880, 140, 120, 'rgba(232,226,212,0.18)', 'rgba(232,226,212,0)');
  // Lighthouse on the right, beam sweeping
  ctx.fillStyle = '#e8e2d4';
  ctx.fillRect(968, 180, 26, 220);
  ctx.fillStyle = '#b3402e';
  ctx.fillRect(968, 240, 26, 22);
  ctx.fillRect(968, 320, 26, 22);
  ctx.fillStyle = '#2b2620';
  ctx.fillRect(962, 168, 38, 16);
  const sweep = Math.sin(t * 0.35) * 0.5;
  ctx.fillStyle = 'rgba(255,233,168,0.16)';
  ctx.beginPath();
  ctx.moveTo(981, 176);
  ctx.lineTo(981 + Math.cos(-Math.PI / 2 + sweep) * 420, 176 + Math.sin(-Math.PI / 2 + sweep) * 420);
  ctx.lineTo(981 + Math.cos(-Math.PI / 2 + sweep + 0.22) * 420, 176 + Math.sin(-Math.PI / 2 + sweep + 0.22) * 420);
  ctx.closePath();
  ctx.fill();
  // Sea
  ctx.fillStyle = '#12324a';
  ctx.fillRect(0, 330, W, 138);
  ctx.strokeStyle = 'rgba(140,190,220,0.3)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    const wy = 350 + i * 22;
    ctx.beginPath();
    for (let px = 0; px <= W; px += 14) {
      const py = wy + Math.sin(px * 0.04 + t * 0.8 + i * 1.3) * 2.5;
      if (px === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  // Distant ferry lights
  ctx.fillStyle = '#ffe9a8';
  for (let i = 0; i < 5; i++) ctx.fillRect(420 + i * 14, 372, 5, 5);
  ctx.fillStyle = '#101826';
  ctx.fillRect(410, 378, 110, 10);
  // Stone arch on the left
  ctx.fillStyle = '#2b2620';
  ctx.beginPath();
  ctx.moveTo(20, 468);
  ctx.lineTo(20, 220);
  ctx.quadraticCurveTo(100, 140, 180, 220);
  ctx.lineTo(180, 468);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(52, 468);
  ctx.lineTo(52, 260);
  ctx.quadraticCurveTo(100, 210, 148, 260);
  ctx.lineTo(148, 468);
  ctx.closePath();
  ctx.fill();
  // Foghorn: post, cone, lever
  ctx.fillStyle = '#3a3a44';
  ctx.fillRect(300, 300, 22, 168);
  ctx.fillStyle = '#d98a3d';
  ctx.beginPath();
  ctx.moveTo(322, 300);
  ctx.lineTo(392, 268);
  ctx.lineTo(392, 348);
  ctx.lineTo(322, 330);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a4a1e';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(300, 316);
  ctx.lineTo(268, state.flags.foghornPulled ? 372 : 352);
  ctx.stroke();
  ctx.fillStyle = '#b3402e';
  ctx.beginPath();
  ctx.arc(268, state.flags.foghornPulled ? 372 : 352, 8, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.foghornPulled) {
    ctx.strokeStyle = 'rgba(232,226,212,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(400, 308, 24 + i * 14 + Math.sin(t * 3) * 3, -0.9, 0.9);
      ctx.stroke();
    }
  }
  // Railing with rope
  ctx.fillStyle = '#4a3826';
  for (let x = 220; x < W; x += 130) ctx.fillRect(x, 420, 10, 48);
  ctx.strokeStyle = '#c9b48a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 428);
  for (let x = 0; x <= W; x += 130) ctx.quadraticCurveTo(x + 65, 452, x + 130, 428);
  ctx.stroke();
  // Lockbox
  ctx.fillStyle = '#6b4a2f';
  fillRoundRect(ctx, 830, 400, 130, 68, 8, '#6b4a2f');
  ctx.fillStyle = '#c9962e';
  ctx.fillRect(852, 400, 10, 68);
  ctx.fillRect(928, 400, 10, 68);
  ctx.fillStyle = '#2b1d12';
  ctx.beginPath();
  ctx.arc(895, 434, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8b64c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(895, 434, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = state.flags.lockboxOpened ? '#7fd4c0' : '#e8b64c';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.flags.lockboxOpened ? 'IV' : '?', 895, 435);
  // Buoy bell on its post
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(1076, 220, 12, 248);
  ctx.fillRect(1040, 220, 84, 10);
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.moveTo(1052, 250);
  ctx.quadraticCurveTo(1082, 232, 1112, 250);
  ctx.lineTo(1122, 330);
  ctx.lineTo(1042, 330);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6d1e';
  ctx.beginPath();
  ctx.arc(1082, 336, 7, 0, Math.PI * 2);
  ctx.fill();
  radialGlow(ctx, 1082, 300, 60, 'rgba(255,200,110,0.15)', 'rgba(255,200,110,0)');
  drawFloor(ctx, FLOOR_Y, BOTTOM, '#33291d', '#453723');
  drawOrin(ctx, 640, 452, 1.15);
  drawMaren(ctx, state.marenX, 500, 1.15, state.marenFacing, state.marenWalking, t);
  drawVignette(ctx);
}

function drawBelfry(ctx, state, t) {
  const rng = mulberry32(20261208);
  drawWall(ctx, rng, '#1d2c50', '#141f3a');
  // Great arched window with rose glass
  ctx.fillStyle = '#0d1a30';
  ctx.beginPath();
  ctx.moveTo(420, 480);
  ctx.lineTo(420, 220);
  ctx.quadraticCurveTo(640, 60, 860, 220);
  ctx.lineTo(860, 480);
  ctx.closePath();
  ctx.fill();
  const rose = ctx.createRadialGradient(640, 260, 10, 640, 260, 190);
  rose.addColorStop(0, '#2e6f8a');
  rose.addColorStop(0.7, '#1d4258');
  rose.addColorStop(1, '#12324a');
  ctx.fillStyle = rose;
  ctx.beginPath();
  ctx.moveTo(440, 480);
  ctx.lineTo(440, 230);
  ctx.quadraticCurveTo(640, 90, 840, 230);
  ctx.lineTo(840, 480);
  ctx.closePath();
  ctx.fill();
  speckle(ctx, rng, 440, 100, 400, 380, 90, '#ffe9a8', 0.5);
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(440, 480);
  ctx.lineTo(440, 230);
  ctx.quadraticCurveTo(640, 90, 840, 230);
  ctx.lineTo(840, 480);
  ctx.closePath();
  ctx.stroke();
  // Gears: the Pendulum Escapement
  const spin = state.flags.chimeRestored ? t * 1.2 : t * 0.12;
  drawGear(ctx, 640, 300, 86, 12, spin, '#c9962e', '#8a6d1e');
  drawGear(ctx, 520, 210, 48, 9, -spin * 1.8, '#b3812a', '#7a5c14');
  drawGear(ctx, 760, 210, 48, 9, -spin * 1.8, '#b3812a', '#7a5c14');
  // Counterweight pulley on the left
  ctx.strokeStyle = '#7fd4c0';
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(330, 110);
  ctx.lineTo(330, 470);
  ctx.moveTo(392, 110);
  ctx.lineTo(392, 470);
  ctx.stroke();
  ctx.setLineDash([]);
  drawGear(ctx, 361, 300, 52, 10, -spin, '#4a8a7a', '#2e5a50');
  ctx.fillStyle = state.flags.pulleyOiled ? '#7fd4c0' : '#5a5a5a';
  fillRoundRect(ctx, 336, 400, 50, 70, 6, state.flags.pulleyOiled ? '#7fd4c0' : '#5a5a5a');
  // The Seventh-Chime Bell
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(920, 200, 170, 14);
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.moveTo(968, 214);
  ctx.quadraticCurveTo(1005, 196, 1042, 214);
  ctx.lineTo(1062, 330);
  ctx.quadraticCurveTo(1005, 348, 948, 330);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6d1e';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#f2e6c8';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VII', 1005, 312);
  ctx.fillStyle = state.flags.clapperSeated ? '#e8b64c' : '#8a6d1e';
  ctx.beginPath();
  ctx.arc(1005, 348, 9, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.chimeRestored) {
    ctx.strokeStyle = 'rgba(255,220,150,0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(1005, 290, 60 + i * 26, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // Barnaby's calibration note
  ctx.fillStyle = '#f2e6c8';
  ctx.save();
  ctx.translate(1120, 330);
  ctx.rotate(0.04);
  fillRoundRect(ctx, -34, -52, 68, 104, 3, '#f2e6c8');
  ctx.fillStyle = '#b3402e';
  ctx.beginPath();
  ctx.arc(0, -52, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5a5a5a';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-24, -34 + i * 14);
    ctx.lineTo(24, -34 + i * 14);
    ctx.stroke();
  }
  ctx.restore();
  // Stair cupboard
  ctx.fillStyle = '#2b1d12';
  fillRoundRect(ctx, 60, 330, 84, 138, 8, '#2b1d12');
  ctx.fillStyle = '#54371f';
  for (let i = 0; i < 3; i++) ctx.fillRect(72, 348 + i * 36, 60, 8);
  drawFloor(ctx, FLOOR_Y, BOTTOM, '#3a2c1e', '#4a3826');
  drawMaren(ctx, state.marenX, 500, 1.15, state.marenFacing, state.marenWalking, t);
  drawVignette(ctx);
}

export function drawScene(ctx, state, t) {
  if (state.scene === 'atelier') drawAtelier(ctx, state, t);
  else if (state.scene === 'pier') drawPier(ctx, state, t);
  else drawBelfry(ctx, state, t);
  if (state.ending) {
    // Dawn wash over the atelier: warm light, rising sun glow.
    const dawn = ctx.createLinearGradient(0, TOP, 0, BOTTOM);
    dawn.addColorStop(0, 'rgba(255,190,90,0.28)');
    dawn.addColorStop(0.6, 'rgba(255,160,80,0.12)');
    dawn.addColorStop(1, 'rgba(255,210,120,0.05)');
    ctx.fillStyle = dawn;
    ctx.fillRect(0, TOP, W, BOTTOM - TOP);
    radialGlow(ctx, 190, 200, 220, 'rgba(255,220,140,0.35)', 'rgba(255,220,140,0)');
    ctx.fillStyle = 'rgba(255,230,170,0.10)';
    ctx.beginPath();
    ctx.moveTo(110, 120);
    ctx.lineTo(420, 600);
    ctx.lineTo(700, 600);
    ctx.lineTo(300, 120);
    ctx.closePath();
    ctx.fill();
  }
}
