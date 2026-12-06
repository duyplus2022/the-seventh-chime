// Sound for The Seventh Chime: everything is synthesized with the Web Audio
// API — chimes, foghorn, clicks, ticks. No audio files, no network.

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.master = null;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.5;
    this.master.connect(this.ctx.destination);
  }

  setEnabled(on) {
    this.enabled = on;
    if (this.master) this.master.gain.value = on ? 0.5 : 0;
  }

  tone(freq, start, dur, type, vol, slideTo) {
    if (!this.ctx || !this.enabled) return;
    const t0 = this.ctx.currentTime + start;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol || 0.2, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  click() {
    this.ensure();
    this.tone(880, 0, 0.07, 'triangle', 0.12);
  }

  tick() {
    this.ensure();
    this.tone(1200, 0, 0.04, 'square', 0.05);
  }

  // One bell stroke with a warm overtone.
  chimeStroke(delay, base) {
    this.tone(base, delay, 2.2, 'sine', 0.28);
    this.tone(base * 2.76, delay, 1.1, 'sine', 0.08);
    this.tone(base * 5.4, delay, 0.5, 'sine', 0.03);
  }

  // The Seventh Chime: seven strokes, slow and steady.
  chimeSeven() {
    this.ensure();
    const notes = [523.25, 493.88, 440, 392, 440, 493.88, 523.25];
    notes.forEach((n, i) => this.chimeStroke(i * 0.85, n));
  }

  foghorn() {
    this.ensure();
    this.tone(110, 0, 1.6, 'sawtooth', 0.16, 98);
    this.tone(165, 0, 1.6, 'sawtooth', 0.08, 147);
  }

  unlock() {
    this.ensure();
    this.tone(660, 0, 0.12, 'triangle', 0.15);
    this.tone(990, 0.1, 0.2, 'triangle', 0.15);
  }

  error() {
    this.ensure();
    this.tone(220, 0, 0.18, 'square', 0.07, 180);
  }
}
