import {
  ATABAQUE_BPM,
  ATABAQUE_STEPS_PER_CYCLE,
  getEventsForStep,
  getStepDurationSeconds,
  type AtabaqueStep,
} from './atabaquePattern';

/**
 * Ceremonial ambient audio controller.
 * Plays an uploaded welcome narration/audio file when configured by the admin,
 * or synthesizes a warm, subtle Umbanda-inspired atabaque drum rhythm (Rum, Rumpi, Lé
 * + whisper-soft nocturnal harmonic pad) using Web Audio API.
 */
export class CeremonialAudioController {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private padOscillators: OscillatorNode[] = [];
  private schedulerTimer: number | null = null;
  private nextNoteTime = 0;
  private currentStep = 0;
  private currentUrl = '';
  private volume = 0.45;
  private muted = false;
  private playing = false;

  public setSourceUrl(url: string): void {
    const trimmed = url.trim();
    if (trimmed === this.currentUrl) return;
    const wasPlaying = this.playing;
    this.stopAll();
    this.currentUrl = trimmed;
    if (wasPlaying) {
      void this.play();
    }
  }

  public async play(): Promise<boolean> {
    if (this.currentUrl) {
      try {
        if (
          !this.audioEl ||
          this.audioEl.src !== new URL(this.currentUrl, window.location.origin).href
        ) {
          this.audioEl = new Audio(this.currentUrl);
          this.audioEl.loop = true;
        }
        this.audioEl.volume = this.muted ? 0 : this.volume;
        await this.audioEl.play();
        this.playing = true;
        return true;
      } catch {
        // Fallback smoothly to synthesized subtle atabaque soundscape
      }
    }

    try {
      this.startAtabaqueEnsemble();
      this.playing = true;
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public pause(): void {
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.audioCtx && this.masterGain) {
      const now = this.audioCtx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.14);
      window.setTimeout(() => {
        if (!this.playing) {
          this.stopSynthNodes();
        }
      }, 380);
    }
    this.playing = false;
  }

  public setVolume(nextVolume: number): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    this.muted = this.volume === 0;
    this.applyVolume();
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    this.applyVolume();
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public dispose(): void {
    this.stopAll();
  }

  private applyVolume(): void {
    const effective = this.muted ? 0 : this.volume;
    if (this.audioEl) {
      this.audioEl.volume = effective;
    }
    if (this.audioCtx && this.masterGain && this.playing) {
      this.masterGain.gain.setTargetAtTime(effective * 0.48, this.audioCtx.currentTime, 0.08);
    }
  }

  private ensureNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const length = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private startAtabaqueEnsemble(): void {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.audioCtx) {
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }

    const ctx = this.audioCtx;
    if (!this.masterGain) {
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(
        Math.max(0.0001, (this.muted ? 0 : this.volume) * 0.48),
        ctx.currentTime + 1.1
      );

      // Warm room lowpass keeps drums organic, muffled, and deeply subtle
      const warmthFilter = ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.setValueAtTime(1650, ctx.currentTime);
      warmthFilter.Q.setValueAtTime(0.6, ctx.currentTime);

      master.connect(warmthFilter);
      warmthFilter.connect(ctx.destination);
      this.masterGain = master;
    } else {
      this.masterGain.gain.setTargetAtTime(
        (this.muted ? 0 : this.volume) * 0.48,
        ctx.currentTime,
        0.25
      );
    }

