// Game state for The Seventh Chime: one plain object, created fresh per run.
// Memory flags record what the player did and how they spoke, so both NPCs
// can remember it later. Nothing here touches the network or storage.

export function freshState() {
  return {
    scene: 'atelier',
    // True while a staged screenshot is being rendered: freezes animation time.
    shot: false,
    shotName: '',
    shotTime: 1.4,
    time: 0,
    soundOn: true,
    showHotspots: true,
    // Maren's walk position on the scene floor.
    marenX: 430,
    marenTargetX: 430,
    marenFacing: 1,
    marenWalking: false,
    selected: null, // inventory item id, or null
    hover: null, // hotspot id under the cursor, or null
    hoverX: 0,
    hoverY: 0,
    cursorLabel: '',
    fakeCursor: null, // {x, y} drawn only for staged screenshots
    dialogue: {
      speaker: 'MAREN VOSS',
      portrait: 'maren',
      text: 'The Tide-Clock stopped at 6:47 — three minutes before the Seventh Chime. Until it strikes, the dawn ferry waits outside the breakwater.',
    },
    choices: null, // [{id, label}] shown under the dialogue, or null
    lockboxOpen: false, // the notch-dial overlay is visible
    ending: false, // dawn restored; the ending panel is up
    flags: {
      tone: null, // 'gentle' | 'urgent' — how Maren spoke to Barnaby
      foghornPulled: false,
      signalSeen: false, // lighthouse blink: three short, one long
      logbookRead: false, // tide logbook in the mail-chute
      barnabyConfessed: false,
      noteRead: false, // Barnaby's calibration note in the belfry
      ticketGiven: false,
      lockboxNotch: 0, // 0 = unset, 1..4
      lockboxOpened: false,
      pulleyOiled: false,
      clapperSeated: false,
      chimeRestored: false,
    },
    inventory: ['tuning-key', 'tide-ticket'],
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  const i = state.inventory.indexOf(id);
  if (i >= 0) state.inventory.splice(i, 1);
  if (state.selected === id) state.selected = null;
}

// The three clues the lockbox needs before Notch IV will turn.
export function cluesKnown(state) {
  const f = state.flags;
  return f.signalSeen && f.logbookRead && f.barnabyConfessed;
}

export function setDialogue(state, speaker, portrait, text) {
  state.dialogue = { speaker, portrait, text };
  state.choices = null;
}
