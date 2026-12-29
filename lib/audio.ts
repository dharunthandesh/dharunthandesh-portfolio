/**
 * Procedural Web Audio API sound designer for THE CANDIDATE opening sequence.
 * Zero external audio files required, muted by default, gracefully handles
 * browser autoplay restrictions.
 */
class IntroSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private roomGain: GainNode | null = null;
  private roomOsc: OscillatorNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {
        /* ignore autoplay rejection */
      });
    }
    return this.ctx;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (!next) {
      this.stopAmbience();
      return;
    }
    this.startAmbience();
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public startAmbience(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || this.roomOsc) return;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.value = 54; // subtle dark room tone
    filter.type = "lowpass";
    filter.frequency.value = 140;

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 0.8);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    this.roomOsc = osc;
    this.roomGain = gain;
  }

  public stopAmbience(): void {
    if (!this.ctx || !this.roomGain || !this.roomOsc) return;
    const now = this.ctx.currentTime;
    try {
      this.roomGain.gain.cancelScheduledValues(now);
      this.roomGain.gain.setValueAtTime(Math.max(this.roomGain.gain.value, 0.0001), now);
      this.roomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      const osc = this.roomOsc;
      setTimeout(() => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          /* already stopped */
        }
      }, 300);
    } catch {
      /* ignore teardown error */
    }
    this.roomOsc = null;
    this.roomGain = null;
  }

  public playFootstep(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.09);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public playClick(double = false): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const trigger = (offset: number) => {
      const t = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(1400, t);
      osc.frequency.exponentialRampToValueAtTime(420, t + 0.025);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.035, t + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.04);
    };

    trigger(0);
    if (double) trigger(0.11);
  }

  public playPortalSwell(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [110, 164.81, 220];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 1 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f * 0.96, now);
      osc.frequency.exponentialRampToValueAtTime(f, now + 1.1);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.022 / (idx + 1), now + 0.65);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.0);
    });
  }
}

export const soundEngine = new IntroSoundEngine();

