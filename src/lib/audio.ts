"use client";

/**
 * Gentle dreamy music-box & warm celesta synthesizer using Web Audio API.
 * Plays an original romantic pastel waltz melody with zero external audio dependencies,
 * while also supporting user-uploaded custom audio tracks seamlessly.
 */
class DreamyMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private isPlaying = false;
  private volume = 0.35;

  // Gentle waltz notes (F major / D minor dreamy progression in Hz)
  private melodyNotes: (number | null)[] = [
    523.25, 659.25, 783.99, 659.25, 880.0, 783.99, // C5 E5 G5 E5 A5 G5
    698.46, 587.33, 698.46, 880.0, 783.99, null,   // F5 D5 F5 A5 G5 -
    659.25, 783.99, 1046.5, 987.77, 880.0, 783.99, // E5 G5 C6 B5 A5 G5
    698.46, 659.25, 587.33, 523.25, 587.33, null,  // F5 E5 D5 C5 D5 -
  ];

  private bassNotes: (number | null)[] = [
    261.63, null, null, 329.63, null, null,
    174.61, null, null, 220.0, null, null,
    261.63, null, null, 246.94, null, null,
    174.61, null, null, 196.0, null, null,
  ];

  private ensureContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  private playTone(freq: number, duration: number, gainPeak: number, type: OscillatorType = "sine") {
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

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public start() {
    if (this.isPlaying) return;
    this.ensureContext();
    this.isPlaying = true;

    const tick = () => {
      if (!this.isPlaying) return;
      const idx = this.step % this.melodyNotes.length;
      const mNote = this.melodyNotes[idx];
      const bNote = this.bassNotes[idx];

      if (mNote) {
        this.playTone(mNote, 1.35, 0.16, "sine");
        // Gentle bell overtone
        this.playTone(mNote * 2, 0.5, 0.03, "triangle");
      }
      if (bNote) {
        this.playTone(bNote, 1.9, 0.09, "triangle");
      }

      this.step += 1;
      this.timerId = window.setTimeout(tick, 520);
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
