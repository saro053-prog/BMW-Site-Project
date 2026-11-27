// Web Audio API Procedural Sound Engine
// Realistic luxury vehicle acoustics: M V8 TwinPower Turbo roar, Hans Zimmer electric whoosh, and haptic clicks
// Includes automatic AudioNode graph garbage collection to prevent memory leaks and audio thread exhaustion

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.isInitialized = false;
  }

  init() {
    if (this.isInitialized && this.ctx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        this.isInitialized = true;
      }
    } catch {
      // AudioContext unavailable or blocked by browser policy
    }
  }

  ensureContext() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Garbage collection helper to disconnect nodes when sound finishes
  cleanupNodes(...nodes) {
    return () => {
      nodes.forEach((node) => {
        try {
          if (node && typeof node.disconnect === 'function') {
            node.disconnect();
          }
        } catch {
          // Node already disconnected
        }
      });
    };
  }

  setMuted(muted) {
    this.muted = muted;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  // Realistic M Twin-Turbo V8 Rev simulation
  playEngineRoar() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      
      // Sub oscillator (deep engine rumble)
      const oscSub = this.ctx.createOscillator();
      const gainSub = this.ctx.createGain();
      oscSub.type = 'sawtooth';
      oscSub.frequency.setValueAtTime(65, now);
      oscSub.frequency.exponentialRampToValueAtTime(160, now + 0.35);
      oscSub.frequency.exponentialRampToValueAtTime(95, now + 0.9);

      // Lowpass filter for deep throaty growl
      const filterSub = this.ctx.createBiquadFilter();
      filterSub.type = 'lowpass';
      filterSub.frequency.setValueAtTime(280, now);
      filterSub.frequency.exponentialRampToValueAtTime(900, now + 0.35);
      filterSub.frequency.exponentialRampToValueAtTime(320, now + 0.9);

      gainSub.gain.setValueAtTime(0.01, now);
      gainSub.gain.linearRampToValueAtTime(0.28, now + 0.1);
      gainSub.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

      oscSub.connect(filterSub);
      filterSub.connect(gainSub);
      gainSub.connect(this.ctx.destination);

      // High harmonic oscillator (turbo whistle & exhaust rasps)
      const oscHigh = this.ctx.createOscillator();
      const gainHigh = this.ctx.createGain();
      oscHigh.type = 'triangle';
      oscHigh.frequency.setValueAtTime(130, now);
      oscHigh.frequency.exponentialRampToValueAtTime(380, now + 0.35);
      oscHigh.frequency.exponentialRampToValueAtTime(190, now + 0.9);

      gainHigh.gain.setValueAtTime(0.005, now);
      gainHigh.gain.linearRampToValueAtTime(0.12, now + 0.2);
      gainHigh.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

      oscHigh.connect(gainHigh);
      gainHigh.connect(this.ctx.destination);

      // Auto-disconnect AudioNodes to prevent memory leaks
      oscSub.onended = this.cleanupNodes(oscSub, filterSub, gainSub);
      oscHigh.onended = this.cleanupNodes(oscHigh, gainHigh);

      oscSub.start(now);
      oscSub.stop(now + 1.1);
      oscHigh.start(now);
      oscHigh.stop(now + 1.1);
    } catch {
      // Audio playback suppressed safely
    }
  }

  // Authentic BMW M Exhaust Acceleration with Turbo Whistle & Burble Crackles
  playExhaustAccelerate() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;

      // 1. Primary Engine Roar (Throttle Surge)
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(55, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.38);
      osc.frequency.exponentialRampToValueAtTime(80, now + 1.25);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300, now);
      filter.frequency.exponentialRampToValueAtTime(1100, now + 0.38);
      filter.frequency.exponentialRampToValueAtTime(350, now + 1.25);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.onended = this.cleanupNodes(osc, filter, gain);
      osc.start(now);
      osc.stop(now + 1.3);

      // 2. Twin-Scroll Turbocharger Whistle
      const turbo = this.ctx.createOscillator();
      const turboGain = this.ctx.createGain();
      turbo.type = 'sine';
      turbo.frequency.setValueAtTime(450, now);
      turbo.frequency.exponentialRampToValueAtTime(980, now + 0.38);
      turbo.frequency.exponentialRampToValueAtTime(300, now + 1.1);

      turboGain.gain.setValueAtTime(0.002, now);
      turboGain.gain.linearRampToValueAtTime(0.08, now + 0.22);
      turboGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

      turbo.connect(turboGain);
      turboGain.connect(this.ctx.destination);

      turbo.onended = this.cleanupNodes(turbo, turboGain);
      turbo.start(now);
      turbo.stop(now + 1.1);

      // 3. Dual Exhaust Overrun Pops / Burbles
      [0.45, 0.58].forEach((popTime, i) => {
        const popOsc = this.ctx.createOscillator();
        const popGain = this.ctx.createGain();
        popOsc.type = 'triangle';
        popOsc.frequency.setValueAtTime(140 - i * 30, now + popTime);
        popOsc.frequency.exponentialRampToValueAtTime(30, now + popTime + 0.08);

        popGain.gain.setValueAtTime(0.22, now + popTime);
        popGain.gain.exponentialRampToValueAtTime(0.001, now + popTime + 0.08);

        popOsc.connect(popGain);
        popGain.connect(this.ctx.destination);

        popOsc.onended = this.cleanupNodes(popOsc, popGain);
        popOsc.start(now + popTime);
        popOsc.stop(now + popTime + 0.09);
      });
    } catch {
      // Audio playback suppressed safely
    }
  }

  // Futuristic BMW IconicSounds Electric Whoosh
  playElectricWhoosh() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.5);
      osc.frequency.exponentialRampToValueAtTime(440, now + 1.0);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(450, now);
      filter.Q.setValueAtTime(3, now);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.onended = this.cleanupNodes(osc, filter, gain);
      osc.start(now);
      osc.stop(now + 1.1);
    } catch {
      // Ignore
    }
  }

  // Luxury mechanical haptic click
  playClick() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.onended = this.cleanupNodes(osc, gain);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // Ignore
    }
  }

  // Crystalline chime for mode/color selection
  playChime() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now); // A5 note
      osc.frequency.setValueAtTime(1320, now + 0.08); // E6 harmonic

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.onended = this.cleanupNodes(osc, gain);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch {
      // Ignore
    }
  }
}

export const sound = new SoundEngine();
