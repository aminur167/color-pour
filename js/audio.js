/* ==========================================================================
   Color Pour — Lush Procedural Web Audio Liquid Synth & Mobile Haptics
   Zero external audio assets · iOS Safari & Chrome autoplay-safe
   ========================================================================== */

window.ColorPour = window.ColorPour || {};

(function () {
  class LiquidAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.noiseBuffer = null;
      this.muted = false;
      this.hapticsEnabled = true;
      this._bindGlobalUnlock();
    }

    _bindGlobalUnlock() {
      const unlockOnce = () => {
        this.unlock();
      };
      window.addEventListener('pointerdown', unlockOnce, { passive: true });
      window.addEventListener('touchstart', unlockOnce, { passive: true });
      window.addEventListener('keydown', unlockOnce, { passive: true });
    }

    _ensureContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        const comp = this.ctx.createDynamicsCompressor();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.72;
        this.master.connect(comp);
        comp.connect(this.ctx.destination);
        this._buildNoiseBuffer();
      }
      return this.ctx;
    }

    _buildNoiseBuffer() {
      if (!this.ctx) return;
      const sampleRate = this.ctx.sampleRate;
      const len = sampleRate * 1.0;
      const buf = this.ctx.createBuffer(1, len, sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        // Soft pink-ish noise for realistic flowing water texture
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.08) * 1.4;
      }
      this.noiseBuffer = buf;
    }

    unlock() {
      if (this.muted) return;
      const ctx = this._ensureContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    }

    setMuted(flag) {
      this.muted = Boolean(flag);
      if (this.master && this.ctx) {
        this.master.gain.setValueAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime);
      }
    }

    setHapticsEnabled(flag) {
      this.hapticsEnabled = Boolean(flag);
    }

    vibrate(pattern) {
      if (!this.hapticsEnabled) return;
      try {
        if (navigator && typeof navigator.vibrate === 'function') {
          navigator.vibrate(pattern);
        }
      } catch (_) {}
    }

    // Crisp glass bottle tap / lift
    playSelect() {
      this.vibrate(10);
      if (this.muted) return;
      const ctx = this._ensureContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const now = ctx.currentTime;
      this._tone(920, 'sine', now, 0.11, 0.34);
      this._tone(1380, 'triangle', now + 0.015, 0.09, 0.18);
    }

    // Soft glass set-down
    playDeselect() {
      if (this.muted) return;
      const ctx = this._ensureContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const now = ctx.currentTime;
      this._tone(540, 'sine', now, 0.09, 0.24);
    }

    // Realistic flowing water + rising resonant bubble glugs
    playPour(units) {
      this.vibrate(14);
      if (this.muted) return;
      const ctx = this._ensureContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const now = ctx.currentTime;
      const dur = 0.28 + units * 0.11;

      // 1. Filtered flowing water stream texture
      if (this.noiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(750, now);
        filter.frequency.exponentialRampToValueAtTime(1650, now + dur);
        filter.Q.value = 2.4;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.32, now + 0.05);
        gain.gain.setValueAtTime(0.28, now + Math.max(0.06, dur - 0.06));
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.03);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.master);
        src.start(now);
        src.stop(now + dur + 0.04);
      }

      // 2. Ascending resonant liquid bubble pops
      const bubbleCount = Math.max(4, units * 3);
      const step = dur / bubbleCount;
      for (let i = 0; i < bubbleCount; i++) {
        const t = now + i * step;
        const fStart = 340 + i * 52 + Math.random() * 30;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(fStart, t);
        osc.frequency.exponentialRampToValueAtTime(fStart * 1.65, t + 0.075);

        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.28, t + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);

        osc.connect(gain);
        gain.connect(this.master);
        osc.start(t);
        osc.stop(t + 0.095);
      }
    }

    // Sparkling chime when a bottle is 100% sorted
    playBottleComplete() {
      this.vibrate([16, 22, 16]);
      if (this.muted) return;
      const ctx = this._ensureContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const now = ctx.currentTime;
      [659.25, 880, 1046.5, 1318.5].forEach((f, idx) => {
        this._tone(f, 'triangle', now + idx * 0.065, 0.32, 0.34);
      });
    }

    // Triumphant level-clear fanfare
    playWin() {
      this.vibrate([22, 26, 22, 26, 48]);
      if (this.muted) return;
      const ctx = this._ensureContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
        this._tone(f, 'triangle', now + idx * 0.085, 0.4, 0.36);
        this._tone(f * 2, 'sine', now + idx * 0.085 + 0.01, 0.26, 0.15);
      });
    }

    // Soft muted thud for invalid pour
    playInvalid() {
      this.vibrate([28, 18, 28]);
      if (this.muted) return;
      const ctx = this._ensureContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.15);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.17);
    }

    _tone(freq, type, start, dur, vol) {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(vol, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    }
  }

  window.ColorPour.Audio = new LiquidAudio();
})();
