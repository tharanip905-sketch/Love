"use client";

export type BuiltinTrackMode = "waltz" | "birthday";

/**
 * Gentle dreamy music-box & warm celesta synthesizer using Web Audio API.
 * Supports both an original romantic velvet waltz and a Happy Birthday music-box chime.
 */
class DreamyMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private isPlaying = false;
  private volume = 0.35;
  private mode: BuiltinTrackMode = "birthday";

  private waltzMelody: (number | null)[] = [
    523.25, 659.25, 783.99, 659.25, 880.0, 783.99,
    698.46, 587.33, 698.46, 880.0, 783.99, null,
    659.25, 783.99, 1046.5, 987.77, 880.0, 783.99,
    698.46, 659.25, 587.33, 523.25, 587.33, null,
  ];

  private waltzBass: (number | null)[] = [
    261.63, null, null, 329.63, null, null,
    174.61, null, null, 220.0, null, null,
    261.63, null, null, 246.94, null, null,
    174.61, null, null, 196.0, null, null,
  ];

  // Happy Birthday music-box arrangement (C major)
  private birthdayMelody: (number | null)[] = [
    392.0, 392.0, 440.0, 392.0, 523.25, 493.88, null,
    392.0, 392.0, 440.0, 392.0, 587.33, 523.25, null,
    392.0, 392.0, 783.99, 659.25, 523.25, 493.88, 440.0, null,
    698.46, 698.46, 659.25, 523.25, 587.33, 523.25, null, null,
  ];

  private birthdayBass: (number | null)[] = [
    196.0, null, 261.63, null, 261.63, 196.0, null,
    196.0, null, 196.0, null, 246.94, 261.63, null,
    261.63, null, 261.63, null, 174.61, null, 174.61, null,
    174.61, null, 261.63, null, 196.0, 261.63, null, null,
  ];

  private ensureContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = "sine"
  ) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public setMode(mode: BuiltinTrackMode) {
    this.mode = mode;
    this.step = 0;
  }

  public getMode(): BuiltinTrackMode {
    return this.mode;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.volume,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public start() {
    if (this.isPlaying) return;
    this.ensureContext();
    this.isPlaying = true;

    const tick = () => {
      if (!this.isPlaying) return;
      const melody =
        this.mode === "birthday" ? this.birthdayMelody : this.waltzMelody;
      const bass =
        this.mode === "birthday" ? this.birthdayBass : this.waltzBass;
      const idx = this.step % melody.length;
      const mNote = melody[idx];
      const bNote = bass[idx];

      if (mNote) {
        this.playTone(mNote, 1.35, 0.16, "sine");
        this.playTone(mNote * 2, 0.5, 0.03, "triangle");
      }
      if (bNote) {
        this.playTone(bNote, 1.9, 0.09, "triangle");
      }

      this.step += 1;
      const intervalMs = this.mode === "birthday" ? 440 : 520;
      this.timerId = window.setTimeout(tick, intervalMs);
    };

    tick();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const dreamyMusicBox = new DreamyMusicBox();
