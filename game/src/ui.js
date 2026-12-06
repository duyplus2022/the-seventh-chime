// HUD for The Seventh Chime: top bar, hotspot labels, context cursor label,
// dialogue box with portrait and choice buttons, inventory strip, lockbox
// dial overlay and the dawn ending panel. All drawn on the same canvas.

import { wrapText, fillRoundRect, strokeRoundRect } from './util.js';
import { SCENE_TITLES, ENDING_TITLE, ENDING_SUB } from './story.js';
import { ITEM_DEFS, ITEM_ORDER, drawItemIcon, itemName } from './inventory.js';
import { drawPortrait } from './characters.js';
import { hotspotsFor } from './world.js';

const W = 1280;
const TOP = 56;
const BOTTOM = 600;

// Hit areas the input layer needs, rebuilt every frame.
export const hitAreas = {
  tabs: [], // {scene, x, y, w, h}
  buttons: [], // {id, x, y, w, h}
  slots: [], // {item, x, y, w, h}
  choices: [], // {id, x, y, w, h}
  notches: [], // {notch, x, y, w, h}
  playAgain: null, // {x, y, w, h}
};

function drawTopBar(ctx, state) {
  ctx.fillStyle = '#14101c';
  ctx.fillRect(0, 0, W, TOP);
  ctx.fillStyle = '#c9962e';
  ctx.beginPath();
  ctx.arc(32, 28, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#14101c';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VII', 32, 29);
  const titles = SCENE_TITLES[state.scene];
  ctx.fillStyle = '#f2e6c8';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(titles.title, 58, 22);
  ctx.fillStyle = '#c9b48a';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText(state.ending ? 'Vellmere Clockhouse — 07:00 (Dawn Restored)' : titles.sub, 58, 43);
  // Scene tabs
  hitAreas.tabs = [];
  const tabs = [
    { scene: 'atelier', label: '1 · Atelier' },
    { scene: 'pier', label: '2 · Foghorn Pier' },
    { scene: 'belfry', label: '3 · Belfry' },
  ];
  let tx = 480;
  for (const tab of tabs) {
    const w = 128;
    const active = state.scene === tab.scene;
    fillRoundRect(ctx, tx, 12, w, 32, 8, active ? '#c9962e' : '#241d33');
    strokeRoundRect(ctx, tx, 12, w, 32, 8, active ? '#e8b64c' : '#4a3f5e', 1.5);
    ctx.fillStyle = active ? '#14101c' : '#d9cba8';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(tab.label, tx + w / 2, 29);
    hitAreas.tabs.push({ scene: tab.scene, x: tx, y: 12, w, h: 32 });
    tx += w + 10;
  }
  // Right-side buttons
  hitAreas.buttons = [];
  const buttons = [
    { id: 'hotspots', label: state.showHotspots ? 'Hotspots [Tab] ✓' : 'Hotspots [Tab]' },
    { id: 'sound', label: state.soundOn ? 'Sound: On' : 'Sound: Off' },
    { id: 'restart', label: 'Restart' },
  ];
  let bx = W - 24;
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    const w = 104;
    bx -= w;
    fillRoundRect(ctx, bx, 12, w, 32, 8, '#241d33');
    strokeRoundRect(ctx, bx, 12, w, 32, 8, '#4a3f5e', 1.5);
    ctx.fillStyle = '#d9cba8';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, bx + w / 2, 29);
    hitAreas.buttons.push({ id: b.id, x: bx, y: 12, w, h: 32 });
    bx -= 10;
  }
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, TOP);
  ctx.lineTo(W, TOP);
  ctx.stroke();
}

function drawHotspotLabels(ctx, state) {
  const spots = hotspotsFor(state);
  for (const spot of spots) {
    const hovered = state.hover === spot.id;
    const shown = state.showHotspots || hovered;
    if (!shown) continue;
    // Marker dot
    ctx.fillStyle = hovered ? '#e8b64c' : 'rgba(20,16,28,0.85)';
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, hovered ? 10 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, 3, 0, Math.PI * 2);
    ctx.fill();
    // Label pill above the marker
    ctx.font = 'bold 13px Georgia, serif';
    const tw = ctx.measureText(spot.label).width;
    const pw = tw + 26;
    const px = Math.max(8, Math.min(W - pw - 8, spot.x - pw / 2));
    const py = spot.y - 44;
    fillRoundRect(ctx, px, py, pw, 24, 7, 'rgba(20,16,28,0.88)');
    strokeRoundRect(ctx, px, py, pw, 24, 7, '#c9962e', 1.5);
    ctx.fillStyle = '#f2e6c8';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText((spot.kind === 'talk' ? '◆ ' : '• ') + spot.label, px + 13, py + 13);
  }
}

