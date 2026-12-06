// Input for The Seventh Chime: mouse clicks and hover, keyboard shortcuts.
// Clicks resolve in order: ending panel, lockbox dial, choice buttons, top
// bar, inventory slots, hotspots, then the floor (walk there).

import { hitAreas } from './ui.js';
import { hotspotsFor, activateHotspot, chooseBarnabyTone, setLockboxNotch, goScene } from './world.js';
import { ITEM_ORDER } from './inventory.js';
import { freshState } from './memory.js';
import { dist } from './util.js';

function inside(x, y, r) {
  return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function attachInput(canvas, state, sound, onRestart) {
  function toGame(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 1280,
      y: ((e.clientY - rect.top) / rect.height) * 720,
    };
  }

  function hoverAt(x, y) {
    if (state.lockboxOpen) {
      state.hover = null;
      state.cursorLabel = '';
      return;
    }
    const spots = hotspotsFor(state);
    let best = null;
    let bestD = 1e9;
    for (const spot of spots) {
      const d = dist(x, y, spot.x, spot.y);
      if (d < spot.r + 14 && d < bestD) {
        best = spot;
        bestD = d;
      }
    }
    state.hover = best ? best.id : null;
    state.hoverX = x;
    state.hoverY = y;
    state.cursorLabel = best ? cursorLabelText(state, best) : '';
  }

  function cursorLabelText(s, spot) {
    // Re-implemented here so the input layer never imports the world twice.
    const sel = s.selected;
    if (sel === 'tuning-key') return 'Use Tuning Key on ' + spot.label;
    if (sel === 'tide-ticket') return 'Use Tide Ticket on ' + spot.label;
    if (sel === 'phosphor-oil') return 'Use Phosphor Oil on ' + spot.label;
    if (sel === 'clapper-pin') return 'Use Clapper Pin on ' + spot.label;
    if (spot.kind === 'talk') return 'Talk to ' + spot.label;
    if (spot.kind === 'travel') return 'Go to ' + spot.label;
    return 'Inspect: ' + spot.label;
  }

  canvas.addEventListener('mousemove', (e) => {
    const p = toGame(e);
    hoverAt(p.x, p.y);
  });

  canvas.addEventListener('click', (e) => {
    sound.ensure();
    const p = toGame(e);
    clickAt(state, sound, p.x, p.y, onRestart);
  });

  canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    state.selected = null;
    state.cursorLabel = '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      state.showHotspots = !state.showHotspots;
      return;
    }
    if (e.key === 'Escape') {
      if (state.lockboxOpen) {
        state.lockboxOpen = false;
      } else {
        state.selected = null;
      }
      return;
    }
    if (e.key === 'm' || e.key === 'M') {
      state.soundOn = !state.soundOn;
      sound.setEnabled(state.soundOn);
      return;
    }
    if (e.key >= '1' && e.key <= '4') {
      const item = ITEM_ORDER[Number(e.key) - 1];
      if (item && state.inventory.includes(item)) {
        state.selected = state.selected === item ? null : item;
        sound.click();
      }
      return;
    }
    if (e.key === '1' || e.key === '2' || e.key === '3') return;
  });
}

export function clickAt(state, sound, x, y, onRestart) {
  // Ending panel's Play Again button.
  if (state.ending && inside(x, y, hitAreas.playAgain)) {
    sound.click();
    const fresh = freshState();
    Object.keys(state).forEach((k) => delete state[k]);
    Object.assign(state, fresh);
    if (onRestart) onRestart();
    return;
  }
  // Lockbox dial.
  if (state.lockboxOpen) {
    for (const n of hitAreas.notches) {
      if (inside(x, y, n)) {
        setLockboxNotch(state, n.notch, sound);
        return;
      }
    }
    for (const b of hitAreas.buttons) {
      if (b.id === 'close-lockbox' && inside(x, y, b)) {
        state.lockboxOpen = false;
        return;
      }
    }
    return;
  }
  // Dialogue choices.
  for (const c of hitAreas.choices) {
    if (inside(x, y, c)) {
      sound.click();
      chooseBarnabyTone(state, c.id, sound);
      return;
    }
  }
  // Top bar tabs and buttons.
  for (const tab of hitAreas.tabs) {
    if (inside(x, y, tab)) {
      sound.click();
      goScene(state, tab.scene);
      return;
    }
  }
  for (const b of hitAreas.buttons) {
    if (!inside(x, y, b)) continue;
    if (b.id === 'hotspots') {
      state.showHotspots = !state.showHotspots;
    } else if (b.id === 'sound') {
      state.soundOn = !state.soundOn;
      sound.setEnabled(state.soundOn);
    } else if (b.id === 'restart') {
      const fresh = freshState();
      Object.keys(state).forEach((k) => delete state[k]);
      Object.assign(state, fresh);
      if (onRestart) onRestart();
    }
    sound.click();
    return;
  }
  // Inventory slots.
  for (const slot of hitAreas.slots) {
    if (inside(x, y, slot)) {
      state.selected = state.selected === slot.item ? null : slot.item;
      sound.click();
      return;
    }
  }
  // Hotspots.
  if (y > 56 && y < 600) {
    const spots = hotspotsFor(state);
    let best = null;
    let bestD = 1e9;
    for (const spot of spots) {
      const d = dist(x, y, spot.x, spot.y);
      if (d < spot.r + 14 && d < bestD) {
        best = spot;
        bestD = d;
      }
    }
    if (best) {
      sound.click();
      activateHotspot(state, best, sound);
      return;
    }
    // Walk on the floor.
    if (y > 470) {
      state.marenTargetX = Math.max(120, Math.min(1160, x));
      state.marenFacing = state.marenTargetX >= state.marenX ? 1 : -1;
    }
  }
}
