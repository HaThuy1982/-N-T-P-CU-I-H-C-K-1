class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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
    type: OscillatorType = 'sine',
    volume: number = 0.12,
    delay: number = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public click(): void {
    this.playTone(540, 0.05, 'triangle', 0.06);
  }

  public correct(): void {
    this.playTone(523.25, 0.11, 'sine', 0.13, 0);
    this.playTone(659.25, 0.12, 'sine', 0.13, 0.07);
    this.playTone(783.99, 0.22, 'triangle', 0.14, 0.14);
  }

  public partial(): void {
    this.playTone(440, 0.12, 'sine', 0.1, 0);
    this.playTone(554.37, 0.16, 'sine', 0.1, 0.09);
  }

  public wrong(): void {
    this.playTone(240, 0.16, 'sawtooth', 0.08, 0);
    this.playTone(185, 0.24, 'sawtooth', 0.08, 0.11);
  }

  public tick(): void {
    this.playTone(880, 0.04, 'sine', 0.04);
  }

  public stageClear(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.42 : 0.14, 'triangle', 0.14, idx * 0.1);
    });
  }

  public treasureFanfare(): void {
    const melody = [
      { f: 523.25, d: 0.12, t: 0 },
      { f: 659.25, d: 0.12, t: 0.1 },
      { f: 783.99, d: 0.12, t: 0.2 },
      { f: 1046.5, d: 0.22, t: 0.3 },
      { f: 987.77, d: 0.12, t: 0.52 },
      { f: 1046.5, d: 0.55, t: 0.64 },
    ];
    melody.forEach((m) => {
      this.playTone(m.f, m.d, 'triangle', 0.15, m.t);
      this.playTone(m.f * 0.5, m.d, 'sine', 0.08, m.t);
    });
  }
}

export const soundEngine = new SoundEngine();
