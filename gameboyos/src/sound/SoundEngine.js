class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.initialized = false;
    this.theme = "classic";
    this.themes = {
      classic: { wave: "square", mult: 1 },
      digital: { wave: "sine", mult: 1.2 },
      silent: { wave: "square", mult: 0 },
    };
  }

  init() {
    if (this.initialized) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    this.initialized = true;
  }

  setEnabled(e) {
    this.enabled = e;
  }
  setTheme(t) {
    this.theme = t;
  }

  playNote(freq, startTime, duration, typeOverride) {
    const t = this.themes[this.theme] || this.themes.classic;
    if (!this.enabled || !this.ctx || t.mult === 0) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = typeOverride || t.wave;
    osc.frequency.setValueAtTime(freq * t.mult, startTime);
    gain.gain.setValueAtTime(0.1, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  playBootSound() {
    if (!this.ctx) this.init();
    this.playNote(1046.5, this.ctx.currentTime, 0.1);
    this.playNote(2093.0, this.ctx.currentTime + 0.1, 0.4);
  }
  playSelect() {
    if (!this.ctx) this.init();
    this.playNote(440, this.ctx.currentTime, 0.05);
  }
  playConfirm() {
    if (!this.ctx) this.init();
    this.playNote(523.25, this.ctx.currentTime, 0.05);
    this.playNote(659.25, this.ctx.currentTime + 0.05, 0.1);
  }
  playError() {
    if (!this.ctx) this.init();
    this.playNote(200, this.ctx.currentTime, 0.1, "sawtooth");
  }
  playMove() {
    if (!this.ctx) this.init();
    this.playNote(220, this.ctx.currentTime, 0.03);
  }
  playDelete() {
    if (!this.ctx) this.init();
    this.playNote(150, this.ctx.currentTime, 0.05, "sawtooth");
  }
  playType() {
    if (!this.ctx) this.init();
    this.playNote(800, this.ctx.currentTime, 0.02);
  }
}

export const soundEngine = new SoundEngine();