    // Whisper-soft low nocturnal pad underneath the drums
    if (this.padOscillators.length === 0 && this.masterGain) {
      const padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.setValueAtTime(280, ctx.currentTime);
      padFilter.connect(this.masterGain);

      const padNotes = [
        { freq: 73.42, gain: 0.045 }, // D2 deep grounding hum
        { freq: 110.0, gain: 0.025 }, // A2 open fifth
      ];

      this.padOscillators = padNotes.map((note) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, ctx.currentTime);
        g.gain.setValueAtTime(note.gain, ctx.currentTime);
        osc.connect(g);
        g.connect(padFilter);
        osc.start();
        return osc;
      });
    }

    // Lookahead Web Audio step scheduler for rock-solid subtle hand-drum groove
    if (this.schedulerTimer === null) {
      this.currentStep = 0;
      this.nextNoteTime = ctx.currentTime + 0.08;
      const stepSec = getStepDurationSeconds(ATABAQUE_BPM);

      const scheduleTick = () => {
        if (!this.audioCtx || !this.masterGain || !this.playing) return;
        const lookAhead = 0.18;
        while (this.nextNoteTime < this.audioCtx.currentTime + lookAhead) {
          const events = getEventsForStep(this.currentStep);
          for (const ev of events) {
            this.triggerDrumHit(this.audioCtx, this.masterGain, ev, this.nextNoteTime);
          }
          // Tiny organic swing/humanization on off-beats
          const swingOffset = this.currentStep % 3 === 2 ? 0.008 : 0;
          this.nextNoteTime += stepSec + swingOffset;
          this.currentStep = (this.currentStep + 1) % ATABAQUE_STEPS_PER_CYCLE;
        }
      };

      scheduleTick();
      this.schedulerTimer = window.setInterval(scheduleTick, 45);
    }
  }

  private triggerDrumHit(
    ctx: AudioContext,
    destination: GainNode,
    step: AtabaqueStep,
    time: number
  ): void {
    // Subtle natural variation per strike so the drumming feels hand-played
    const humanVel = step.velocity * (0.9 + Math.random() * 0.16);
    const humanPitch = step.pitchHz * (0.985 + Math.random() * 0.03);

    if (step.voice === 'shaker') {
      const noise = ctx.createBufferSource();
      noise.buffer = this.ensureNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(humanPitch, time);
      bp.Q.setValueAtTime(1.8, time);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(humanVel * 0.16, time + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + step.decaySec);

      noise.connect(bp);
      bp.connect(gain);
      gain.connect(destination);
      noise.start(time);
      noise.stop(time + step.decaySec + 0.02);
      return;
    }

    // Atabaque membrane resonance (Rum / Rumpi / Lé)
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = step.voice === 'rum' ? 'sine' : 'triangle';

    // Authentic stretched-leather downward pitch drop on strike
    const startPitch =
      step.voice === 'rum'
        ? humanPitch * 1.48
        : step.voice === 'rumpi'
          ? humanPitch * 1.32
          : humanPitch * 1.18;
    bodyOsc.frequency.setValueAtTime(startPitch, time);
    bodyOsc.frequency.exponentialRampToValueAtTime(humanPitch, time + 0.055);
    bodyOsc.frequency.exponentialRampToValueAtTime(humanPitch * 0.92, time + step.decaySec);

    const voiceLevel = step.voice === 'rum' ? 0.56 : step.voice === 'rumpi' ? 0.34 : 0.2;
    bodyGain.gain.setValueAtTime(0.0001, time);
    bodyGain.gain.linearRampToValueAtTime(humanVel * voiceLevel, time + 0.007);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + step.decaySec);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(destination);
    bodyOsc.start(time);
    bodyOsc.stop(time + step.decaySec + 0.03);

    // Gentle warm palm-on-skin attack transient
    const slap = ctx.createBufferSource();
    slap.buffer = this.ensureNoiseBuffer(ctx);
    const slapFilter = ctx.createBiquadFilter();
    slapFilter.type = 'bandpass';
    slapFilter.frequency.setValueAtTime(
      step.voice === 'rum' ? 420 : step.voice === 'rumpi' ? 680 : 960,
      time
    );
    slapFilter.Q.setValueAtTime(1.1, time);

    const slapGain = ctx.createGain();
    slapGain.gain.setValueAtTime(0.0001, time);
    slapGain.gain.linearRampToValueAtTime(humanVel * 0.1, time + 0.004);
    slapGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);

    slap.connect(slapFilter);
    slapFilter.connect(slapGain);
    slapGain.connect(destination);
    slap.start(time);
    slap.stop(time + 0.05);
  }

  private stopSynthNodes(): void {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    for (const osc of this.padOscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // already stopped
      }
    }
    this.padOscillators = [];
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
        // ignore
      }
      this.masterGain = null;
    }
  }

  private stopAll(): void {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    this.stopSynthNodes();
    this.playing = false;
  }
}