function drawCursorLabel(ctx, state) {
  if (!state.cursorLabel) return;
  const cx = state.fakeCursor ? state.fakeCursor.x : state.hoverX;
  const cy = state.fakeCursor ? state.fakeCursor.y : state.hoverY;
  ctx.font = 'bold 14px Georgia, serif';
  const tw = ctx.measureText(state.cursorLabel).width;
  const pw = tw + 24;
  // Put the label on the side with more room, so it never covers a
  // neighbouring hotspot's label.
  const px = cx >= 640
    ? Math.max(8, cx - pw - 18)
    : Math.max(8, Math.min(W - pw - 8, cx + 18));
  const py = Math.max(TOP + 8, Math.min(BOTTOM - 34, cy + 18));
  fillRoundRect(ctx, px, py, pw, 28, 7, 'rgba(20,16,28,0.92)');
  strokeRoundRect(ctx, px, py, pw, 28, 7, '#7fd4c0', 1.5);
  ctx.fillStyle = '#eafffa';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.cursorLabel, px + 12, py + 15);
  if (state.fakeCursor) {
    // A drawn mouse pointer so the staged shot shows where the cursor is.
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#14101c';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 2, cy + 20);
    ctx.lineTo(cx + 7, cy + 14);
    ctx.lineTo(cx + 12, cy + 20);
    ctx.lineTo(cx + 14, cy + 19);
    ctx.lineTo(cx + 10, cy + 12);
    ctx.lineTo(cx + 17, cy + 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawBottomBar(ctx, state) {
  ctx.fillStyle = '#14101c';
  ctx.fillRect(0, BOTTOM, W, 120);
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, BOTTOM);
  ctx.lineTo(W, BOTTOM);
  ctx.stroke();
  // Dialogue box
  fillRoundRect(ctx, 16, 612, 880, 96, 10, '#1d1826');
  strokeRoundRect(ctx, 16, 612, 880, 96, 10, '#4a3f5e', 1.5);
  drawPortrait(ctx, state.dialogue.portrait, 28, 624, 72);
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(state.dialogue.speaker, 112, 640);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = '15px Georgia, serif';
  const textWidth = state.choices ? 430 : 760;
  const lines = wrapText(ctx, state.dialogue.text, textWidth);
  let ly = 664;
  for (const line of lines.slice(0, 2)) {
    ctx.fillText(line, 112, ly);
    ly += 20;
  }
  // Choice buttons under the dialogue
  hitAreas.choices = [];
  if (state.choices) {
    // Choices stack on the right side of the dialogue box, two rows.
    let cy = 622;
    for (const choice of state.choices) {
      ctx.font = 'bold 13px Georgia, serif';
      const tw = ctx.measureText(choice.label).width;
      const w = Math.min(310, tw + 26);
      const h = 30;
      const x = 566;
      const y = cy;
      fillRoundRect(ctx, x, y, w, h, 8, '#2e4a66');
      strokeRoundRect(ctx, x, y, w, h, 8, '#7fb4d4', 1.5);
      ctx.fillStyle = '#eafffa';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(choice.label, x + w / 2, y + 16);
      hitAreas.choices.push({ id: choice.id, x, y, w, h });
      cy += h + 8;
    }
  }
  // Inventory strip
  fillRoundRect(ctx, 912, 612, 352, 96, 10, '#1d1826');
  strokeRoundRect(ctx, 912, 612, 352, 96, 10, '#4a3f5e', 1.5);
  ctx.fillStyle = '#c9b48a';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('SATCHEL', 928, 630);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '11px Georgia, serif';
  ctx.fillText('Keys 1–4 select · Esc clears', 1000, 630);
  hitAreas.slots = [];
  for (let i = 0; i < 4; i++) {
    const sx = 928 + i * 82;
    const sy = 640;
    const item = ITEM_ORDER[i];
    const owned = item && state.inventory.includes(item);
    const selected = owned && state.selected === item;
    fillRoundRect(ctx, sx, sy, 70, 56, 8, selected ? '#2e4a66' : '#241d33');
    strokeRoundRect(ctx, sx, sy, 70, 56, 8, selected ? '#7fd4c0' : '#4a3f5e', selected ? 2.5 : 1.5);
    if (owned) {
      drawItemIcon(ctx, item, sx + 35, sy + 22, 34);
      ctx.fillStyle = '#f2e6c8';
      ctx.font = 'bold 11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(itemName(item), sx + 35, sy + 48);
      hitAreas.slots.push({ item, x: sx, y: sy, w: 70, h: 56 });
    } else {
      ctx.strokeStyle = '#3a3350';
      ctx.setLineDash([4, 4]);
      strokeRoundRect(ctx, sx + 8, sy + 8, 54, 40, 6, '#3a3350', 1.5);
      ctx.setLineDash([]);
    }
  }
}

function drawLockboxOverlay(ctx, state) {
  ctx.fillStyle = 'rgba(10,8,16,0.72)';
  ctx.fillRect(0, TOP, W, BOTTOM - TOP);
  const bx = 440;
  const by = 150;
  const bw = 400;
  const bh = 280;
  fillRoundRect(ctx, bx, by, bw, bh, 14, '#1d1826');
  strokeRoundRect(ctx, bx, by, bw, bh, 14, '#c9962e', 2.5);
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Mooring Lockbox', 640, by + 38);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = '14px Georgia, serif';
  const hint = 'Four notches. The lighthouse, the logbook and Barnaby all agree —';
  const lines = wrapText(ctx, hint + ' which notch turns true?', 340);
  let ly = by + 66;
  for (const line of lines) {
    ctx.fillText(line, 640, ly);
    ly += 20;
  }
  hitAreas.notches = [];
  const labels = ['I', 'II', 'III', 'IV'];
  for (let i = 0; i < 4; i++) {
    const nx = bx + 36 + i * 88;
    const ny = by + 130;
    const active = state.flags.lockboxNotch === i + 1;
    fillRoundRect(ctx, nx, ny, 72, 72, 10, active ? '#c9962e' : '#241d33');
    strokeRoundRect(ctx, nx, ny, 72, 72, 10, active ? '#e8b64c' : '#4a3f5e', 2);
    ctx.fillStyle = active ? '#14101c' : '#f2e6c8';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(labels[i], nx + 36, ny + 38);
    hitAreas.notches.push({ notch: i + 1, x: nx, y: ny, w: 72, h: 72 });
  }
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#c9b48a';
  ctx.fillText('Click a notch — or press Esc to step back.', 640, by + 240);
  hitAreas.buttons.push({ id: 'close-lockbox', x: bx + bw - 44, y: by + 10, w: 30, h: 30 });
  ctx.fillStyle = '#b3402e';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('✕', bx + bw - 29, by + 26);
}

function drawEndingPanel(ctx, state) {
  const px = 800;
  const py = 96;
  const pw = 360;
  const ph = 190;
  fillRoundRect(ctx, px, py, pw, ph, 12, 'rgba(20,16,28,0.92)');
  strokeRoundRect(ctx, px, py, pw, ph, 12, '#e8b64c', 2);
  ctx.fillStyle = '#e8b64c';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('THE SEVENTH CHIME RESTORED', px + 20, py + 30);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('Dawn Breaks Over Vellmere', px + 20, py + 62);
  ctx.font = '14px Georgia, serif';
  const lines = wrapText(ctx, ENDING_SUB, pw - 40);
  let ly = py + 92;
  for (const line of lines) {
    ctx.fillText(line, px + 20, ly);
    ly += 20;
  }
  const bw = 130;
  const bh = 36;
  const bx = px + 20;
  const by = py + ph - 52;
  fillRoundRect(ctx, bx, by, bw, bh, 8, '#c9962e');
  ctx.fillStyle = '#14101c';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Play Again', bx + bw / 2, by + 19);
  hitAreas.playAgain = { x: bx, y: by, w: bw, h: bh };
}

export function drawHUD(ctx, state) {
  drawTopBar(ctx, state);
  // Hotspot labels stay hidden once dawn breaks: the ending panel owns the
  // top-right of the scene and would cover the mail-chute label.
  if (!state.ending) drawHotspotLabels(ctx, state);
  drawCursorLabel(ctx, state);
  drawBottomBar(ctx, state);
  if (state.lockboxOpen) drawLockboxOverlay(ctx, state);
  if (state.ending) drawEndingPanel(ctx, state);
}
