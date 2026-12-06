// World logic for The Seventh Chime: hotspots, their actions, and the puzzle.
// The lockbox opens only when the player has all three clues — lighthouse
// signal, tide logbook, Barnaby's confession — at Notch IV. The escapement
// winds only after the pulley is oiled and the clapper is seated.

import { LINES, CHOICES_BARNABY } from './story.js';
import { cluesKnown, giveItem, hasItem, setDialogue, takeItem } from './memory.js';

export const SCENE_ORDER = ['atelier', 'pier', 'belfry'];

// Hotspots: id, label, kind, position and radius on the 1280x720 canvas.
export function hotspotsFor(state) {
  if (state.scene === 'atelier') {
    return [
      { id: 'clock', label: state.ending ? 'Restored Tide-Clock' : 'Stopped Tide-Clock', kind: 'inspect', x: 640, y: 252, r: 96 },
      { id: 'window', label: 'Fogged Harbor Window', kind: 'inspect', x: 195, y: 240, r: 70 },
      { id: 'mail', label: 'Brass Mail-Chute', kind: 'inspect', x: 830, y: 200, r: 60 },
      { id: 'barnaby', label: 'Master Barnaby', kind: 'talk', x: 1010, y: 380, r: 62 },
      { id: 'door', label: 'Blue Door — to the Pier', kind: 'travel', x: 1190, y: 330, r: 70 },
    ];
  }
  if (state.scene === 'pier') {
    return [
      { id: 'foghorn', label: 'Iron Foghorn Lever', kind: 'use', x: 320, y: 320, r: 62 },
      { id: 'orin', label: 'Harbor-Keeper Orin', kind: 'talk', x: 640, y: 380, r: 62 },
      { id: 'lockbox', label: 'Mooring Lockbox', kind: 'use', x: 895, y: 434, r: 58 },
      { id: 'buoy', label: 'Harbor Buoy Bell', kind: 'inspect', x: 1082, y: 290, r: 56 },
      { id: 'arch', label: 'Stone Arch — to the Atelier', kind: 'travel', x: 100, y: 330, r: 66 },
    ];
  }
  return [
    { id: 'pulley', label: 'Oiled Counterweight Pulley', kind: 'use', x: 361, y: 300, r: 66 },
    { id: 'escapement', label: 'Pendulum Escapement', kind: 'use', x: 640, y: 300, r: 92 },
    { id: 'bell', label: 'Seventh-Chime Bell', kind: 'use', x: 1005, y: 280, r: 66 },
    { id: 'note', label: "Barnaby's Calibration Note", kind: 'inspect', x: 1120, y: 330, r: 56 },
    { id: 'stairs', label: 'Stairs — to the Atelier', kind: 'travel', x: 102, y: 400, r: 60 },
  ];
}

export function cursorLabelFor(state, spot) {
  const sel = state.selected;
  if (sel === 'tuning-key') return 'Use Tuning Key on ' + spot.label;
  if (sel === 'tide-ticket') return 'Use Tide Ticket on ' + spot.label;
  if (sel === 'phosphor-oil') return 'Use Phosphor Oil on ' + spot.label;
  if (sel === 'clapper-pin') return 'Use Clapper Pin on ' + spot.label;
  if (spot.kind === 'talk') return 'Talk to ' + spot.label;
  if (spot.kind === 'travel') return 'Go to ' + spot.label;
  return 'Inspect: ' + spot.label;
}

// Walk Maren toward a point on the floor, then run the action.
function walkTo(state, x, done) {
  state.marenTargetX = Math.max(120, Math.min(1160, x));
  state.marenFacing = state.marenTargetX >= state.marenX ? 1 : -1;
  if (done) done();
}

export function activateHotspot(state, spot, sound) {
  const f = state.flags;
  walkTo(state, spot.x);
  if (state.selected) {
    useSelectedOn(state, spot, sound);
    return;
  }
  switch (spot.id) {
    case 'clock':
      setDialogue(state, 'MAREN VOSS', 'maren', state.ending ? LINES.clockRestored : LINES.clock);
      break;
    case 'window':
      if (!f.signalSeen) {
        f.signalSeen = true;
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.window);
      } else {
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.windowAgain);
      }
      sound.tick();
      break;
    case 'mail':
      if (!f.logbookRead) {
        f.logbookRead = true;
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.mailChute);
      } else {
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.mailChuteAgain);
      }
      break;
    case 'barnaby':
      if (f.barnabyConfessed) {
        setDialogue(state, 'MASTER BARNABY', 'barnaby', LINES.barnabyAfter);
      } else {
        setDialogue(state, 'MASTER BARNABY', 'barnaby', LINES.barnabyIntro);
        state.choices = CHOICES_BARNABY.slice();
      }
      break;
    case 'door':
      goScene(state, 'pier');
      setDialogue(state, 'MAREN VOSS', 'maren', LINES.door);
      break;
    case 'foghorn':
      if (!f.foghornPulled) {
        f.foghornPulled = true;
        sound.foghorn();
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.foghorn);
      } else {
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.foghornAgain);
      }
      break;
    case 'orin':
      talkToOrin(state, sound);
      break;
    case 'lockbox':
      if (f.lockboxOpened) {
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.lockboxOpened);
      } else {
        state.lockboxOpen = true;
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.lockboxLocked);
      }
      break;
    case 'buoy':
      sound.chimeStroke(0, 392);
      setDialogue(state, 'MAREN VOSS', 'maren', LINES.buoyBell);
      break;
    case 'arch':
      goScene(state, 'atelier');
      setDialogue(state, 'MAREN VOSS', 'maren', LINES.pierArch);
      break;
    case 'pulley':
      setDialogue(state, 'MAREN VOSS', 'maren', f.pulleyOiled ? LINES.pulleyOiled : LINES.pulley);
      break;
    case 'escapement':
      if (f.pulleyOiled && f.clapperSeated && f.lockboxOpened) {
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.escapementReady);
      } else {
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.escapementLocked);
      }
      break;
    case 'bell':
      setDialogue(state, 'MAREN VOSS', 'maren', f.clapperSeated ? LINES.bellSeated : LINES.bell);
      break;
    case 'note':
      if (!f.noteRead) {
        f.noteRead = true;
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.note);
      } else {
        setDialogue(state, 'MAREN VOSS', 'maren', LINES.noteAgain);
      }
      break;
    case 'stairs':
      goScene(state, 'atelier');
      setDialogue(state, 'MAREN VOSS', 'maren', LINES.belfryStairs);
      break;
    default:
      break;
  }
}

