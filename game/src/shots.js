// Deterministic shot staging for The Seventh Chime: ?shot=cover | pier |
// belfry | ending (with an optional &seed=, ignored — the seed is fixed).
// Each shot sets the exact state, dialogue, cursor label and fake cursor the
// screenshot must show, and freezes animation time so renders are stable.

import { setDialogue } from './memory.js';
import { LINES } from './story.js';

export function applyShot(state, name) {
  state.shot = true;
  state.shotName = name;
  state.showHotspots = true;
  state.soundOn = true;
  state.selected = null;
  state.lockboxOpen = false;
  state.choices = null;

  if (name === 'cover') {
    state.scene = 'atelier';
    state.ending = false;
    state.marenX = 430;
    state.marenTargetX = 430;
    state.marenFacing = 1;
    state.inventory = ['tuning-key', 'tide-ticket'];
    state.flags = {
      tone: null, foghornPulled: false, signalSeen: false, logbookRead: false,
      barnabyConfessed: false, noteRead: false, ticketGiven: false,
      lockboxNotch: 0, lockboxOpened: false, pulleyOiled: false,
      clapperSeated: false, chimeRestored: false,
    };
    setDialogue(state, 'MAREN VOSS', 'maren', LINES.intro);
    state.hover = 'clock';
    state.cursorLabel = 'Inspect: Stopped Tide-Clock';
    state.fakeCursor = { x: 640, y: 252 };
    state.shotTime = 1.4;
  } else if (name === 'pier') {
    state.scene = 'pier';
    state.ending = false;
    state.marenX = 470;
    state.marenTargetX = 470;
    state.marenFacing = 1;
    state.inventory = ['tuning-key', 'tide-ticket'];
    state.flags = {
      tone: 'gentle', foghornPulled: true, signalSeen: true, logbookRead: true,
      barnabyConfessed: true, noteRead: false, ticketGiven: false,
      lockboxNotch: 0, lockboxOpened: false, pulleyOiled: false,
      clapperSeated: false, chimeRestored: false,
    };
    state.selected = 'tide-ticket';
    setDialogue(state, 'HARBOR-KEEPER ORIN', 'orin', LINES.orinGentle);
    state.hover = 'orin';
    state.cursorLabel = 'Use Tide Ticket on Harbor-Keeper Orin';
    state.fakeCursor = { x: 640, y: 380 };
    state.shotTime = 2.6;
  } else if (name === 'belfry') {
    state.scene = 'belfry';
    state.ending = false;
    state.marenX = 500;
    state.marenTargetX = 500;
    state.marenFacing = 1;
    state.inventory = ['tuning-key', 'phosphor-oil'];
    state.flags = {
      tone: 'gentle', foghornPulled: true, signalSeen: true, logbookRead: true,
      barnabyConfessed: true, noteRead: true, ticketGiven: true,
      lockboxNotch: 4, lockboxOpened: true, pulleyOiled: true,
      clapperSeated: true, chimeRestored: false,
    };
    state.selected = 'tuning-key';
    setDialogue(state, 'MAREN VOSS', 'maren', LINES.escapementReady);
    state.hover = 'escapement';
    state.cursorLabel = 'Use Tuning Key on Pendulum Escapement';
    state.fakeCursor = { x: 640, y: 300 };
    state.shotTime = 3.1;
  } else if (name === 'ending') {
    state.scene = 'atelier';
    state.ending = true;
    state.marenX = 430;
    state.marenTargetX = 430;
    state.marenFacing = 1;
    state.inventory = ['tuning-key', 'phosphor-oil'];
    state.flags = {
      tone: 'gentle', foghornPulled: true, signalSeen: true, logbookRead: true,
      barnabyConfessed: true, noteRead: true, ticketGiven: true,
      lockboxNotch: 4, lockboxOpened: true, pulleyOiled: true,
      clapperSeated: true, chimeRestored: true,
    };
    setDialogue(state, 'MASTER BARNABY', 'barnaby', LINES.ending);
    state.hover = 'clock';
    state.cursorLabel = '';
    state.fakeCursor = null;
    state.shotTime = 1.4;
  }
  state.time = state.shotTime;
}
