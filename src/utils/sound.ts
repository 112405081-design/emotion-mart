// Lightweight 16-bit Web Audio API chiptune synthesizer (no external assets or APIs)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') {
      return null;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume = 0.06,
    delay = 0
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  public playClick(): void {
    this.playTone(740, 0.06, 'square', 0.05);
    this.playTone(980, 0.05, 'square', 0.04, 0.03);
  }

  public playBlip(pitchShift = 0): void {
    this.playTone(460 + pitchShift, 0.03, 'square', 0.025);
  }

  public playDoorChime(): void {
    // Classic convenience store 2-tone chime in 16-bit style
    this.playTone(659.25, 0.18, 'triangle', 0.08, 0);
    this.playTone(523.25, 0.28, 'triangle', 0.08, 0.16);
  }

  public playScanSweep(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(880, now + 0.35);
    osc.frequency.linearRampToValueAtTime(320, now + 0.7);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.75);
  }

  public playScanComplete(): void {
    this.playTone(523.25, 0.08, 'square', 0.05, 0);
    this.playTone(659.25, 0.08, 'square', 0.05, 0.08);
    this.playTone(1046.5, 0.18, 'square', 0.05, 0.16);
  }

  public playCashRegister(): void {
    this.playTone(880, 0.07, 'square', 0.05, 0);
    this.playTone(1174.66, 0.08, 'square', 0.05, 0.07);
    this.playTone(1567.98, 0.25, 'triangle', 0.08, 0.15);
  }

  public playGlitchAlarm(): void {
    this.playTone(150, 0.12, 'sawtooth', 0.08, 0);
    this.playTone(110, 0.12, 'square', 0.08, 0.12);
    this.playTone(195, 0.14, 'sawtooth', 0.08, 0.24);
    this.playTone(95, 0.24, 'sawtooth', 0.08, 0.38);
  }

  public playTruthRevealChord(): void {
    this.playTone(220, 0.45, 'triangle', 0.06, 0);
    this.playTone(261.63, 0.45, 'triangle', 0.05, 0.06);
    this.playTone(311.13, 0.55, 'triangle', 0.05, 0.12);
  }

  public playEndingChime(): void {
    this.playTone(392, 0.22, 'triangle', 0.06, 0);
    this.playTone(493.88, 0.22, 'triangle', 0.06, 0.18);
    this.playTone(587.33, 0.22, 'triangle', 0.06, 0.36);
    this.playTone(783.99, 0.48, 'triangle', 0.07, 0.54);
  }
}

export const sound = new SoundEngine();
