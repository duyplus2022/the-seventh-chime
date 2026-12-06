// Story text for The Seventh Chime: scene titles, hotspot lines, NPC dialogue.
// All names, places and lines are original. Dialogue branches remember the
// player's tone (gentle / urgent) and earlier deeds, and Orin quotes them back.

export const SCENE_TITLES = {
  atelier: { title: 'The Tidal Atelier', sub: 'Vellmere Clockhouse — 06:47 (Stopped)' },
  pier: { title: 'The Foghorn Pier', sub: 'Outer Breakwater — Lifting Gale' },
  belfry: { title: 'The Belfry Gear-Room', sub: 'Upper Spire — Brass & Skylight' },
};

export const LINES = {
  intro:
    'The Tide-Clock stopped at 6:47 — three minutes before the Seventh Chime. Until it strikes, the dawn ferry waits outside the breakwater.',
  clock:
    'Stopped dead at 6:47. The minute hand trembles, the pendulum hangs still, and the escapement wheel has a tooth jammed with salt.',
  clockRestored:
    'The Tide-Clock runs true again — 07:00, and the pendulum swings like a heartbeat. Dawn Ferry #7 is already past the shoal.',
  window:
    'Through the fog the lighthouse blinks: three short, one long. Three short, one long. Barnaby taught me that pattern years ago — Notch IV.',
  windowAgain:
    'Three short, one long — Notch IV. The lighthouse keeps repeating it, patient as a metronome.',
  mailChute:
    'The brass mail-chute is jammed with the tide logbook. I fish it out: "Seventh Chime — lock the harbor box at Notch IV. Oil before you wind."',
  mailChuteAgain:
    'The logbook is clear enough: Notch IV, oil the pulley first, and never wind a dry escapement.',
  barnabyIntro:
    'Barnaby does not look up from his bench. "Six-forty-seven, Maren. Three minutes short of the chime, and the ferry full of fishermen."',
  barnabyGentle:
    '"All right, all right." He lowers his voice. "I jammed the escapement myself, child — I feared the Seventh Chime would wake what sleeps under the pier. But the ferry matters more. Notch IV. Now go."',
  barnabyUrgent:
    '"Do not press me, girl." His knuckles whiten on the bench. "Ask me again — gently — and I may tell you what the lockbox needs."',
  barnabyAfter:
    '"Notch IV, Maren. The lighthouse, the logbook and my own confession all say the same. Open the box, oil the pulley, and wind it home."',
  door: 'The blue door opens onto the foghorn pier. The gulls are already arguing about the delay.',
  foghorn:
    'I haul the iron lever down. The foghorn bellows across the water — three gulls rise at once, and somewhere below, the harbor stirs.',
  foghornAgain: 'The foghorn has spoken once already. The gulls have not forgiven me.',
  orinGentle:
    'Orin tips his hat. "Barnaby tapped the glass twice — means you spoke gently to him. And you woke the gulls with my foghorn! Show me your Tide Ticket for the harbor oil."',
  orinUrgent:
    'Orin studies me. "Barnaby says you pressed him hard, girl. He still told you the truth, mind — that is the man. Show me your Tide Ticket and I will give you the oil."',
  orinNoTicket:
    '"No ticket, no oil — harbor rules, not mine. The Tide Ticket in your satchel is the ferry\'s own stamp."',
  orinAfterOil:
    '"Phosphor oil, fresh from the harbor store. One drop on the pulley, mind — and do not wind a dry escapement."',
  lockboxLocked:
    'The maritime lockbox will not turn. Its dial waits at Notch I, and something in me says I have not earned the combination yet.',
  lockboxNeedsClues:
    'The dial resists. I need all three clues first: the lighthouse signal, the tide logbook, and Barnaby\'s own confession.',
  lockboxOpened:
    'Notch IV — the dial clicks like a held breath released. Inside, wrapped in oilcloth: a Bronze Clapper Pin, still warm from the harbor.',
  buoyBell:
    'The harbor buoy bell swings in the gale, tolling soft and off-beat. It sounds like it is counting to seven and keeps losing its place.',
  pierArch: 'The stone arch leads back to the warm light of the atelier.',
  pulley:
    'The counterweight pulley is crusted with sea salt. Its rope groans every time the wind shifts.',
  pulleyOiled:
    'One drop of phosphor oil, and the pulley runs smooth as river water. The counterweight settles into place.',
  bell: 'The Seventh-Chime Bell hangs silent above the gears, its clapper missing. Without the pin, it cannot ring.',
  bellSeated:
    'The Bronze Clapper Pin seats home with a soft click. The bell hums faintly, as if it remembers its own voice.',
  escapementLocked:
    'The Pendulum Escapement will not turn. The pulley is dry, and the bell has no clapper — wind it now and I would break it.',
  escapementReady:
    'Pulley oiled, Bronze Clapper Pin seated, and Notch IV confirmed from the lighthouse blink. Time to wind the Pendulum Escapement home!',
  note: '"Calibration note — Barnaby: Notch IV. Three short, one long. Oil before you wind. The Seventh Chime answers patience, never force."',
  noteAgain: 'Barnaby\'s note, in his cramped hand: Notch IV, oil before you wind.',
  belfryStairs: 'The narrow stairs wind back down to the atelier.',
  ending:
    'Seven clean strokes at sunrise, Maren — and you listened before turning a single gear. The dawn ferry is gliding past the shoal.',
  playAgain: 'The Seventh Chime has been restored. Dawn breaks over Vellmere.',
};

export const CHOICES_BARNABY = [
  { id: 'gentle', label: 'Speak gently — "Tell me, Master. Please."' },
  { id: 'urgent', label: 'Press him — "The ferry is waiting, Master!"' },
];

export const ENDING_TITLE = 'Dawn Breaks Over Vellmere';
export const ENDING_SUB =
  'Notch IV locked true — the harbor bell rang seven steady strokes and Dawn Ferry #7 crossed the shoal safely home.';