function useSelectedOn(state, spot, sound) {
  const sel = state.selected;
  const f = state.flags;
  if (spot.id === 'orin' && sel === 'tide-ticket') {
    takeItem(state, 'tide-ticket');
    f.ticketGiven = true;
    giveItem(state, 'phosphor-oil');
    sound.unlock();
    setDialogue(state, 'HARBOR-KEEPER ORIN', 'orin', LINES.orinAfterOil);
    return;
  }
  if (spot.id === 'pulley' && sel === 'phosphor-oil') {
    takeItem(state, 'phosphor-oil');
    f.pulleyOiled = true;
    sound.unlock();
    setDialogue(state, 'MAREN VOSS', 'maren', LINES.pulleyOiled);
    return;
  }
  if (spot.id === 'bell' && sel === 'clapper-pin') {
    takeItem(state, 'clapper-pin');
    f.clapperSeated = true;
    sound.chimeStroke(0, 523.25);
    setDialogue(state, 'MAREN VOSS', 'maren', LINES.bellSeated);
    return;
  }
  if (spot.id === 'escapement' && sel === 'tuning-key') {
    if (f.pulleyOiled && f.clapperSeated && f.lockboxOpened) {
      restoreChime(state, sound);
    } else {
      sound.error();
      setDialogue(state, 'MAREN VOSS', 'maren', LINES.escapementLocked);
    }
    return;
  }
  sound.error();
  setDialogue(state, 'MAREN VOSS', 'maren', 'That does nothing here. The ' + sel.replace(/-/g, ' ') + ' belongs somewhere else.');
}

export function chooseBarnabyTone(state, tone, sound) {
  const f = state.flags;
  f.tone = tone;
  state.choices = null;
  if (tone === 'gentle') {
    f.barnabyConfessed = true;
    sound.unlock();
    setDialogue(state, 'MASTER BARNABY', 'barnaby', LINES.barnabyGentle);
  } else {
    sound.error();
    setDialogue(state, 'MASTER BARNABY', 'barnaby', LINES.barnabyUrgent);
  }
}

function talkToOrin(state, sound) {
  const f = state.flags;
  if (f.ticketGiven) {
    setDialogue(state, 'HARBOR-KEEPER ORIN', 'orin', LINES.orinAfterOil);
    return;
  }
  if (!hasItem(state, 'tide-ticket')) {
    setDialogue(state, 'HARBOR-KEEPER ORIN', 'orin', LINES.orinNoTicket);
    return;
  }
  const line = f.tone === 'urgent' ? LINES.orinUrgent : LINES.orinGentle;
  setDialogue(state, 'HARBOR-KEEPER ORIN', 'orin', line);
  sound.tick();
}

export function setLockboxNotch(state, notch, sound) {
  const f = state.flags;
  f.lockboxNotch = notch;
  if (notch !== 4) {
    sound.error();
    setDialogue(state, 'MAREN VOSS', 'maren', 'Notch ' + ['I', 'II', 'III', 'IV'][notch - 1] + ' — the dial holds, but nothing clicks.');
    return;
  }
  if (!cluesKnown(state)) {
    sound.error();
    setDialogue(state, 'MAREN VOSS', 'maren', LINES.lockboxNeedsClues);
    return;
  }
  f.lockboxOpened = true;
  state.lockboxOpen = false;
  giveItem(state, 'clapper-pin');
  sound.unlock();
  setDialogue(state, 'MAREN VOSS', 'maren', LINES.lockboxOpened);
}

export function restoreChime(state, sound) {
  const f = state.flags;
  f.chimeRestored = true;
  state.ending = true;
  state.scene = 'atelier';
  state.marenX = 430;
  state.marenTargetX = 430;
  state.lockboxOpen = false;
  state.choices = null;
  sound.chimeSeven();
  setDialogue(state, 'MASTER BARNABY', 'barnaby', LINES.ending);
}

export function goScene(state, scene) {
  state.scene = scene;
  state.lockboxOpen = false;
  state.choices = null;
  state.selected = null;
  state.marenX = scene === 'atelier' ? 430 : scene === 'pier' ? 430 : 500;
  state.marenTargetX = state.marenX;
}

export function update(state, dt) {
  const dx = state.marenTargetX - state.marenX;
  if (Math.abs(dx) > 4) {
    state.marenWalking = true;
    state.marenX += Math.sign(dx) * Math.min(Math.abs(dx), 260 * dt);
    state.marenFacing = dx > 0 ? 1 : -1;
  } else {
    state.marenWalking = false;
    state.marenX = state.marenTargetX;
  }
  state.time += dt;
}
