import { useState, useEffect, useRef, useMemo, useCallback, useId } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  BookOpen,
  Music,
  GitBranch,
  Award,
  Plus,
  Search,
  Volume2,
  Play,
  Pause,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Upload,
  X,
  Disc,
  FileText,
  ChevronRight,
  RefreshCw,
  Feather,
  Image as ImageIcon,
  Download,
  Wifi,
  WifiOff,
  Copy,
  Check,
  Pencil,
  Trash2
} from 'lucide-react';
import {
  INITIAL_MUSICIANS,
  GHARANA_ATLAS,
  PRACTICE_QUESTIONS
} from './data/musicians';
import type { Musician, SignatureTaal } from './data/musicians';
import { CLASSIC_RAGAS, CLASSIC_TAALS, getRagaPerformancePicks } from './data/catalog';

// ============================================================================
// 1. MUSICAL THEORY & WEB AUDIO SYNTHESIS ENGINE (TANPURA, RAGA SWARS, TAAL)
// ============================================================================

const SA_FREQ = 277.18; // C#4 concert pitch

const SWAR_RATIOS: Record<string, number> = {
  'S': 1.0,
  'r': 256 / 243,
  'R': 9 / 8,
  'g': 32 / 27,
  'G': 5 / 4,
  'm': 4 / 3,
  'M': 45 / 32,
  'P': 3 / 2,
  'd': 128 / 81,
  'D': 5 / 3,
  'n': 16 / 9,
  'N': 15 / 8,
  "S'": 2.0
};

const SWAR_NAMES: Record<string, string> = {
  'S': 'Sa • Shadja',
  'r': 'Komal Re',
  'R': 'Shuddha Re',
  'g': 'Komal Ga',
  'G': 'Shuddha Ga',
  'm': 'Shuddha Ma',
  'M': 'Tivra Ma',
  'P': 'Pa • Pancham',
  'd': 'Komal Dha',
  'D': 'Shuddha Dha',
  'n': 'Komal Ni',
  'N': 'Shuddha Ni',
  "S'": 'Taar Sa'
};

const SWAR_DEVANAGARI: Record<string, string> = {
  'S': 'सा',
  'r': 'रे॒',
  'R': 'रे',
  'g': 'ग॒',
  'G': 'ग',
  'm': 'म',
  'M': 'म॑',
  'P': 'प',
  'd': 'ध॒',
  'D': 'ध',
  'n': 'नि॒',
  'N': 'नि',
  "S'": 'सां'
};

class IndianClassicalAudioEngine {
  ctx: AudioContext | null;
  droneAudioEl: HTMLAudioElement | null;
  droneBlobUrls: Map<string, string>;
  droneFadeTimer: ReturnType<typeof setInterval> | null;
  isTanpuraPlaying: boolean;

  constructor() {
    this.ctx = null;
    this.droneAudioEl = null;
    this.droneBlobUrls = new Map();
    this.droneFadeTimer = null;
    this.isTanpuraPlaying = false;
  }

  ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private buildDualTamburaWavUrl(saFreq: number, secondStringRatio: number): string {
    const key = `${saFreq.toFixed(2)}:${secondStringRatio.toFixed(4)}`;
    const existing = this.droneBlobUrls.get(key);
    if (existing) return existing;

    // Synthesize a mathematically seamless 16-second exact-cycle stereo core
    // (highest harmonic is ~1.25 kHz, so 16 kHz gives >6x headroom), then tile
    // it into a single 4.8-minute WAV so mobile <audio loop> doesn't gap/pop
    // every 16 seconds.
    const sampleRate = 16000;
    const cycleSec = 16;
    const repeatCount = 18; // 18 * 16s = 288s (4.8 min) continuous gapless playback
    const cycleSamples = sampleRate * cycleSec;
    const totalSamples = cycleSamples * repeatCount;
    const cycleLeft = new Float32Array(cycleSamples);
    const cycleRight = new Float32Array(cycleSamples);

    const quantizeHz = (hz: number) => Math.max(1, Math.round(hz * cycleSec)) / cycleSec;
    const twoPi = Math.PI * 2;

    // Two stereo-panned, phase-offset tamburas with gentle beating shimmer:
    // Set 1 (left): Warm grounded Kharaj Sa – Low Pa – Middle Sa
    // Set 2 (right): Offset, subtly detuned Pa – Middle Sa – Upper Pa air
    const voices: Array<{
      freq: number;
      amp: number;
      pan: number; // -1 (left) to +1 (right)
      phase: number;
      lfoCycles: number;
      lfoPhase: number;
      lfoDepth: number;
      harmonics: Array<[number, number]>; // [multiplier, relativeGain]
    }> = [
      // --- Tambura 1 (Left-biased) ---
      {
        freq: quantizeHz(saFreq * 0.5), // Kharaj Sa
        amp: 0.24,
        pan: -0.38,
        phase: 0,
        lfoCycles: 1,
        lfoPhase: 0,
        lfoDepth: 0.16,
        harmonics: [
          [1, 0.8],
          [2, 0.22],
          [3, 0.08]
        ]
      },
      {
        freq: quantizeHz(saFreq * secondStringRatio * 0.5), // Low Pa
        amp: 0.16,
        pan: -0.32,
        phase: 0.7,
        lfoCycles: 2,
        lfoPhase: 1.1,
        lfoDepth: 0.15,
        harmonics: [
          [1, 0.82],
          [2, 0.19],
          [3, 0.06]
        ]
      },
      {
        freq: quantizeHz(saFreq), // Middle Sa
        amp: 0.15,
        pan: -0.4,
        phase: 1.3,
        lfoCycles: 1,
        lfoPhase: 2.4,
        lfoDepth: 0.14,
        harmonics: [
          [1, 0.78],
          [2, 0.2],
          [3, 0.06]
        ]
      },
      // --- Tambura 2 (Right-biased, offset phase & gentle shimmer detune) ---
      {
        freq: quantizeHz(saFreq * secondStringRatio * 0.5) + 1 / cycleSec, // Shimmer Pa
        amp: 0.14,
        pan: 0.36,
        phase: 2.1,
        lfoCycles: 1,
        lfoPhase: Math.PI * 0.65,
        lfoDepth: 0.22,
        harmonics: [
          [1, 0.82],
          [2, 0.18]
        ]
      },
      {
        freq: quantizeHz(saFreq) + 2 / cycleSec, // Shimmer Middle Sa
        amp: 0.16,
        pan: 0.4,
        phase: 3.4,
        lfoCycles: 2,
        lfoPhase: Math.PI * 1.15,
        lfoDepth: 0.2,
        harmonics: [
          [1, 0.78],
          [2, 0.2],
          [3, 0.05]
        ]
      },
      {
        freq: quantizeHz(saFreq * 1.5) - 1 / cycleSec, // Airy upper Pa
        amp: 0.08,
        pan: 0.32,
        phase: 4.5,
        lfoCycles: 1,
        lfoPhase: Math.PI * 1.6,
        lfoDepth: 0.25,
        harmonics: [
          [1, 0.88],
          [2, 0.12]
        ]
      }
    ];

    // Precompute constant-power pan gains and angular speeds
    const prepared = voices.map((v) => {
      const panAngle = ((v.pan + 1) * Math.PI) / 4;
      return {
        ...v,
        omega: twoPi * v.freq,
        lfoOmega: (twoPi * v.lfoCycles) / cycleSec,
        lGain: Math.cos(panAngle),
        rGain: Math.sin(panAngle)
      };
    });

    for (let i = 0; i < cycleSamples; i++) {
      const t = i / sampleRate;
      let l = 0;
      let r = 0;
      for (let v = 0; v < prepared.length; v++) {
        const pv = prepared[v];
        const env = pv.amp * (1 + pv.lfoDepth * Math.sin(pv.lfoOmega * t + pv.lfoPhase));
        let sig = 0;
        for (let h = 0; h < pv.harmonics.length; h++) {
          const [mult, gain] = pv.harmonics[h];
          sig += gain * Math.sin(pv.omega * mult * t + pv.phase);
        }
        const sample = sig * env;
        l += sample * pv.lGain;
        r += sample * pv.rGain;
      }
      // Soft tanh saturation keeps peaks lush and completely clip-free
      cycleLeft[i] = Math.tanh(l * 0.95) * 0.72;
      cycleRight[i] = Math.tanh(r * 0.95) * 0.72;
    }

    // Encode one exact 16-second stereo PCM block first
    const cycleBytes = cycleSamples * 4;
    const dataBytes = totalSamples * 4;
    const wavBuffer = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(wavBuffer);
    const bytes = new Uint8Array(wavBuffer);
    const writeStr = (offset: number, s: string) => {
      for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + dataBytes, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 2, true); // stereo
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 4, true);
    view.setUint16(32, 4, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, dataBytes, true);

    let offset = 44;
    for (let i = 0; i < cycleSamples; i++) {
      const sL = Math.max(-1, Math.min(1, cycleLeft[i]));
      const sR = Math.max(-1, Math.min(1, cycleRight[i]));
      view.setInt16(offset, sL < 0 ? sL * 0x8000 : sL * 0x7fff, true);
      view.setInt16(offset + 2, sR < 0 ? sR * 0x8000 : sR * 0x7fff, true);
      offset += 4;
    }

    // Fast-tile the exact-cycle block across the full 4.8-minute buffer
    for (let r = 1; r < repeatCount; r++) {
      bytes.copyWithin(44 + r * cycleBytes, 44, 44 + cycleBytes);
    }

    // Apply a gentle 80ms cosine fade at the very start and very end so
    // even a browser loop reset at 4:48 lands cleanly on zero with no pop
    const edgeSamples = Math.floor(sampleRate * 0.08);
    for (let i = 0; i < edgeSamples; i++) {
      const gain = 0.5 - 0.5 * Math.cos((Math.PI * i) / edgeSamples);
      const startOff = 44 + i * 4;
      view.setInt16(startOff, Math.round(view.getInt16(startOff, true) * gain), true);
      view.setInt16(startOff + 2, Math.round(view.getInt16(startOff + 2, true) * gain), true);

      const endOff = 44 + (totalSamples - 1 - i) * 4;
      view.setInt16(endOff, Math.round(view.getInt16(endOff, true) * gain), true);
      view.setInt16(endOff + 2, Math.round(view.getInt16(endOff + 2, true) * gain), true);
    }

    const blob = new Blob([wavBuffer], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    this.droneBlobUrls.set(key, url);
    return url;
  }

  private clearFadeTimer(): void {
    if (this.droneFadeTimer) {
      clearInterval(this.droneFadeTimer);
      this.droneFadeTimer = null;
    }
  }

  private fadeAudioVolume(el: HTMLAudioElement, target: number, durationMs: number, onDone?: () => void): void {
    this.clearFadeTimer();
    const steps = 20;
    const stepMs = Math.max(20, Math.round(durationMs / steps));
    const start = el.volume;
    let current = 0;
    this.droneFadeTimer = setInterval(() => {
      current++;
      const ratio = Math.min(1, current / steps);
      try {
        el.volume = Math.max(0, Math.min(1, start + (target - start) * ratio));
      } catch {
        // Ignore read-only volume (e.g., iOS Safari hardware volume)
      }
      if (ratio >= 1) {
        this.clearFadeTimer();
        onDone?.();
      }
    }, stepMs);
  }

  private updateMediaSession(playing: boolean): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      if (playing && typeof MediaMetadata !== 'undefined') {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: 'Dual Tambura Drone (Sa–Pa–Kharaj Sa)',
          artist: 'Swara & Parampara',
          album: 'Continuous Ambient Drone'
        });
      }
      navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
    } catch {
      // Ignore Media Session errors on unsupported platforms
    }
  }

  resumeIfActive(): void {
    if (!this.isTanpuraPlaying) return;
    if (this.droneAudioEl && this.droneAudioEl.paused) {
      this.droneAudioEl.play().catch(() => {});
    }
  }

  toggleTanpura(saFreq = SA_FREQ, secondStringRatio = 1.5): boolean {
    if (this.isTanpuraPlaying) {
      this.stopTanpura();
      return false;
    }

    const url = this.buildDualTamburaWavUrl(saFreq, secondStringRatio);
    if (!this.droneAudioEl) {
      const audioEl = new Audio();
      audioEl.loop = true;
      audioEl.preload = 'auto';
      audioEl.setAttribute('playsinline', '');
      this.droneAudioEl = audioEl;
    }

    const el = this.droneAudioEl;
    if (el.src !== url) {
      el.src = url;
    }

    this.clearFadeTimer();
    try {
      el.volume = 0.02;
    } catch {
      // Ignore read-only volume on iOS Safari
    }

    this.isTanpuraPlaying = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        this.isTanpuraPlaying = false;
        this.updateMediaSession(false);
      });
    }

    this.fadeAudioVolume(el, 0.85, 1300);
    this.updateMediaSession(true);
    return true;
  }

  stopTanpura(): void {
    this.isTanpuraPlaying = false;
    this.updateMediaSession(false);
    const el = this.droneAudioEl;
    if (!el) return;

    this.fadeAudioVolume(el, 0, 1100, () => {
      if (!this.isTanpuraPlaying) {
        el.pause();
      }
    });
  }

  playSwar(
    swarSymbol: string,
    instrumentTimbre = 'sitar',
    duration = 1.4,
    octaveMultiplier = 1
  ): void {
    const ctx = this.ensureContext();
    const ratio = SWAR_RATIOS[swarSymbol] || 1.0;
    const freq = SA_FREQ * ratio * octaveMultiplier;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (instrumentTimbre === 'bansuri' || instrumentTimbre === 'vocal') {
      osc1.type = 'sine';
      osc2.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    } else if (instrumentTimbre === 'santoor') {
      osc1.type = 'triangle';
      osc2.type = 'sine';
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq * 2, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.4, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.1);
    } else {
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(650, now + duration);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    }

    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.25, now);

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  private noiseBuffer: AudioBuffer | null = null;

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (!this.noiseBuffer || this.noiseBuffer.sampleRate !== ctx.sampleRate) {
      const length = Math.floor(ctx.sampleRate * 0.25);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.noiseBuffer;
  }

  private playNoiseBurst(
    ctx: AudioContext,
    now: number,
    filterType: BiquadFilterType,
    freq: number,
    q: number,
    peakGain: number,
    duration: number
  ): void {
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.setValueAtTime(q, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  private playTone(
    ctx: AudioContext,
    now: number,
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    pitchDropTime: number,
    peakGain: number,
    decay: number,
    attack = 0.006
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + pitchDropTime);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + decay);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay + 0.03);
  }

  private playBayan(
    ctx: AudioContext,
    now: number,
    startFreq: number,
    peakFreq: number,
    endFreq: number,
    peakGain: number,
    decay: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + decay * 0.85);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + decay);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay + 0.03);
  }

  playTablaBol(bol: string): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const key = bol.trim().toUpperCase();

    switch (key) {
      case 'DHA':
        // Bright kinar rim ring (Na) + deep resonant bass bloom (Ge)
        this.playTone(ctx, now, 'triangle', SA_FREQ * 1.18, SA_FREQ, 0.032, 0.3, 0.42);
        this.playTone(ctx, now, 'sine', SA_FREQ * 2.02, SA_FREQ * 1.98, 0.04, 0.14, 0.24);
        this.playNoiseBurst(ctx, now, 'highpass', 2400, 1.2, 0.16, 0.038);
        this.playBayan(ctx, now, 68, 118, 82, 0.46, 0.56);
        break;

      case 'DHIN':
        // Singing inner-ring chime (Tin) + rounder, warmer bass bloom (soft Ge)
        this.playTone(ctx, now, 'sine', SA_FREQ * 1.07, SA_FREQ * 1.02, 0.055, 0.32, 0.62, 0.009);
        this.playTone(ctx, now, 'triangle', SA_FREQ * 2.98, SA_FREQ * 2.94, 0.08, 0.06, 0.32, 0.01);
        this.playNoiseBurst(ctx, now, 'bandpass', 1450, 2.5, 0.08, 0.032);
        this.playBayan(ctx, now, 76, 102, 86, 0.34, 0.46);
        break;

      case 'NA':
        // Crisp open dayan edge (kinar) — bright, focused, papery attack, no bass
        this.playTone(ctx, now, 'triangle', SA_FREQ * 1.2, SA_FREQ, 0.028, 0.32, 0.4);
        this.playTone(ctx, now, 'sine', SA_FREQ * 2.02, SA_FREQ * 2.0, 0.035, 0.16, 0.25);
        this.playNoiseBurst(ctx, now, 'highpass', 2600, 1.3, 0.18, 0.036);
        break;

      case 'TIN':
        // Hollow, singing sur chime — softer attack, longer bell decay, clearly sweeter than Na
        this.playTone(ctx, now, 'sine', SA_FREQ * 1.08, SA_FREQ * 1.03, 0.05, 0.3, 0.64, 0.01);
        this.playTone(ctx, now, 'sine', SA_FREQ * 2.06, SA_FREQ * 2.03, 0.08, 0.11, 0.42, 0.012);
        this.playTone(ctx, now, 'triangle', SA_FREQ * 3.01, SA_FREQ * 2.97, 0.09, 0.055, 0.3, 0.012);
        this.playNoiseBurst(ctx, now, 'bandpass', 1350, 2.8, 0.075, 0.03);
        break;

      case 'TA':
        // High, taut, snappy rim accent — crisp and concise
        this.playTone(ctx, now, 'triangle', SA_FREQ * 1.48, SA_FREQ * 1.18, 0.022, 0.3, 0.24);
        this.playTone(ctx, now, 'sine', SA_FREQ * 2.38, SA_FREQ * 2.25, 0.025, 0.11, 0.12);
        this.playNoiseBurst(ctx, now, 'bandpass', 3200, 1.8, 0.2, 0.028);
        break;

      case 'GE':
      case 'GHE':
        // Deep elastic bayan bass slide alone — no dayan ring
        this.playBayan(ctx, now, 62, 132, 80, 0.54, 0.62);
        this.playTone(ctx, now, 'triangle', 120, 88, 0.09, 0.08, 0.16);
        this.playNoiseBurst(ctx, now, 'lowpass', 420, 1.1, 0.09, 0.045);
        break;

      case 'KA':
        // Light, dry muted bayan tap — soft dull parchment thud
        this.playTone(ctx, now, 'sine', 195, 118, 0.045, 0.28, 0.095, 0.004);
        this.playNoiseBurst(ctx, now, 'bandpass', 950, 2.0, 0.14, 0.03);
        break;

      case 'KAT':
        // Sharp, crisp flat-hand slap — noticeably brighter and tighter than Ka
        this.playTone(ctx, now, 'triangle', 430, 235, 0.03, 0.26, 0.11, 0.003);
        this.playNoiseBurst(ctx, now, 'highpass', 2900, 1.6, 0.26, 0.05);
        break;

      case 'DHI':
        // Carnatic mridangam open bass (Thoppi) + warm Valanthalai woody ring
        this.playTone(ctx, now, 'sine', SA_FREQ * 1.12, SA_FREQ * 0.94, 0.05, 0.29, 0.44);
        this.playTone(ctx, now, 'triangle', SA_FREQ * 1.88, SA_FREQ * 1.82, 0.04, 0.1, 0.22);
        this.playNoiseBurst(ctx, now, 'bandpass', 1650, 2.2, 0.12, 0.032);
        this.playBayan(ctx, now, 84, 108, 92, 0.38, 0.38);
        break;

      case 'MI':
        // Carnatic short treble Nam chime — bright, tight, crisp
        this.playTone(ctx, now, 'triangle', SA_FREQ * 1.42, SA_FREQ * 1.28, 0.024, 0.27, 0.22);
        this.playTone(ctx, now, 'sine', SA_FREQ * 2.56, SA_FREQ * 2.5, 0.03, 0.09, 0.13);
        this.playNoiseBurst(ctx, now, 'bandpass', 2500, 2.4, 0.11, 0.024);
        break;

      case 'JHO':
        // Carnatic deep Gumki / Thom barrel resonance
        this.playBayan(ctx, now, 88, 140, 96, 0.5, 0.5);
        this.playTone(ctx, now, 'triangle', 196, 155, 0.08, 0.12, 0.22);
        this.playNoiseBurst(ctx, now, 'lowpass', 620, 1.3, 0.1, 0.038);
        break;

      case 'NU':
        // Carnatic high Chapu-style open shimmer
        this.playTone(ctx, now, 'sine', SA_FREQ * 1.62, SA_FREQ * 1.5, 0.035, 0.26, 0.34);
        this.playTone(ctx, now, 'triangle', SA_FREQ * 3.04, SA_FREQ * 2.98, 0.04, 0.07, 0.18);
        this.playNoiseBurst(ctx, now, 'highpass', 3000, 1.4, 0.12, 0.026);
        break;

      default:
        // Fallback for any custom muted strokes (Te / Ti / Re / Ki)
        this.playTone(ctx, now, 'triangle', SA_FREQ * 1.75, SA_FREQ * 1.42, 0.025, 0.24, 0.13);
        this.playNoiseBurst(ctx, now, 'bandpass', 2200, 1.8, 0.15, 0.03);
        break;
    }
  }
}

const BOL_SOUND_GUIDE: Record<string, string> = {
  Dha: 'Bright rim + deep bass',
  Dhin: 'Singing chime + soft bass',
  Na: 'Crisp edge ring',
  Tin: 'Sweet bell overtone',
  Ta: 'Taut high rim snap',
  Ge: 'Deep bending bass',
  Ka: 'Soft dry palm tap',
  Kat: 'Sharp flat-hand slap',
  Dhi: 'Woody bass + ring',
  Mi: 'Short treble Nam',
  Jho: 'Booming Gumki bass',
  Nu: 'High Chapu chime'
};

const audioEngine = new IndianClassicalAudioEngine();

// ============================================================================
// 2. ORNAMENTAL INDIAN MOTIFS & JHAROKHA ARCH PORTRAIT MEDALLIONS
// ============================================================================

const LotusDivider = ({ className = 'w-48 h-6' }) => (
  <svg viewBox="0 0 240 28" className={className} fill="none">
    <line x1="0" y1="14" x2="92" y2="14" stroke="#D4A349" strokeOpacity="0.35" strokeWidth="1" />
    <line x1="148" y1="14" x2="240" y2="14" stroke="#D4A349" strokeOpacity="0.35" strokeWidth="1" />
    <circle cx="96" cy="14" r="2" fill="#D4A349" fillOpacity="0.7" />
    <circle cx="144" cy="14" r="2" fill="#D4A349" fillOpacity="0.7" />
    {/* Stylized Lotus Petal Emblem */}
    <path
      d="M120 4 C124 10 124 18 120 24 C116 18 116 10 120 4 Z"
      fill="#D4A349"
      fillOpacity="0.85"
    />
    <path
      d="M120 22 C112 18 107 12 109 7 C114 9 118 15 120 22 Z"
      fill="#E07A2B"
      fillOpacity="0.75"
    />
    <path
      d="M120 22 C128 18 133 12 131 7 C126 9 122 15 120 22 Z"
      fill="#E07A2B"
      fillOpacity="0.75"
    />
  </svg>
);

const MandalaCorner = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none">
    <path
      d="M2 2 L48 2 C26 12 12 26 2 48 Z"
      fill="#D4A349"
      fillOpacity="0.12"
    />
    <path
      d="M2 2 C28 4 44 20 46 46"
      stroke="#D4A349"
      strokeOpacity="0.4"
      strokeWidth="1.2"
    />
    <path
      d="M2 2 C18 4 28 14 30 30"
      stroke="#E07A2B"
      strokeOpacity="0.5"
      strokeWidth="1"
    />
    <circle cx="14" cy="14" r="2.5" fill="#D4A349" fillOpacity="0.6" />
  </svg>
);

// Ornate Mughal/Rajasthani Jharokha Arch Portrait Medallion
interface JharokhaPortraitProps {
  type: string;
  customImage: string | null;
  name: string;
  accentColor?: string;
  size?: 'sm' | 'lg';
  showPhoto?: boolean;
}

const JharokhaPortrait = ({
  type,
  customImage,
  name,
  accentColor = '#E07A2B',
  size = 'lg',
  showPhoto = true
}: JharokhaPortraitProps) => {
  const dimensions = size === 'sm' ? 'w-14 h-16' : 'w-28 h-32 sm:w-32 sm:h-36';
  const rawId = useId();
  const uid = `jharokha-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const haloUrl = `url(#${uid}-halo)`;

  const renderInstrumentGlyph = () => {
    switch (type) {
      case 'sitar':
        return (
          <g>
            {/* Radiant Halo */}
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            {/* Sitar Tumba & Neck */}
            <circle cx="46" cy="84" r="18" fill="#B45309" stroke="#FDE68A" strokeWidth="1.8" />
            <path d="M33 78 Q46 70 59 78" stroke="#FDE68A" strokeWidth="1.5" />
            <rect
              x="54"
              y="26"
              width="7"
              height="52"
              rx="3"
              transform="rotate(34 54 26)"
              fill="#78350F"
              stroke="#FDE68A"
              strokeWidth="1.4"
            />
            <line x1="74" y1="36" x2="81" y2="41" stroke="#FDE68A" strokeWidth="1.5" />
            <line x1="68" y1="45" x2="75" y2="50" stroke="#FDE68A" strokeWidth="1.5" />
            <line x1="62" y1="54" x2="69" y2="59" stroke="#FDE68A" strokeWidth="1.5" />
          </g>
        );
      case 'veena':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            {/* Saraswati Veena: Main Kudam, Secondary Gourd, Fretboard & Yali Scroll */}
            <circle cx="42" cy="86" r="17" fill="#92400E" stroke="#FDE68A" strokeWidth="1.8" />
            <circle cx="77" cy="48" r="9.5" fill="#78350F" stroke="#FDE68A" strokeWidth="1.4" />
            <rect
              x="44"
              y="76"
              width="48"
              height="6.5"
              rx="3"
              transform="rotate(-44 44 76)"
              fill="#B45309"
              stroke="#FDE68A"
              strokeWidth="1.4"
            />
            <path d="M77 35 C85 30 92 37 86 43" fill="none" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="42" y1="84" x2="78" y2="48" stroke="#FEF3C7" strokeWidth="1.1" />
          </g>
        );
      case 'mohan-veena':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            {/* Archtop Slide Guitar / Mohan Veena */}
            <path
              d="M44 73 C31 74 30 95 45 99 C60 103 72 90 63 77 C70 67 62 55 52 61 C44 56 38 66 44 73 Z"
              fill="#9A3412"
              stroke="#FDE68A"
              strokeWidth="1.8"
            />
            <rect
              x="60"
              y="30"
              width="6"
              height="38"
              rx="2"
              transform="rotate(34 60 30)"
              fill="#451A03"
              stroke="#FDE68A"
              strokeWidth="1.3"
            />
            <line x1="44" y1="88" x2="78" y2="38" stroke="#FEF3C7" strokeWidth="1.2" />
            <line x1="48" y1="90" x2="81" y2="41" stroke="#FDE68A" strokeWidth="0.9" strokeOpacity="0.8" />
            <rect x="52" y="54" width="14" height="3.5" rx="1.5" transform="rotate(-55 52 54)" fill="#FDE68A" />
          </g>
        );
      case 'mandolin':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            {/* Carnatic Electric Mandolin */}
            <path
              d="M52 66 C39 69 37 87 48 94 C59 101 73 91 67 76 C65 71 62 67 52 66 Z"
              fill="#0F766E"
              stroke="#FDE68A"
              strokeWidth="1.8"
            />
            <rect
              x="59"
              y="32"
              width="5.5"
              height="36"
              rx="2.5"
              transform="rotate(28 59 32)"
              fill="#451A03"
              stroke="#FDE68A"
              strokeWidth="1.3"
            />
            <circle cx="53" cy="80" r="4.5" fill="#1C1917" stroke="#FDE68A" strokeWidth="1.1" />
            <line x1="50" y1="88" x2="73" y2="38" stroke="#FDE68A" strokeWidth="1.1" />
          </g>
        );
      case 'tabla':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            {/* Bayan */}
            <ellipse cx="44" cy="78" rx="18" ry="20" fill="#9A3412" stroke="#FDE68A" strokeWidth="1.8" />
            <ellipse cx="44" cy="64" rx="16" ry="7" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.4" />
            <circle cx="41" cy="64" r="5.5" fill="#1C1917" />
            {/* Dayan */}
            <path d="M66 66 L63 94 Q77 99 91 94 L88 66 Z" fill="#B45309" stroke="#FDE68A" strokeWidth="1.8" />
            <ellipse cx="77" cy="66" rx="11" ry="5" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.4" />
            <circle cx="77" cy="66" r="4" fill="#1C1917" />
          </g>
        );
      case 'mridangam':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            {/* Double-Headed Carnatic Mridangam */}
            <path
              d="M28 66 Q60 52 92 66 L92 86 Q60 100 28 86 Z"
              fill="#92400E"
              stroke="#FDE68A"
              strokeWidth="1.8"
            />
            <ellipse cx="28" cy="76" rx="7" ry="12" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.4" />
            <ellipse cx="92" cy="76" rx="7" ry="12" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.4" />
            <circle cx="92" cy="76" r="4.5" fill="#1C1917" />
            <line x1="35" y1="65" x2="85" y2="87" stroke="#FDE68A" strokeWidth="1.1" strokeOpacity="0.85" />
            <line x1="35" y1="87" x2="85" y2="65" stroke="#FDE68A" strokeWidth="1.1" strokeOpacity="0.85" />
          </g>
        );
      case 'shehnai':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            {/* Flared Double-Reed Shehnai */}
            <path
              d="M34 89 L79 44 L85 50 L42 97 Z"
              fill="#78350F"
              stroke="#FDE68A"
              strokeWidth="1.6"
            />
            <path
              d="M26 86 Q34 96 44 103 L42 97 L34 89 Z"
              fill="#D4A349"
              stroke="#FDE68A"
              strokeWidth="1.5"
            />
            <line x1="82" y1="47" x2="90" y2="39" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
            {[50, 57, 64, 71].map((cx, i) => (
              <circle key={i} cx={cx} cy={127 - cx} r="1.7" fill="#FDE68A" />
            ))}
          </g>
        );
      case 'sarod':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            <path
              d="M30 88 C26 73 41 62 55 71 L84 35 L91 42 L62 78 C69 90 53 103 38 96 Z"
              fill="#78350F"
              stroke="#FDE68A"
              strokeWidth="1.8"
            />
            <circle cx="44" cy="85" r="11" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
            <line x1="44" y1="85" x2="86" y2="39" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        );
      case 'bansuri':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            <rect
              x="24"
              y="86"
              width="86"
              height="8.5"
              rx="4"
              transform="rotate(-36 24 86)"
              fill="#D97706"
              stroke="#FDE68A"
              strokeWidth="1.6"
            />
            {[42, 51, 59, 67, 75, 83].map((cx, i) => (
              <circle key={i} cx={cx} cy={104 - cx * 0.72} r="1.9" fill="#1E1B18" />
            ))}
          </g>
        );
      case 'santoor':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            <polygon points="38,46 82,46 96,88 24,88" fill="#92400E" stroke="#FDE68A" strokeWidth="1.8" />
            <line x1="36" y1="55" x2="84" y2="55" stroke="#FDE68A" strokeWidth="1.2" />
            <line x1="33" y1="64" x2="87" y2="64" stroke="#FDE68A" strokeWidth="1.2" />
            <line x1="30" y1="73" x2="90" y2="73" stroke="#FDE68A" strokeWidth="1.2" />
            <line x1="27" y1="82" x2="93" y2="82" stroke="#FDE68A" strokeWidth="1.2" />
          </g>
        );
      case 'violin':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            <path
              d="M48 70 C37 70 35 88 48 93 C60 98 72 88 64 76 C72 67 65 54 55 59 C46 54 39 65 48 70 Z"
              fill="#9A3412"
              stroke="#FDE68A"
              strokeWidth="1.8"
            />
            <rect x="64" y="34" width="5" height="30" transform="rotate(38 64 34)" fill="#451A03" />
            <line x1="32" y1="42" x2="88" y2="90" stroke="#FDE68A" strokeWidth="1.6" />
          </g>
        );
      case 'composer':
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            {/* Classic Indian Harmonium Body & Keyboard */}
            <rect
              x="25"
              y="56"
              width="70"
              height="42"
              rx="6"
              fill="#78350F"
              stroke="#FDE68A"
              strokeWidth="1.8"
            />
            <rect x="31" y="62" width="58" height="10" rx="2" fill="#451A03" stroke="#D4A349" strokeWidth="1" />
            <circle cx="42" cy="67" r="2.2" fill="#FDE68A" />
            <circle cx="54" cy="67" r="2.2" fill="#FDE68A" />
            <circle cx="66" cy="67" r="2.2" fill="#FDE68A" />
            <circle cx="78" cy="67" r="2.2" fill="#FDE68A" />
            {/* Ivory Keys */}
            <rect x="31" y="76" width="58" height="16" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="1" />
            {[39, 47, 55, 63, 71, 79].map((x) => (
              <line key={x} x1={x} y1="76" x2={x} y2="92" stroke="#92400E" strokeWidth="0.9" />
            ))}
            {[37, 45, 61, 69, 77].map((x) => (
              <rect key={x} x={x} y="76" width="4.2" height="9.5" rx="0.8" fill="#1C1917" />
            ))}
            {/* Floating Swara Accent */}
            <path d="M55 46 L55 32 L68 29 L68 42" fill="none" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="52.5" cy="46.5" r="3" fill="#FDE68A" />
            <circle cx="65.5" cy="42.5" r="3" fill="#FDE68A" />
          </g>
        );
      default:
        // Vocal / Tanpura & Swara Waves
        return (
          <g>
            <circle cx="60" cy="54" r="28" fill={haloUrl} />
            <circle cx="60" cy="84" r="18" fill="#B45309" stroke="#FDE68A" strokeWidth="1.8" />
            <rect x="56.5" y="30" width="7" height="38" rx="3" fill="#78350F" stroke="#FDE68A" strokeWidth="1.5" />
            <path d="M40 56 Q33 46 40 36" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M80 56 Q87 46 80 36" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>
        );
    }
  };

  const shouldShowImage = showPhoto && Boolean(customImage);

  return (
    <div className={`relative ${dimensions} shrink-0 select-none`}>
      <svg
        viewBox="0 0 120 136"
        role="img"
        aria-label={name}
        className="w-full h-full drop-shadow-[0_8px_20px_rgba(212,163,73,0.22)]"
      >
        <defs>
          {/* Mughal Cusped Jharokha Arch Clip Path */}
          <clipPath id={`${uid}-arch`}>
            <path d="M12 128 L12 56 C12 38 26 28 38 22 C46 18 54 12 60 6 C66 12 74 18 82 22 C94 28 108 38 108 56 L108 128 Z" />
          </clipPath>
          <radialGradient id={`${uid}-halo`} cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.55" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A1C14" />
            <stop offset="55%" stopColor="#1A110C" />
            <stop offset="100%" stopColor="#3B2314" />
          </linearGradient>
        </defs>

        {/* Outer Gold Filigree Arch Frame */}
        <path
          d="M8 132 L8 55 C8 35 23 24 36 18 C45 14 53 8 60 2 C67 8 75 14 84 18 C97 24 112 35 112 55 L112 132 Z"
          fill="#160F0B"
          stroke="#D4A349"
          strokeWidth="2.5"
        />

        {/* Interior Arch Canvas */}
        <g clipPath={`url(#${uid}-arch)`}>
          <rect x="0" y="0" width="120" height="136" fill={`url(#${uid}-bg)`} />
          {/* Subtle Mandala Rings inside Arch */}
          <circle cx="60" cy="54" r="42" stroke="#D4A349" strokeOpacity="0.16" strokeWidth="1" fill="none" />
          <circle cx="60" cy="54" r="32" stroke="#D4A349" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 3" fill="none" />

          {(() => {
            const safeHref = shouldShowImage && customImage ? sanitizeImageUrl(customImage) : null;
            return safeHref ? (
              <image
                href={safeHref}
                x="10"
                y="6"
                width="100"
                height="124"
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              renderInstrumentGlyph()
            );
          })()}
        </g>

        {/* Inner Gold Leaf Trim */}
        <path
          d="M12 128 L12 56 C12 38 26 28 38 22 C46 18 54 12 60 6 C66 12 74 18 82 22 C94 28 108 38 108 56 L108 128 Z"
          fill="none"
          stroke="#FDE68A"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        {/* Apex Kalash Finial */}
        <circle cx="60" cy="4" r="2.5" fill="#FDE68A" />
      </svg>
    </div>
  );
};

// ============================================================================
// 4. CIRCULAR TAAL AVARTAN WHEEL VISUALIZER
// ============================================================================

interface KriyaStep {
  beat: number;
  marker: string;
  gesture: 'clap' | 'wave' | 'finger' | 'count';
  emoji: string;
  label: string;
  detail: string;
  isSam: boolean;
  isKhali: boolean;
  isTali: boolean;
}

const FINGER_SEQUENCE = ['Pinky', 'Ring', 'Middle', 'Index', 'Thumb'];

const getTaalKriyaSteps = (taal: SignatureTaal): KriyaStep[] => {
  const total = taal.bols.length;
  const isRupakaTaalam = taal.name.toLowerCase().includes('rupaka taalam');
  const isCarnaticAnga =
    isRupakaTaalam ||
    taal.markers.some((m) => m.includes('Laghu') || m.includes('Drutam'));

  if (isRupakaTaalam && total === 6) {
    // Drutam (2: Clap, Wave) + Laghu (4: Clap, Pinky, Ring, Middle)
    const seq: Array<[KriyaStep['gesture'], string, string, string]> = [
      ['clap', '👏', 'Clap', 'Drutam beat 1 (Sam)'],
      ['wave', '👋', 'Wave', 'Drutam beat 2 (palm up)'],
      ['clap', '👏', 'Clap', 'Laghu beat 1'],
      ['finger', '☝️', 'Pinky', 'Laghu finger count 2'],
      ['finger', '☝️', 'Ring', 'Laghu finger count 3'],
      ['finger', '☝️', 'Middle', 'Laghu finger count 4']
    ];
    return seq.map(([gesture, emoji, label, detail], i) => ({
      beat: i + 1,
      marker: taal.markers[i] || `${i + 1}`,
      gesture,
      emoji,
      label,
      detail,
      isSam: i === 0,
      isKhali: gesture === 'wave',
      isTali: gesture === 'clap' && i !== 0
    }));
  }

  let fingerIdx = 0;
  let inLaghu = false;
  let drutamStep = 0;

  return taal.bols.map((_, i) => {
    const marker = taal.markers[i] || `${i + 1}`;
    const isSam = marker.includes('Sam');
    const isKhali = marker.includes('Khali');
    const isTali = marker.includes('Tali');

    if (isCarnaticAnga) {
      if (marker.includes('Laghu')) {
        inLaghu = true;
        drutamStep = 0;
        fingerIdx = 0;
        return {
          beat: i + 1,
          marker,
          gesture: 'clap',
          emoji: '👏',
          label: 'Clap',
          detail: i === 0 ? 'Laghu beat 1 (Sam — clap)' : 'Laghu beat 1 (clap)',
          isSam: i === 0,
          isKhali: false,
          isTali: i !== 0
        };
      }
      if (marker.includes('Drutam')) {
        inLaghu = false;
        drutamStep = 1;
        return {
          beat: i + 1,
          marker,
          gesture: 'clap',
          emoji: '👏',
          label: 'Clap',
          detail: 'Drutam beat 1 (clap)',
          isSam: false,
          isKhali: false,
          isTali: true
        };
      }
      if (drutamStep === 1) {
        drutamStep = 0;
        return {
          beat: i + 1,
          marker,
          gesture: 'wave',
          emoji: '👋',
          label: 'Wave',
          detail: 'Drutam beat 2 (flip palm up)',
          isSam: false,
          isKhali: true,
          isTali: false
        };
      }
      if (inLaghu) {
        const finger = FINGER_SEQUENCE[fingerIdx % FINGER_SEQUENCE.length];
        fingerIdx++;
        return {
          beat: i + 1,
          marker,
          gesture: 'finger',
          emoji: '☝️',
          label: finger,
          detail: `Touch ${finger.toLowerCase()} finger (Laghu count ${fingerIdx + 1})`,
          isSam: false,
          isKhali: false,
          isTali: false
        };
      }
    }

    // Rupak Taal famously starts on a Wave (Sam / Khali)
    if (isSam && isKhali) {
      return {
        beat: i + 1,
        marker,
        gesture: 'wave',
        emoji: '👋',
        label: 'Wave',
        detail: 'Sam & Khali (beat 1 — wave palm up)',
        isSam: true,
        isKhali: true,
        isTali: false
      };
    }
    if (isSam) {
      return {
        beat: i + 1,
        marker,
        gesture: 'clap',
        emoji: '👏',
        label: 'Clap',
        detail: 'Sam (beat 1 — main clap)',
        isSam: true,
        isKhali: false,
        isTali: false
      };
    }
    if (isKhali) {
      return {
        beat: i + 1,
        marker,
        gesture: 'wave',
        emoji: '👋',
        label: 'Wave',
        detail: 'Khali (empty beat — wave palm up)',
        isSam: false,
        isKhali: true,
        isTali: false
      };
    }
    if (isTali) {
      return {
        beat: i + 1,
        marker,
        gesture: 'clap',
        emoji: '👏',
        label: 'Clap',
        detail: `${marker} (clapped accent)`,
        isSam: false,
        isKhali: false,
        isTali: true
      };
    }

    return {
      beat: i + 1,
      marker,
      gesture: 'count',
      emoji: '·',
      label: `Count ${i + 1}`,
      detail: `Count beat ${i + 1} silently on fingers`,
      isSam: false,
      isKhali: false,
      isTali: false
    };
  });
};

type KriyaPose = 'rest' | 'sam' | 'clap' | 'wave' | 'pinky' | 'ring' | 'middle' | 'index';

const KRIYA_FINGER_POSES: ReadonlyArray<Extract<KriyaPose, 'pinky' | 'ring' | 'middle' | 'index'>> =
  ['pinky', 'ring', 'middle', 'index'];

const getKriyaPoseForStep = (steps: KriyaStep[], index: number): KriyaPose => {
  if (index < 0 || !steps[index]) return 'rest';
  const step = steps[index];
  if ((step.isSam && step.isKhali) || step.gesture === 'wave') return 'wave';
  if (step.isSam) return 'sam';
  if (step.gesture === 'clap' || step.isTali) return 'clap';
  if (step.gesture === 'finger') {
    const normalized = step.label.toLowerCase();
    if (
      normalized === 'pinky' ||
      normalized === 'ring' ||
      normalized === 'middle' ||
      normalized === 'index'
    ) {
      return normalized;
    }
    return 'pinky';
  }
  // Silent count: cycle pinky -> ring -> middle -> index from last accent
  let offset = 0;
  for (let i = index - 1; i >= 0; i--) {
    if (steps[i].gesture === 'count') {
      offset++;
    } else {
      break;
    }
  }
  return KRIYA_FINGER_POSES[offset % KRIYA_FINGER_POSES.length];
};

interface KriyaHandAnimationProps {
  pose: KriyaPose;
  activeStep: KriyaStep | null;
  totalBeats: number;
  activeBol: string | null;
  beatKey: number;
}

const KriyaHandAnimation = ({
  pose,
  activeStep,
  totalBeats,
  activeBol,
  beatKey
}: KriyaHandAnimationProps) => {
  const isClapOrSam = pose === 'sam' || pose === 'clap';
  const isWave = pose === 'wave';

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 p-2.5 rounded-xl bg-[#0D1B2A]/75 border border-[#38BDF8]/35">
      <div className={`relative w-full max-w-[270px] shrink-0 kriya-pose-${pose}`}>
        <svg
          viewBox="0 0 300 185"
          role="img"
          aria-label={
            activeStep
              ? `Kriya hand animation for beat ${activeStep.beat}: ${activeStep.detail}`
              : 'Two-hand Kriya counting diagram: left palm-up base and right palm-facing counting hand'
          }
          className="w-full h-auto block select-none overflow-visible"
        >
          {/* Soft grounded shadow */}
          <ellipse cx="150" cy="166" rx="108" ry="10" fill="#000000" opacity="0.28" />

          {/* Clap ripple (centered where both hands meet) */}
          {isClapOrSam && (
            <circle
              key={`kriya-r1-${beatKey}`}
              cx="148"
              cy="96"
              r="24"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="3.5"
              className="kriya-ripple-active"
              aria-hidden="true"
            />
          )}
          {pose === 'sam' && (
            <circle
              key={`kriya-r2-${beatKey}`}
              cx="148"
              cy="96"
              r="14"
              fill="none"
              stroke="#fb7185"
              strokeWidth="2.5"
              className="kriya-ripple-active"
              aria-hidden="true"
            />
          )}

          {/* Wave arc above right hand */}
          {isWave && (
            <path
              key={`kriya-wave-${beatKey}`}
              d="M 150 38 Q 198 6 244 42"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="kriya-wave-arc-active"
              aria-hidden="true"
            />
          )}

          {/* LEFT HAND (palm facing viewer: Thumb -> Index -> Middle -> Ring -> Pinky) */}
          <g className="kriya-hand-left">
            <rect
              x="64"
              y="138"
              width="48"
              height="22"
              rx="9"
              fill="#162b40"
              stroke="#bae6fd"
              strokeWidth="1.9"
              strokeOpacity="0.65"
            />
            <rect
              x="61"
              y="48"
              width="13.5"
              height="49"
              rx="6.7"
              fill="#162b40"
              stroke="#bae6fd"
              strokeWidth="1.9"
              strokeOpacity="0.7"
            />
            <rect
              x="77"
              y="38"
              width="14.5"
              height="58"
              rx="7.2"
              fill="#162b40"
              stroke="#bae6fd"
              strokeWidth="1.9"
              strokeOpacity="0.7"
            />
            <rect
              x="94"
              y="46"
              width="13.5"
              height="51"
              rx="6.7"
              fill="#162b40"
              stroke="#bae6fd"
              strokeWidth="1.9"
              strokeOpacity="0.7"
            />
            <rect
              x="110"
              y="58"
              width="12.5"
              height="42"
              rx="6.2"
              fill="#162b40"
              stroke="#bae6fd"
              strokeWidth="1.9"
              strokeOpacity="0.7"
            />
            <line
              x1="60"
              y1="124"
              x2="36"
              y2="96"
              stroke="#bae6fd"
              strokeOpacity="0.7"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <line
              x1="60"
              y1="124"
              x2="36"
              y2="96"
              stroke="#162b40"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M 59 100 C 58 88 68 84 80 86 L 110 86 C 122 86 125 96 123 114 C 121 132 116 146 98 148 L 78 148 C 62 146 58 130 59 100 Z"
              fill="#162b40"
              stroke="#bae6fd"
              strokeWidth="1.9"
              strokeOpacity="0.75"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="124" r="7.5" fill="#162b40" />
            <path
              d="M 70 112 Q 94 105 113 113"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1.2"
              opacity="0.45"
              strokeLinecap="round"
            />
          </g>

          {/* RIGHT HAND (palm facing viewer: Pinky -> Ring -> Middle -> Index -> Thumb) */}
          <g className="kriya-hand-right">
            <rect
              x="160"
              y="138"
              width="48"
              height="22"
              rx="9"
              fill="#162b40"
              stroke="#e0f2fe"
              strokeWidth="2"
              strokeOpacity="0.75"
            />
            <rect
              className="kriya-finger-straight kriya-straight-pinky"
              x="148"
              y="56"
              width="12.5"
              height="44"
              rx="6.2"
              fill="#162b40"
              stroke="#e0f2fe"
              strokeWidth="2"
              strokeOpacity="0.8"
            />
            <rect
              className="kriya-finger-straight kriya-straight-ring"
              x="163"
              y="45"
              width="13.5"
              height="53"
              rx="6.7"
              fill="#162b40"
              stroke="#e0f2fe"
              strokeWidth="2"
              strokeOpacity="0.8"
            />
            <rect
              className="kriya-finger-straight kriya-straight-middle"
              x="179"
              y="38"
              width="14.5"
              height="58"
              rx="7.2"
              fill="#162b40"
              stroke="#e0f2fe"
              strokeWidth="2"
              strokeOpacity="0.8"
            />
            <rect
              className="kriya-finger-straight kriya-straight-index"
              x="196"
              y="47"
              width="13.5"
              height="50"
              rx="6.7"
              fill="#162b40"
              stroke="#e0f2fe"
              strokeWidth="2"
              strokeOpacity="0.8"
            />
            <path
              d="M 148 100 C 147 88 157 84 170 86 L 200 86 C 211 86 215 96 213 114 C 211 132 204 146 188 148 L 168 148 C 152 146 147 130 148 100 Z"
              fill="#162b40"
              stroke="#e0f2fe"
              strokeWidth="2"
              strokeOpacity="0.82"
              strokeLinejoin="round"
            />
            {/* Palm crease (visible when right palm faces viewer) */}
            <path
              className="kriya-right-palm-detail"
              d="M 159 114 Q 183 106 203 114"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1.2"
              opacity="0.5"
              strokeLinecap="round"
            />
            {/* Dorsal back-of-hand detail (shown when flipped palm-down on Clap/Sam) */}
            <g className="kriya-right-dorsal">
              <rect
                x="150.5"
                y="59"
                width="7.5"
                height="6"
                rx="3"
                fill="#0d1b2a"
                stroke="#bae6fd"
                strokeWidth="1"
                opacity="0.7"
              />
              <rect
                x="166"
                y="48"
                width="7.5"
                height="6.5"
                rx="3"
                fill="#0d1b2a"
                stroke="#bae6fd"
                strokeWidth="1"
                opacity="0.7"
              />
              <rect
                x="182.5"
                y="41"
                width="7.5"
                height="6.5"
                rx="3"
                fill="#0d1b2a"
                stroke="#bae6fd"
                strokeWidth="1"
                opacity="0.7"
              />
              <rect
                x="199"
                y="50"
                width="7.5"
                height="6"
                rx="3"
                fill="#0d1b2a"
                stroke="#bae6fd"
                strokeWidth="1"
                opacity="0.7"
              />
              <line
                x1="158"
                y1="98"
                x2="163"
                y2="124"
                stroke="#bae6fd"
                strokeWidth="1.1"
                opacity="0.4"
                strokeLinecap="round"
              />
              <line
                x1="173"
                y1="96"
                x2="176"
                y2="124"
                stroke="#bae6fd"
                strokeWidth="1.1"
                opacity="0.4"
                strokeLinecap="round"
              />
              <line
                x1="189"
                y1="96"
                x2="189"
                y2="124"
                stroke="#bae6fd"
                strokeWidth="1.1"
                opacity="0.4"
                strokeLinecap="round"
              />
              <line
                x1="201"
                y1="99"
                x2="199"
                y2="122"
                stroke="#bae6fd"
                strokeWidth="1.1"
                opacity="0.35"
                strokeLinecap="round"
              />
            </g>

            {/* Forward-folded finger silhouettes (drawn ON TOP of palm) */}
            <g className="kriya-finger-folded kriya-folded-pinky">
              <rect
                x="148"
                y="84"
                width="13"
                height="22"
                rx="6.5"
                fill="#38bdf8"
                stroke="#e0f2fe"
                strokeWidth="1.8"
              />
              <line x1="150.5" y1="90" x2="158.5" y2="90" stroke="#0c4a6e" strokeWidth="1.4" opacity="0.75" />
            </g>
            <g className="kriya-finger-folded kriya-folded-ring">
              <rect
                x="163"
                y="81"
                width="14"
                height="24"
                rx="7"
                fill="#38bdf8"
                stroke="#e0f2fe"
                strokeWidth="1.8"
              />
              <line x1="165.5" y1="88" x2="174.5" y2="88" stroke="#0c4a6e" strokeWidth="1.4" opacity="0.75" />
            </g>
            <g className="kriya-finger-folded kriya-folded-middle">
              <rect
                x="179"
                y="79"
                width="14.5"
                height="25"
                rx="7.2"
                fill="#38bdf8"
                stroke="#e0f2fe"
                strokeWidth="1.8"
              />
              <line x1="181.5" y1="86" x2="191" y2="86" stroke="#0c4a6e" strokeWidth="1.4" opacity="0.75" />
            </g>
            <g className="kriya-finger-folded kriya-folded-index">
              <rect
                x="195.5"
                y="82"
                width="14"
                height="23"
                rx="7"
                fill="#38bdf8"
                stroke="#e0f2fe"
                strokeWidth="1.8"
              />
              <line x1="198" y1="89" x2="207" y2="89" stroke="#0c4a6e" strokeWidth="1.4" opacity="0.75" />
            </g>

            {/* Anchored right thumb pivoting smoothly from CMC joint (206, 126) */}
            <g className="kriya-thumb-bone">
              <line
                className="kriya-thumb-outline"
                x1="206"
                y1="126"
                x2="230"
                y2="93"
                stroke="#e0f2fe"
                strokeOpacity="0.82"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <line
                x1="206"
                y1="126"
                x2="230"
                y2="93"
                stroke="#162b40"
                strokeWidth="11"
                strokeLinecap="round"
              />
            </g>
            <circle cx="206" cy="126" r="8" fill="#162b40" />
          </g>

          <text x="150" y="180" textAnchor="middle" fontSize="10" fill="#bae6fd" opacity="0.82">
            Left base · Right hand: Pinky · Ring · Middle · Index · Thumb
          </text>
        </svg>
      </div>

      {/* Live gesture cue */}
      <div className="flex-1 w-full min-w-0 space-y-1 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
          <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold border border-[#38BDF8]/50 bg-[#132638] text-[#BAE6FD]">
            {activeStep ? `Beat ${activeStep.beat} of ${totalBeats}` : 'Ready'}
          </span>
          {activeBol && (
            <span className="font-mono text-[11px] font-bold text-[#FEF08A]">{activeBol}</span>
          )}
        </div>
        <p className="text-sm font-bold text-white leading-tight">
          {activeStep
            ? activeStep.gesture === 'count'
              ? `Count (${pose.charAt(0).toUpperCase()}${pose.slice(1)})`
              : activeStep.isSam
                ? `${activeStep.label} (Sam)`
                : activeStep.label
            : 'Tap any beat or press Play'}
        </p>
        <p className="text-[11px] text-[#BAE6FD]/90 leading-snug">
          {activeStep
            ? activeStep.detail
            : 'Right hand flips over to clap the left palm on Sam/Tali, waves out on Khali, and folds fingers forward to meet the thumb on silent counts.'}
        </p>
      </div>
    </div>
  );
};

interface TaalAvartanWheelProps {
  taal: SignatureTaal;
  kriyaSteps: KriyaStep[];
  currentBeatIndex: number;
  onSelectBeat: (idx: number, bol: string) => void;
}

const TaalAvartanWheel = ({
  taal,
  kriyaSteps,
  currentBeatIndex,
  onSelectBeat
}: TaalAvartanWheelProps) => {
  const totalBeats = taal.bols.length;
  const radius = 112;
  const center = 145;
  const activeKriya = currentBeatIndex >= 0 ? kriyaSteps[currentBeatIndex] : null;

  return (
    <div className="relative flex items-center justify-center w-full max-w-[296px] sm:max-w-[320px] mx-auto">
      <svg
        viewBox="0 0 290 290"
        role="group"
        aria-label={`${taal.name} circular rhythm wheel with ${totalBeats} beats`}
        className="w-full h-auto aspect-square select-none"
      >
        {/* Outer Decorative Mandala Ring */}
        <circle
          cx={center}
          cy={center}
          r={radius + 22}
          fill="none"
          stroke="#A5B4FC"
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#818CF8"
          strokeOpacity="0.6"
          strokeWidth="1.75"
        />
        <circle
          cx={center}
          cy={center}
          r={54}
          fill="#1E1B3A"
          stroke="#FBBF24"
          strokeOpacity="0.75"
          strokeWidth="1.75"
        />

        {/* Center Taal Title & Active Kriya Cue */}
        <text
          x={center}
          y={center - 10}
          textAnchor="middle"
          fill="#FDE68A"
          fontSize="12"
          fontWeight="700"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {taal.name.split('(')[0].trim()}
        </text>
        {activeKriya ? (
          <>
            <text
              x={center}
              y={center + 9}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="700"
            >
              {activeKriya.emoji === '·' ? activeKriya.label : `${activeKriya.emoji} ${activeKriya.label}`}
            </text>
            <text
              x={center}
              y={center + 24}
              textAnchor="middle"
              fill="#5EEAD4"
              fontSize="9"
              fontWeight="700"
            >
              Beat {activeKriya.beat} of {totalBeats}
            </text>
          </>
        ) : (
          <>
            <text
              x={center}
              y={center + 9}
              textAnchor="middle"
              fill="#E0E7FF"
              fontSize="10"
            >
              {totalBeats} Matras
            </text>
            <text
              x={center}
              y={center + 23}
              textAnchor="middle"
              fill="#5EEAD4"
              fontSize="9"
              fontWeight="700"
            >
              {taal.divisions}
            </text>
          </>
        )}

        {/* Individual Matra (Beat) Nodes arranged Clockwise starting at 12 o'clock */}
        {taal.bols.map((bol, idx) => {
          const angle = (idx / totalBeats) * 2 * Math.PI - Math.PI / 2;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);
          const marker = taal.markers[idx] || `${idx + 1}`;
          const kriya = kriyaSteps[idx];
          const isSam = marker.includes('Sam');
          const isKhali = marker.includes('Khali');
          const isTali = marker.includes('Tali');
          const isActive = currentBeatIndex === idx;
          const bolDesc = BOL_SOUND_GUIDE[bol] ? `, ${BOL_SOUND_GUIDE[bol]}` : '';
          const kriyaDesc = kriya ? `, Kriya: ${kriya.detail}` : '';

          let fill = '#272343';
          let stroke = '#A5B4FC';
          let textFill = '#F8FAFC';

          if (isActive) {
            fill = '#F97316';
            stroke = '#FEF08A';
            textFill = '#120C0A';
          } else if (isSam) {
            fill = '#BE123C';
            stroke = '#FDE047';
            textFill = '#FFFBEB';
          } else if (isKhali) {
            fill = '#0F4C4A';
            stroke = '#2DD4BF';
            textFill = '#CCFBF1';
          } else if (isTali) {
            fill = '#4C2E0F';
            stroke = '#FBBF24';
            textFill = '#FEF3C7';
          }

          return (
            <g
              key={idx}
              role="button"
              tabIndex={0}
              aria-label={`Beat ${idx + 1} of ${totalBeats}: ${bol} (${marker}${bolDesc}${kriyaDesc})`}
              aria-pressed={isActive}
              onClick={() => onSelectBeat(idx, bol)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectBeat(idx, bol);
                }
              }}
              className="cursor-pointer transition-transform rounded-full"
            >
              {/* Larger invisible hit area for mobile touch accuracy */}
              <circle cx={x} cy={y} r="22" fill="transparent" />

              {/* Spoke from center to Sam */}
              {isSam && (
                <line
                  x1={center}
                  y1={center - 54}
                  x2={x}
                  y2={y + 18}
                  stroke="#B8332A"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
              )}

              {isActive && (
                <circle
                  cx={x}
                  cy={y}
                  r="23"
                  fill="#E07A2B"
                  fillOpacity="0.32"
                />
              )}

              <circle
                cx={x}
                cy={y}
                r={isActive ? '19' : '16.5'}
                fill={fill}
                stroke={stroke}
                strokeWidth={isSam || isActive ? '2' : '1.3'}
              />

              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                fill={textFill}
                fontSize="9.5"
                fontWeight="700"
              >
                {bol}
              </text>

              {/* Sam / Tali / Khali Indicator Badge outside circle */}
              {(isSam || isKhali || isTali) && (
                <text
                  x={center + (radius + 26) * Math.cos(angle)}
                  y={center + (radius + 26) * Math.sin(angle) + 3}
                  textAnchor="middle"
                  fill={isSam ? '#FCA5A5' : isKhali ? '#5EEAD4' : '#FDE68A'}
                  fontSize="8.5"
                  fontWeight="700"
                  aria-hidden="true"
                >
                  {isSam ? 'X' : isKhali ? '0' : marker.replace('Tali ', '')}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ============================================================================
// 5. MAIN APPLICATION COMPONENT
// ============================================================================

const getTraditionChipStyle = (tradition: string): string => {
  switch (tradition) {
    case 'Carnatic':
      return 'bg-[#0F4C4A] text-teal-100 border border-teal-400/75';
    case 'Folk & Devotional':
      return 'bg-emerald-900/85 text-emerald-100 border border-emerald-400/75';
    case 'Film & Stage':
      return 'bg-rose-900/85 text-rose-100 border border-rose-400/75';
    default:
      return 'bg-amber-900/80 text-amber-100 border border-amber-400/75';
  }
};

const getTraditionHeroStyle = (tradition: string): string => {
  switch (tradition) {
    case 'Carnatic':
      return 'bg-[#0F766E] text-white border border-teal-300/70';
    case 'Folk & Devotional':
      return 'bg-emerald-700 text-white border border-emerald-300/70';
    case 'Film & Stage':
      return 'bg-rose-700 text-white border border-rose-300/70';
    default:
      return 'bg-[#C2410C] text-white border border-amber-300/70';
  }
};

const formatTraditionLabel = (tradition: string): string =>
  tradition === 'Hindustani' || tradition === 'Carnatic'
    ? `${tradition} Classical`
    : tradition;

const STORAGE_KEYS = {
  notes: 'swara_parampara_notes_v1',
  studied: 'swara_parampara_studied_v1',
  customMusicians: 'swara_parampara_custom_musicians_v1'
} as const;

const MAX_BACKUP_BYTES = 5 * 1024 * 1024;
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const isSafeObjectKey = (key: string): boolean => !FORBIDDEN_KEYS.has(key);

const sanitizeImageUrl = (raw: string): string | null => {
  const value = raw.trim();
  if (!value) return null;
  if (value.startsWith('/portraits/') || value.startsWith('./portraits/')) {
    if (value.includes('..')) return null;
    return value.startsWith('/portraits/') ? `.${value}` : value;
  }
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(value)) {
    return value;
  }
  return null;
};

const isStringArray = (val: unknown): val is string[] =>
  Array.isArray(val) && val.every((item) => typeof item === 'string');

const isValidMusicianRecord = (val: unknown): val is Musician => {
  if (!val || typeof val !== 'object') return false;
  const m = val as Record<string, unknown>;
  if (
    typeof m.id !== 'string' ||
    !m.id.trim() ||
    !isSafeObjectKey(m.id) ||
    typeof m.name !== 'string' ||
    !m.name.trim() ||
    typeof m.instrument !== 'string' ||
    typeof m.tradition !== 'string' ||
    !m.signatureRaga ||
    typeof m.signatureRaga !== 'object' ||
    !m.signatureTaal ||
    typeof m.signatureTaal !== 'object' ||
    !m.lineage ||
    typeof m.lineage !== 'object'
  ) {
    return false;
  }
  const raga = m.signatureRaga as Record<string, unknown>;
  const taal = m.signatureTaal as Record<string, unknown>;
  const lineage = m.lineage as Record<string, unknown>;
  return (
    isStringArray(raga.aroha) &&
    isStringArray(raga.avaroha) &&
    isStringArray(raga.pakad) &&
    isStringArray(taal.bols) &&
    isStringArray(taal.markers) &&
    isStringArray(lineage.disciples) &&
    isStringArray(lineage.gurubhais) &&
    Array.isArray(m.biography) &&
    Array.isArray(m.styleHallmarks) &&
    Array.isArray(m.listeningGuides)
  );
};

const loadStoredJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const saveStoredJson = (key: string, value: unknown): void => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
};

type RagaPhase = 'aroha' | 'avaroha' | 'pakad';
type RagaPlaybackMode = null | 'full' | 'aroha' | 'avaroha' | 'pakad';

interface ActiveSwarStep {
  phase: RagaPhase;
  index: number;
  swar: string;
}

const MANDRA_CANDIDATES = new Set(['P', 'd', 'D', 'n', 'N']);
const MANDRA_START_CANDIDATES = new Set(['d', 'D', 'n', 'N']);

const getPhraseOctaveMultipliers = (sequence: string[], phase: RagaPhase): number[] => {
  if (phase === 'aroha') {
    return sequence.map((swar, idx) =>
      idx === 0 && MANDRA_CANDIDATES.has(swar) ? 0.5 : 1
    );
  }
  if (phase === 'avaroha') {
    return sequence.map(() => 1);
  }

  // Pakad: detect natural dips into Mandra Saptak below middle Sa (e.g. N R G..., S d n S, S N D P)
  const octaves: number[] = [];
  let inMandra =
    sequence.length >= 2 &&
    MANDRA_START_CANDIDATES.has(sequence[0]) &&
    (sequence[1] === 'S' || sequence[1] === 'R' || sequence[2] === 'S');

  for (let i = 0; i < sequence.length; i++) {
    const swar = sequence[i];
    const prev = i > 0 ? sequence[i - 1] : null;
    if (i > 0 && prev === 'S' && MANDRA_START_CANDIDATES.has(swar)) {
      inMandra = true;
    } else if (inMandra && !MANDRA_CANDIDATES.has(swar)) {
      inMandra = false;
    }
    octaves.push(inMandra ? 0.5 : 1);
  }
  return octaves;
};

const analyzeRagaPaths = (aroha: string[], avaroha: string[]) => {
  const arohaSet = new Set(aroha);
  const avarohaSet = new Set(avaroha);
  const arohaOnly = [...new Set(aroha.filter((s) => !avarohaSet.has(s)))];
  const avarohaOnly = [...new Set(avaroha.filter((s) => !arohaSet.has(s)))];

  const arohaOctaves = getPhraseOctaveMultipliers(aroha, 'aroha');
  const arohaPitches = aroha.map((s, i) => (SWAR_RATIOS[s] || 1) * arohaOctaves[i]);
  const avarohaPitches = avaroha.map((s) => SWAR_RATIOS[s] || 1);

  const hasArohaVakra = arohaPitches.some((p, i) => i > 0 && p <= arohaPitches[i - 1]);
  const hasAvarohaVakra = avarohaPitches.some((p, i) => i > 0 && p >= avarohaPitches[i - 1]);
  const isVakra = hasArohaVakra || hasAvarohaVakra;
  const isAsymmetric = arohaOnly.length > 0 || avarohaOnly.length > 0 || isVakra;

  return {
    arohaOnly,
    avarohaOnly,
    arohaOnlySet: new Set(arohaOnly),
    avarohaOnlySet: new Set(avarohaOnly),
    isVakra,
    isAsymmetric
  };
};

const getSwarGridClass = (count: number): string => {
  if (count <= 5) return 'grid-cols-3 sm:grid-cols-5';
  if (count === 6) return 'grid-cols-3 sm:grid-cols-6';
  if (count === 7) return 'grid-cols-4 sm:grid-cols-7';
  if (count === 8) return 'grid-cols-4 sm:grid-cols-8';
  if (count === 9) return 'grid-cols-5 sm:grid-cols-9';
  return 'grid-cols-5 sm:grid-cols-10';
};

export default function App() {
  const [activeMode, setActiveMode] = useState('learn');
  const [customMusicians, setCustomMusicians] = useState<Musician[]>(() =>
    loadStoredJson<Musician[]>(STORAGE_KEYS.customMusicians, [])
  );
  const musicians = useMemo(
    () => [...customMusicians, ...INITIAL_MUSICIANS],
    [customMusicians]
  );
  const [selectedArtistId, setSelectedArtistId] = useState(INITIAL_MUSICIANS[0].id);

  // Filters
  const [traditionFilter, setTraditionFilter] = useState('All');
  const [familyFilter, setFamilyFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Dossier Sub-tabs: 'overview' | 'lineage' | 'studio'
  const [detailTab, setDetailTab] = useState('overview');
  const [isMobileDossierOpen, setIsMobileDossierOpen] = useState(false);
  const [showMuseumPhotos, setShowMuseumPhotos] = useState(true);

  // Connectivity & Backup UI Feedback
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [backupFeedback, setBackupFeedback] = useState<string | null>(null);
  const [copiedQuery, setCopiedQuery] = useState<string | null>(null);

  // Audio Studio States
  const [tanpuraActive, setTanpuraActive] = useState(false);
  const [activeSwarStep, setActiveSwarStep] = useState<ActiveSwarStep | null>(null);
  const [ragaPlaybackMode, setRagaPlaybackMode] = useState<RagaPlaybackMode>(null);
  const [taalPlaying, setTaalPlaying] = useState(false);
  const [currentBeatIndex, setCurrentBeatIndex] = useState(-1);
  const [taalTempo, setTaalTempo] = useState(108);
  const [selectedRagaName, setSelectedRagaName] = useState(INITIAL_MUSICIANS[0].signatureRaga.name);
  const [selectedTaalName, setSelectedTaalName] = useState(INITIAL_MUSICIANS[0].signatureTaal.name);
  const [studioTimbre, setStudioTimbre] = useState<string>(INITIAL_MUSICIANS[0].timbre);
  const [studioSubTab, setStudioSubTab] = useState<'raga' | 'taal'>('raga');

  const ragaCatalog = useMemo(() => {
    const byName = new Map<
      string,
      { raga: Musician['signatureRaga']; defaultTimbre: string; artists: Musician[] }
    >();
    musicians.forEach((m) => {
      const existing = byName.get(m.signatureRaga.name);
      if (existing) {
        existing.artists.push(m);
      } else {
        byName.set(m.signatureRaga.name, {
          raga: m.signatureRaga,
          defaultTimbre: m.timbre,
          artists: [m]
        });
      }
    });
    CLASSIC_RAGAS.forEach((raga) => {
      if (!byName.has(raga.name)) {
        byName.set(raga.name, {
          raga,
          defaultTimbre: 'sitar',
          artists: []
        });
      }
    });
    return Array.from(byName.values()).sort((a, b) => a.raga.name.localeCompare(b.raga.name));
  }, [musicians]);

  const taalCatalog = useMemo(() => {
    const byName = new Map<string, { taal: SignatureTaal; artists: Musician[] }>();
    musicians.forEach((m) => {
      const existing = byName.get(m.signatureTaal.name);
      if (existing) {
        existing.artists.push(m);
      } else {
        byName.set(m.signatureTaal.name, {
          taal: m.signatureTaal,
          artists: [m]
        });
      }
    });
    CLASSIC_TAALS.forEach((taal) => {
      if (!byName.has(taal.name)) {
        byName.set(taal.name, {
          taal,
          artists: []
        });
      }
    });
    return Array.from(byName.values()).sort((a, b) =>
      a.taal.bols.length !== b.taal.bols.length
        ? a.taal.bols.length - b.taal.bols.length
        : a.taal.name.localeCompare(b.taal.name)
    );
  }, [musicians]);

  const activeRagaEntry = useMemo(
    () => ragaCatalog.find((entry) => entry.raga.name === selectedRagaName) || ragaCatalog[0],
    [ragaCatalog, selectedRagaName]
  );

  const activeTaalEntry = useMemo(
    () => taalCatalog.find((entry) => entry.taal.name === selectedTaalName) || taalCatalog[0],
    [taalCatalog, selectedTaalName]
  );

  const activeRaga = activeRagaEntry.raga;
  const activeTaal = activeTaalEntry.taal;

  // Study Notes & Studied Tracker (persisted locally for offline travel)
  const [studyNotes, setStudyNotes] = useState<Record<string, string>>(() =>
    loadStoredJson<Record<string, string>>(STORAGE_KEYS.notes, {})
  );
  const [studiedIds, setStudiedIds] = useState<Record<string, boolean>>(() =>
    loadStoredJson<Record<string, boolean>>(STORAGE_KEYS.studied, {})
  );

  // Add / Edit Musician Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingArtistId, setEditingArtistId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const modalDialogRef = useRef<HTMLDivElement | null>(null);
  const modalFirstInputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const [newArtistForm, setNewArtistForm] = useState<{
    name: string;
    honorific: string;
    lifespan: string;
    tradition: string;
    instrument: string;
    instrumentFamily: string;
    gharana: string;
    guru: string;
    disciples: string;
    summary: string;
    ragaName: string;
    customImage: string | null;
  }>({
    name: '',
    honorific: 'Master Musician',
    lifespan: '',
    tradition: 'Hindustani',
    instrument: '',
    instrumentFamily: 'Strings',
    gharana: '',
    guru: '',
    disciples: '',
    summary: '',
    ragaName: 'Raga Yaman',
    customImage: null
  });

  // Optional Practice / Riyaz Reflection States
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const taalIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const arohaTimeoutRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  const selectedArtist = useMemo(
    () => musicians.find((m) => m.id === selectedArtistId) || musicians[0],
    [musicians, selectedArtistId]
  );

  const findLinkedMusician = (label: string): Musician | undefined => {
    const clean = label.toLowerCase();
    return musicians.find((m) => {
      if (m.id === selectedArtist.id) return false;
      const baseName = m.name
        .replace(/^(Pandit|Ustad|Dr\.|Mandolin)\s+/i, '')
        .replace(/\s*\([^)]*\)/g, '')
        .trim()
        .toLowerCase();
      return clean.includes(baseName) || baseName.includes(clean.replace(/\s*\([^)]*\)/g, '').trim());
    });
  };

  const filteredMusicians = useMemo(() => {
    return musicians.filter((m) => {
      const matchesTradition = traditionFilter === 'All' || m.tradition === traditionFilter;
      const matchesFamily = familyFilter === 'All' || m.instrumentFamily === familyFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.instrument.toLowerCase().includes(q) ||
        m.gharana.toLowerCase().includes(q) ||
        m.lineage.guru.toLowerCase().includes(q) ||
        m.signatureRaga.name.toLowerCase().includes(q) ||
        m.lineage.disciples.some((d) => d.toLowerCase().includes(q));
      return matchesTradition && matchesFamily && matchesQuery;
    });
  }, [musicians, traditionFilter, familyFilter, searchQuery]);

  const clearArohaTimeouts = useCallback(() => {
    arohaTimeoutRefs.current.forEach((id) => clearTimeout(id));
    arohaTimeoutRefs.current = [];
    setRagaPlaybackMode(null);
    setActiveSwarStep(null);
  }, []);

  const stopTaalPlayback = useCallback(() => {
    if (taalIntervalRef.current) {
      clearInterval(taalIntervalRef.current);
      taalIntervalRef.current = null;
    }
    setTaalPlaying(false);
    setCurrentBeatIndex(-1);
  }, []);

  useEffect(() => {
    return () => {
      audioEngine.stopTanpura();
      if (taalIntervalRef.current) {
        clearInterval(taalIntervalRef.current);
        taalIntervalRef.current = null;
      }
      arohaTimeoutRefs.current.forEach((id) => clearTimeout(id));
      arohaTimeoutRefs.current = [];
    };
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        audioEngine.resumeIfActive();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const hasMediaSession =
      typeof navigator !== 'undefined' && 'mediaSession' in navigator;
    if (hasMediaSession) {
      const safeSetHandler = (
        action: MediaSessionAction,
        handler: MediaSessionActionHandler | null
      ) => {
        try {
          navigator.mediaSession.setActionHandler(action, handler);
        } catch {
          // Ignore unsupported Media Session actions
        }
      };

      safeSetHandler('play', () => {
        if (!audioEngine.isTanpuraPlaying) {
          const running = audioEngine.toggleTanpura(SA_FREQ, 1.5);
          setTanpuraActive(running);
        } else {
          audioEngine.resumeIfActive();
          setTanpuraActive(true);
        }
      });
      safeSetHandler('pause', () => {
        audioEngine.stopTanpura();
        setTanpuraActive(false);
      });
      safeSetHandler('stop', () => {
        audioEngine.stopTanpura();
        setTanpuraActive(false);
      });
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (hasMediaSession) {
        (['play', 'pause', 'stop'] as MediaSessionAction[]).forEach((action) => {
          try {
            navigator.mediaSession.setActionHandler(action, null);
          } catch {
            // Ignore unsupported Media Session actions
          }
        });
      }
    };
  }, []);

  useEffect(() => {
    if (!taalPlaying) {
      if (taalIntervalRef.current) {
        clearInterval(taalIntervalRef.current);
        taalIntervalRef.current = null;
      }
      return;
    }

    const bols = activeTaal.bols;
    let beat = 0;

    const tick = () => {
      const idx = beat % bols.length;
      setCurrentBeatIndex(idx);
      audioEngine.playTablaBol(bols[idx]);
      beat++;
    };

    tick();
    const msPerBeat = Math.round((60 / taalTempo) * 1000);
    taalIntervalRef.current = setInterval(tick, msPerBeat);

    return () => {
      if (taalIntervalRef.current) {
        clearInterval(taalIntervalRef.current);
        taalIntervalRef.current = null;
      }
    };
  }, [taalPlaying, taalTempo, activeTaal.bols]);

  useEffect(() => {
    saveStoredJson(STORAGE_KEYS.notes, studyNotes);
  }, [studyNotes]);

  useEffect(() => {
    saveStoredJson(STORAGE_KEYS.studied, studiedIds);
  }, [studiedIds]);

  useEffect(() => {
    saveStoredJson(STORAGE_KEYS.customMusicians, customMusicians);
  }, [customMusicians]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (!isAddModalOpen) {
      if (lastFocusedElementRef.current) {
        lastFocusedElementRef.current.focus();
        lastFocusedElementRef.current = null;
      }
      return;
    }

    lastFocusedElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    requestAnimationFrame(() => {
      modalFirstInputRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAddModalOpen(false);
        return;
      }
      if (e.key === 'Tab' && modalDialogRef.current) {
        const focusable = Array.from(
          modalDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAddModalOpen]);

  const rosterSectionRef = useRef<HTMLElement | null>(null);
  const dossierSectionRef = useRef<HTMLElement | null>(null);
  const handleSelectArtist = (id: string) => {
    stopTaalPlayback();
    clearArohaTimeouts();
    setConfirmDeleteId(null);
    setSelectedArtistId(id);
    setIsMobileDossierOpen(true);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  };

  const handleCloseMobileDossier = () => {
    stopTaalPlayback();
    clearArohaTimeouts();
    setConfirmDeleteId(null);
    setIsMobileDossierOpen(false);
    requestAnimationFrame(() => {
      rosterSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const flashBackupFeedback = (msg: string) => {
    setBackupFeedback(msg);
    setTimeout(() => setBackupFeedback((prev) => (prev === msg ? null : prev)), 3200);
  };

  const handleExportBackup = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      studyNotes,
      studiedIds,
      customMusicians
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `swara-parampara-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashBackupFeedback('Backup exported');
  };

  const handleImportBackup = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_BACKUP_BYTES) {
      flashBackupFeedback('Backup file too large (max 5 MB)');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}')) as Record<string, unknown>;
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          flashBackupFeedback('Invalid backup file');
          return;
        }
        if (parsed.studyNotes && typeof parsed.studyNotes === 'object' && !Array.isArray(parsed.studyNotes)) {
          const cleanNotes: Record<string, string> = {};
          for (const [k, v] of Object.entries(parsed.studyNotes as Record<string, unknown>)) {
            if (isSafeObjectKey(k) && typeof v === 'string') {
              cleanNotes[k] = v.slice(0, 10000);
            }
          }
          setStudyNotes((prev) => ({ ...prev, ...cleanNotes }));
        }
        if (parsed.studiedIds && typeof parsed.studiedIds === 'object' && !Array.isArray(parsed.studiedIds)) {
          const cleanStudied: Record<string, boolean> = {};
          for (const [k, v] of Object.entries(parsed.studiedIds as Record<string, unknown>)) {
            if (isSafeObjectKey(k) && typeof v === 'boolean') {
              cleanStudied[k] = v;
            }
          }
          setStudiedIds((prev) => ({ ...prev, ...cleanStudied }));
        }
        if (Array.isArray(parsed.customMusicians)) {
          const importedList: unknown[] = parsed.customMusicians;
          setCustomMusicians((prev) => {
            const existingIds = new Set(prev.map((m) => m.id));
            const merged = importedList
              .filter((m): m is Musician => isValidMusicianRecord(m) && !existingIds.has(m.id))
              .map((m) => ({
                ...m,
                customImage: m.customImage ? sanitizeImageUrl(m.customImage) : null
              }));
            return [...merged, ...prev];
          });
        }
        flashBackupFeedback('Backup restored');
      } catch {
        flashBackupFeedback('Invalid backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopySearchQuery = (query: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(query).catch(() => {});
    }
    setCopiedQuery(query);
    setTimeout(() => setCopiedQuery((prev) => (prev === query ? null : prev)), 2000);
  };

  const ragaMeta = useMemo(() => {
    const { aroha, avaroha, pakad } = activeRaga;
    return {
      ...analyzeRagaPaths(aroha, avaroha),
      arohaOctaves: getPhraseOctaveMultipliers(aroha, 'aroha'),
      avarohaOctaves: getPhraseOctaveMultipliers(avaroha, 'avaroha'),
      pakadOctaves: getPhraseOctaveMultipliers(pakad, 'pakad')
    };
  }, [activeRaga]);

  const kriyaSteps = useMemo(() => getTaalKriyaSteps(activeTaal), [activeTaal]);

  const handleOpenStudioForArtist = (artist: Musician) => {
    clearArohaTimeouts();
    stopTaalPlayback();
    setSelectedRagaName(artist.signatureRaga.name);
    setSelectedTaalName(artist.signatureTaal.name);
    setStudioTimbre(artist.timbre === 'vocal' ? 'sitar' : artist.timbre);
    setActiveMode('studio');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenArtistDossier = (artistId: string) => {
    setSelectedArtistId(artistId);
    setDetailTab('overview');
    setActiveMode('learn');
    setIsMobileDossierOpen(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleTanpura = () => {
    const running = audioEngine.toggleTanpura(SA_FREQ, 1.5);
    setTanpuraActive(running);
  };

  const handleTapSwar = (phase: RagaPhase, index: number, swar: string, octave = 1) => {
    if (ragaPlaybackMode !== null) {
      clearArohaTimeouts();
    }
    const step: ActiveSwarStep = { phase, index, swar };
    setActiveSwarStep(step);
    audioEngine.playSwar(swar, studioTimbre, 1.35, octave);
    const tid = setTimeout(() => {
      setActiveSwarStep((prev) =>
        prev && prev.phase === phase && prev.index === index ? null : prev
      );
    }, 650);
    arohaTimeoutRefs.current.push(tid);
  };

  const playRagaSteps = (
    steps: { phase: RagaPhase; index: number; swar: string; octave: number; delayMs: number }[],
    mode: Exclude<RagaPlaybackMode, null>,
    noteDuration = 0.85
  ) => {
    if (ragaPlaybackMode === mode) {
      clearArohaTimeouts();
      return;
    }
    clearArohaTimeouts();
    setRagaPlaybackMode(mode);

    steps.forEach((step, idx) => {
      const tid = setTimeout(() => {
        setActiveSwarStep({ phase: step.phase, index: step.index, swar: step.swar });
        audioEngine.playSwar(step.swar, studioTimbre, noteDuration, step.octave);
        if (idx === steps.length - 1) {
          const endTid = setTimeout(() => {
            setRagaPlaybackMode(null);
            setActiveSwarStep(null);
          }, 750);
          arohaTimeoutRefs.current.push(endTid);
        }
      }, step.delayMs);
      arohaTimeoutRefs.current.push(tid);
    });
  };

  const handlePlayRagaScale = () => {
    const { aroha, avaroha } = activeRaga;
    const stepMs = 520;
    const turnPauseMs = 260;
    const steps: { phase: RagaPhase; index: number; swar: string; octave: number; delayMs: number }[] = [
      ...aroha.map((swar, index) => ({
        phase: 'aroha' as const,
        index,
        swar,
        octave: ragaMeta.arohaOctaves[index] ?? 1,
        delayMs: index * stepMs
      })),
      ...avaroha.map((swar, index) => ({
        phase: 'avaroha' as const,
        index,
        swar,
        octave: ragaMeta.avarohaOctaves[index] ?? 1,
        delayMs: aroha.length * stepMs + turnPauseMs + index * stepMs
      }))
    ];
    playRagaSteps(steps, 'full', 0.85);
  };

  const handlePlayArohaOnly = () => {
    const { aroha } = activeRaga;
    const steps = aroha.map((swar, index) => ({
      phase: 'aroha' as const,
      index,
      swar,
      octave: ragaMeta.arohaOctaves[index] ?? 1,
      delayMs: index * 520
    }));
    playRagaSteps(steps, 'aroha', 0.85);
  };

  const handlePlayAvarohaOnly = () => {
    const { avaroha } = activeRaga;
    const steps = avaroha.map((swar, index) => ({
      phase: 'avaroha' as const,
      index,
      swar,
      octave: ragaMeta.avarohaOctaves[index] ?? 1,
      delayMs: index * 520
    }));
    playRagaSteps(steps, 'avaroha', 0.85);
  };

  const handlePlayPakad = () => {
    const { pakad } = activeRaga;
    const steps = pakad.map((swar, index) => ({
      phase: 'pakad' as const,
      index,
      swar,
      octave: ragaMeta.pakadOctaves[index] ?? 1,
      delayMs: index * 460
    }));
    playRagaSteps(steps, 'pakad', 0.78);
  };

  const toggleTaalPlayback = () => {
    if (taalPlaying) {
      stopTaalPlayback();
      return;
    }
    setTaalPlaying(true);
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setUploadError('Please choose a PNG, JPEG, WebP, or GIF image (SVG is disabled for security).');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setUploadError('Image is too large. Please choose a file smaller than 4 MB.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => {
      setUploadError('Could not read the selected image file. Please try another file.');
    };
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : null;
      const safe = raw ? sanitizeImageUrl(raw) : null;
      if (!safe) {
        setUploadError('Unsupported image format.');
        return;
      }
      setNewArtistForm((prev) => ({ ...prev, customImage: safe }));
    };
    reader.readAsDataURL(file);
  };

  const resetArtistForm = () => {
    setEditingArtistId(null);
    setUploadError(null);
    setNewArtistForm({
      name: '',
      honorific: 'Master Musician',
      lifespan: '',
      tradition: 'Hindustani',
      instrument: '',
      instrumentFamily: 'Strings',
      gharana: '',
      guru: '',
      disciples: '',
      summary: '',
      ragaName: 'Raga Yaman',
      customImage: null
    });
  };

  const handleOpenAddModal = () => {
    resetArtistForm();
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (artist: Musician) => {
    setEditingArtistId(artist.id);
    setUploadError(null);
    setConfirmDeleteId(null);
    setNewArtistForm({
      name: artist.name,
      honorific: artist.honorific || 'Master Musician',
      lifespan: artist.lifespan || '',
      tradition: artist.tradition,
      instrument: artist.instrument,
      instrumentFamily: artist.instrumentFamily,
      gharana: artist.gharana,
      guru: artist.lineage.guru,
      disciples: artist.lineage.disciples.join(', '),
      summary: artist.summary,
      ragaName: artist.signatureRaga.name,
      customImage: artist.customImage || null
    });
    setIsAddModalOpen(true);
  };

  const handleDeleteCustomMusician = (id: string) => {
    stopTaalPlayback();
    clearArohaTimeouts();
    const remaining = customMusicians.filter((m) => m.id !== id);
    setCustomMusicians(remaining);
    setStudyNotes((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setStudiedIds((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setConfirmDeleteId(null);
    if (selectedArtistId === id) {
      setSelectedArtistId(remaining[0]?.id || INITIAL_MUSICIANS[0].id);
      setDetailTab('overview');
    }
    flashBackupFeedback('Custom musician removed');
  };

  const isSelectedCustom = useMemo(
    () => customMusicians.some((m) => m.id === selectedArtist.id),
    [customMusicians, selectedArtist.id]
  );

  const handleSaveNewMusician = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newArtistForm.name.trim() || !newArtistForm.instrument.trim()) return;

    const targetId = editingArtistId || `custom-${Date.now()}`;
    const familyTimbreMap: Record<string, string> = {
      Strings: 'sitar',
      Percussion: 'percussion',
      Vocal: 'vocal',
      Wind: 'bansuri',
      Composer: 'sitar'
    };
    const familySvgMap: Record<string, string> = {
      Strings: 'sitar',
      Percussion: 'tabla',
      Vocal: 'vocal',
      Wind: 'bansuri',
      Composer: 'composer'
    };

    const existing = editingArtistId
      ? customMusicians.find((m) => m.id === editingArtistId)
      : undefined;

    const saved: Musician = {
      id: targetId,
      name: newArtistForm.name.trim(),
      devanagari: existing?.devanagari || 'कलाकार',
      honorific: newArtistForm.honorific.trim() || 'Indian Musical Maestro',
      lifespan: newArtistForm.lifespan.trim() || 'Master Artist',
      tradition: newArtistForm.tradition,
      instrument: newArtistForm.instrument.trim(),
      instrumentFamily: newArtistForm.instrumentFamily,
      gharana: newArtistForm.gharana.trim() || `${newArtistForm.tradition} Lineage`,
      timbre: familyTimbreMap[newArtistForm.instrumentFamily] || 'sitar',
      accentColor: existing?.accentColor || '#E07A2B',
      secondaryColor: existing?.secondaryColor || '#D4A349',
      portraitSvgType: familySvgMap[newArtistForm.instrumentFamily] || 'vocal',
      customImage: newArtistForm.customImage,
      summary:
        newArtistForm.summary.trim() ||
        `Renowned exponent of ${newArtistForm.instrument} in the ${newArtistForm.tradition} classical tradition.`,
      biography: [
        newArtistForm.summary.trim() ||
          `${newArtistForm.name} is celebrated for deep command over ${newArtistForm.instrument} within the ${newArtistForm.gharana || newArtistForm.tradition} lineage.`,
        'Added from your personal collection to explore alongside India’s foundational classical masters.'
      ],
      milestones: [
        { year: 'Legacy', event: `Celebrated exponent of ${newArtistForm.instrument} in ${newArtistForm.tradition} music.` }
      ],
      styleHallmarks: [
        {
          term: 'Guru-Shishya Parampara',
          desc: `Trained under ${newArtistForm.guru || 'distinguished masters of the tradition'}.`
        },
        {
          term: 'Raga & Tala Mastery',
          desc: `Deep expressive command of ${newArtistForm.ragaName || 'classical ragas'} on ${newArtistForm.instrument}.`
        }
      ],
      lineage: {
        roots: newArtistForm.gharana.trim() || `${newArtistForm.tradition} Classical Tradition`,
        guru: newArtistForm.guru.trim() || 'Traditional Lineage Guru',
        gurubhais: existing?.lineage.gurubhais || ['Fellow Gharana Disciples'],
        disciples: newArtistForm.disciples
          ? newArtistForm.disciples.split(',').map((s) => s.trim()).filter(Boolean)
          : ['Next Generation Shishyas']
      },
      signatureRaga: existing?.signatureRaga
        ? { ...existing.signatureRaga, name: newArtistForm.ragaName.trim() || existing.signatureRaga.name }
        : {
            name: newArtistForm.ragaName.trim() || 'Raga Yaman',
            devanagari: 'राग',
            thaat: 'Kalyan / Classical Thaat',
            timeOfDay: 'Evening Concert Hours',
            mood: 'Expressive, meditative, and luminous',
            aroha: ['S', 'R', 'G', 'M', 'P', 'D', 'N', "S'"],
            avaroha: ["S'", 'N', 'D', 'P', 'M', 'G', 'R', 'S'],
            pakad: ['N', 'R', 'G', 'M', 'P', 'R', 'S'],
            notesExplanation:
              'Interactive scale explorer tuned to play the ascending and descending notes associated with this artist.'
          },
      signatureTaal: existing?.signatureTaal || {
        name: 'Teentaal (16 Beats)',
        divisions: '4 + 4 + 4 + 4',
        bols: ['Dha', 'Dhin', 'Dhin', 'Dha', 'Dha', 'Dhin', 'Dhin', 'Dha', 'Dha', 'Tin', 'Tin', 'Ta', 'Ta', 'Dhin', 'Dhin', 'Dha'],
        markers: ['Sam (X)', '2', '3', '4', 'Tali (2)', '6', '7', '8', 'Khali (0)', '10', '11', '12', 'Tali (3)', '14', '15', '16']
      },
      listeningGuides: [
        {
          title: `${newArtistForm.name.trim()} — Live Classical Recital`,
          duration: 'Concert Recording',
          focus: `Listen for phrasing, tonal purity on ${newArtistForm.instrument.trim()}, and rhythmic dialogue.`,
          searchQuery: `${newArtistForm.name.trim()} ${newArtistForm.instrument.trim()} classical`
        }
      ]
    };

    if (editingArtistId) {
      setCustomMusicians((prev) => prev.map((m) => (m.id === editingArtistId ? saved : m)));
      flashBackupFeedback('Custom musician updated');
    } else {
      setCustomMusicians((prev) => [saved, ...prev]);
      setSelectedArtistId(targetId);
      setDetailTab('overview');
      flashBackupFeedback('Custom musician added');
    }

    setIsAddModalOpen(false);
    resetArtistForm();
  };

  const practiceQuestions = PRACTICE_QUESTIONS;

  const studiedCount = Object.values(studiedIds).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#120D0A] text-[#F5EBDC] selection:bg-amber-500/30 selection:text-amber-100 relative overflow-x-clip">
      {/* Skip link for keyboard & screen-reader users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Live status announcer for audio playback, filters & offline backups */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {backupFeedback
          ? backupFeedback
          : activeSwarStep && ragaPlaybackMode
            ? `Playing ${activeRaga.name} ${activeSwarStep.phase}: ${SWAR_NAMES[activeSwarStep.swar] || activeSwarStep.swar}`
            : taalPlaying && currentBeatIndex >= 0
              ? `Beat ${currentBeatIndex + 1} of ${activeTaal.bols.length}: ${activeTaal.bols[currentBeatIndex]} (${kriyaSteps[currentBeatIndex]?.label || ''})`
              : ''}
      </div>

      {/* Ambient Temple Jewel Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 12% 10%, rgba(249, 115, 22, 0.2) 0%, transparent 45%), radial-gradient(circle at 88% 18%, rgba(190, 18, 60, 0.18) 0%, transparent 48%), radial-gradient(circle at 75% 88%, rgba(20, 184, 166, 0.16) 0%, transparent 48%), radial-gradient(circle at 22% 82%, rgba(129, 140, 248, 0.15) 0%, transparent 46%)'
        }}
      />

      {/* ====================================================================
          EDITORIAL HEADER & NAVIGATION SANCTUARY
      ==================================================================== */}
      <header className="sticky top-0 z-30 bg-[#1B1218]/95 backdrop-blur-xl border-b-2 border-[#F59E0B]/60 shadow-[0_10px_30px_rgba(0,0,0,0.55)] font-ui">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
            {/* Brand Identity with Devanagari Watermark */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  aria-hidden="true"
                  className="relative w-11 h-11 shrink-0 rounded-2xl bg-gradient-to-br from-[#FBBF24] via-[#EA580C] to-[#BE123C] p-[1.5px] shadow-[0_0_22px_rgba(249,115,22,0.45)]"
                >
                  <div className="w-full h-full rounded-2xl bg-[#1A110C] flex items-center justify-center text-[#FDE68A]">
                    <span className="font-devanagari text-lg font-bold text-[#FBBF24]">स्व</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h1 className="font-editorial text-2xl sm:text-[26px] font-bold tracking-tight text-[#FDF6EA] leading-none truncate">
                      Swara &amp; Parampara
                    </h1>
                    <span
                      lang="hi"
                      className="font-devanagari text-xs text-[#FDE68A] hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#3A2112] border border-[#F59E0B]/70 shrink-0"
                    >
                      स्वर और परम्परा
                    </span>
                  </div>
                  <p className="text-xs text-[#DFCBB5] mt-1 truncate">
                    An Interactive Museum of Indian Maestros — Classical, Folk, Devotional &amp; Cinema
                  </p>
                </div>
              </div>

              {/* Mobile Upload CTA */}
              <button
                type="button"
                onClick={handleOpenAddModal}
                aria-label="Add musician from photo"
                className="lg:hidden shrink-0 inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] text-xs font-bold shadow-md cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Add
              </button>
            </div>

            {/* Primary Navigation Pills + Upload CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <nav
                aria-label="Primary sections"
                className="flex items-center w-full sm:w-auto overflow-x-auto bg-[#261B2E] p-1 rounded-2xl border border-[#C084FC]/55 gap-1"
              >
                <button
                  type="button"
                  onClick={() => setActiveMode('learn')}
                  aria-current={activeMode === 'learn' ? 'page' : undefined}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeMode === 'learn'
                      ? 'bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] shadow-[0_2px_14px_rgba(251,191,36,0.45)]'
                      : 'text-[#E9D5FF] hover:text-white hover:bg-[#362742]'
                  }`}
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>1. Maestro Dossiers</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMode('studio')}
                  aria-current={activeMode === 'studio' ? 'page' : undefined}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeMode === 'studio'
                      ? 'bg-gradient-to-r from-[#FB7185] to-[#F59E0B] text-[#120C0A] shadow-[0_2px_14px_rgba(251,113,133,0.45)]'
                      : 'text-[#E9D5FF] hover:text-white hover:bg-[#362742]'
                  }`}
                >
                  <Music className="w-4 h-4" aria-hidden="true" />
                  <span>2. Raga &amp; Taal Lab</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMode('lineage')}
                  aria-current={activeMode === 'lineage' ? 'page' : undefined}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeMode === 'lineage'
                      ? 'bg-gradient-to-r from-[#2DD4BF] to-[#0EA5E9] text-[#082F49] shadow-[0_2px_14px_rgba(45,212,191,0.4)]'
                      : 'text-[#E9D5FF] hover:text-white hover:bg-[#362742]'
                  }`}
                >
                  <GitBranch className="w-4 h-4" aria-hidden="true" />
                  <span>3. Parampara &amp; Gharanas</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMode('practice')}
                  aria-current={activeMode === 'practice' ? 'page' : undefined}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeMode === 'practice'
                      ? 'bg-gradient-to-r from-[#C084FC] to-[#F472B6] text-[#1E102E] shadow-[0_2px_14px_rgba(192,132,252,0.4)]'
                      : 'text-[#E9D5FF] hover:text-white hover:bg-[#362742]'
                  }`}
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>4. Riyaz Reflection</span>
                </button>
              </nav>

              <button
                type="button"
                onClick={handleOpenAddModal}
                className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3A2112] hover:bg-[#4C2C18] text-[#FDE68A] border border-[#F59E0B]/75 text-xs sm:text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                <Upload className="w-4 h-4 text-[#FB923C]" aria-hidden="true" />
                <span>+ Add Musician from Photo</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MODE 1: MAESTRO DOSSIERS (PRIMARY LEARN-FIRST SANCTUARY)
      ==================================================================== */}
      {activeMode === 'learn' && (
        <>
          {/* Maestro Dossiers Sub-Header: Portraits, Progress & Drone */}
          <div className="relative z-10 bg-[#1A2426]/95 border-b border-teal-400/45 font-ui">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                <span>
                  Explore biographies, Guru-Shishya lineages &amp; interactive ragas—or{' '}
                  <button
                    type="button"
                    onClick={handleOpenAddModal}
                    className="underline font-semibold text-[#FDE68A] hover:text-[#FB923C] transition cursor-pointer"
                  >
                    upload photos &amp; names from your collection
                  </button>{' '}
                  to frame them in custom Jharokha portraits.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-semibold ${
                    isOnline
                      ? 'bg-emerald-900/75 text-emerald-100 border-emerald-400/70'
                      : 'bg-amber-900/80 text-amber-100 border-amber-400/75'
                  }`}
                  title={
                    isOnline
                      ? 'All dossiers, portraits, fonts, Raga scales, and Taal wheels work offline'
                      : 'Offline Mode active — all dossiers, portraits, Raga scales, and Taal wheels remain available'
                  }
                >
                  {isOnline ? <Wifi className="w-3 h-3" aria-hidden="true" /> : <WifiOff className="w-3 h-3" aria-hidden="true" />}
                  {isOnline ? 'Offline Ready' : 'Offline Mode'}
                </span>

                <span className="inline-flex items-center gap-1.5 font-semibold text-[#E2E8F0]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  {studiedCount} / {musicians.length} Studied
                </span>

                {/* Portrait Display Toggle: Museum Photos vs Instrument Medallions */}
                <button
                  type="button"
                  aria-pressed={showMuseumPhotos}
                  onClick={() => setShowMuseumPhotos((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold border bg-[#2B1F36] text-[#F3E8FF] border-[#C084FC]/70 hover:bg-[#3A2A48] transition cursor-pointer"
                  title="Switch between museum portraits and illustrated instrument medallions"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-[#E879F9]" aria-hidden="true" />
                  {showMuseumPhotos ? 'Portraits: Museum Photos' : 'Portraits: Instrument Art'}
                </button>

                {/* Global Tanpura Drone Controller with Animated Strings */}
                <button
                  type="button"
                  aria-pressed={tanpuraActive}
                  onClick={handleToggleTanpura}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-semibold border transition cursor-pointer ${
                    tanpuraActive
                      ? 'bg-[#BE123C] text-white border-[#FDE047] shadow-[0_0_18px_rgba(244,63,94,0.55)]'
                      : 'bg-[#3A2112] text-[#FEF3C7] border-[#F59E0B]/75 hover:bg-[#4C2C18]'
                  }`}
                >
                  {/* 4 Mini Tanpura Strings */}
                  <span aria-hidden="true" className="flex items-center gap-[2px] h-3.5">
                    {[0, 1, 2, 3].map((s) => (
                      <span
                        key={s}
                        className={`w-[1.5px] h-full bg-[#FDE68A] rounded-full ${
                          tanpuraActive ? 'animate-string-vibrate' : 'opacity-75'
                        }`}
                        style={{ animationDelay: `${s * 40}ms` }}
                      />
                    ))}
                  </span>
                  {tanpuraActive ? 'Tanpura Drone Active (Sa–Pa)' : 'Awaken Tanpura Drone'}
                </button>
              </div>
            </div>
          </div>

          <main
            id="main-content"
            tabIndex={-1}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-ui outline-none"
        >
          {/* Ornate Filter & Search Bar — Distinct Royal Plum Container */}
          <div className="bg-[#23182B]/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border-2 border-[#A855F7]/55 shadow-lg mb-6 flex flex-col xl:flex-row gap-3 items-stretch xl:items-center justify-between">
            <div className="relative flex-1 xl:max-w-xs">
              <label htmlFor="maestro-search" className="sr-only">
                Search maestro, instrument, gharana, or guru
              </label>
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-[#E9D5FF] absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="maestro-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search maestro, instrument, gharana, or guru..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#140E1A] border border-[#C084FC]/60 text-sm text-[#FAF5FF] placeholder-[#C4B5FD] focus:outline-none focus:border-[#FDE047]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Tradition Filter */}
              <div
                role="group"
                aria-label="Filter by musical tradition"
                className="flex flex-wrap items-center bg-[#140E1A] p-1 rounded-xl border border-[#FB7185]/55 text-xs font-semibold gap-0.5"
              >
                {['All', 'Hindustani', 'Carnatic', 'Folk & Devotional', 'Film & Stage'].map((trad) => (
                  <button
                    key={trad}
                    type="button"
                    aria-pressed={traditionFilter === trad}
                    onClick={() => setTraditionFilter(trad)}
                    className={`px-2.5 py-2 sm:py-1.5 rounded-lg transition cursor-pointer ${
                      traditionFilter === trad
                        ? 'bg-[#BE123C] text-white shadow-sm'
                        : 'text-[#E9D5FF] hover:text-white hover:bg-[#2B1D36]'
                    }`}
                  >
                    {trad === 'All' ? 'All Traditions' : trad}
                  </button>
                ))}
              </div>

              {/* Instrument Family Filter */}
              <div
                role="group"
                aria-label="Filter by instrument family"
                className="flex flex-wrap items-center bg-[#140E1A] p-1 rounded-xl border border-[#F59E0B]/55 text-xs font-semibold gap-0.5"
              >
                {['All', 'Strings', 'Percussion', 'Vocal', 'Wind', 'Composer'].map((fam) => (
                  <button
                    key={fam}
                    type="button"
                    aria-pressed={familyFilter === fam}
                    onClick={() => setFamilyFilter(fam)}
                    className={`px-2.5 py-2 sm:py-1.5 rounded-lg transition cursor-pointer ${
                      familyFilter === fam
                        ? 'bg-[#F59E0B] text-[#120C0A] shadow-sm font-bold'
                        : 'text-[#FDE68A] hover:text-white hover:bg-[#3A2112]'
                    }`}
                  >
                    {fam}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Two-Column Gallery & Deep-Dive Dossier Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Gallery Roster of Master Musicians */}
            <aside
              ref={rosterSectionRef}
              className={`lg:col-span-4 lg:sticky lg:top-[104px] lg:self-start space-y-3 scroll-mt-24 ${
                isMobileDossierOpen ? 'hidden lg:block' : 'block'
              }`}
            >
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FBBF24]">
                  Gallery of Maestros ({filteredMusicians.length})
                </h2>
                <button
                  type="button"
                  onClick={handleOpenAddModal}
                  className="text-xs font-semibold text-[#FDE68A] hover:text-[#FB923C] flex items-center gap-1 transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" /> Add Photo
                </button>
              </div>

              {filteredMusicians.length === 0 ? (
                <div className="bg-[#23182B] rounded-2xl p-6 border border-[#C084FC]/55 text-center space-y-2">
                  <p className="text-sm font-medium text-[#FAF3E6]">No maestros match those filters.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setTraditionFilter('All');
                      setFamilyFilter('All');
                      setSearchQuery('');
                    }}
                    className="text-xs font-semibold text-[#FDE68A] underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div
                  role="list"
                  aria-label="Master musicians roster"
                  className="space-y-2.5 lg:max-h-[calc(100vh-9.5rem)] lg:overflow-y-auto lg:pr-1.5 lg:pb-4"
                >
                  {filteredMusicians.map((artist) => {
                    const isSelected = artist.id === selectedArtist.id;
                    const isStudied = !!studiedIds[artist.id];
                    return (
                      <div key={artist.id} role="listitem">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelectArtist(artist.id)}
                          className={`w-full text-left p-3 rounded-2xl border-2 transition-all flex items-center gap-3.5 relative overflow-hidden cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#3D2212] to-[#2B192E] border-[#FBBF24] shadow-[0_8px_24px_rgba(251,191,36,0.28)]'
                              : 'bg-[#211714]/95 hover:bg-[#2C1F1A] border-[#D4A349]/45 hover:border-[#FBBF24]/80'
                          }`}
                        >
                          {isSelected && (
                            <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#FDE047] via-[#F97316] to-[#E11D48]" />
                          )}

                          <JharokhaPortrait
                            type={artist.portraitSvgType}
                            customImage={artist.customImage}
                            name={artist.name}
                            accentColor={artist.accentColor}
                            size="sm"
                            showPhoto={showMuseumPhotos}
                          />

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full truncate ${getTraditionChipStyle(
                                  artist.tradition
                                )}`}
                              >
                                {artist.tradition} • {artist.instrument}
                              </span>
                              {isStudied && (
                                <span title="Studied" aria-label="Studied" className="shrink-0">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                                </span>
                              )}
                            </div>
                            <h3 className="font-editorial font-bold text-[#FDF6EA] text-lg leading-tight truncate mt-1">
                              {artist.name}
                            </h3>
                            <p className="text-xs text-[#DFCBB5] truncate">{artist.gharana}</p>
                          </div>

                          <ChevronRight
                            aria-hidden="true"
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isSelected ? 'text-[#FDE047] translate-x-0.5' : 'text-[#C9B8A3]'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </aside>

            {/* RIGHT COLUMN: MUSEUM-GRADE ARTIST DOSSIER & SOUND LAB */}
            <section
              ref={dossierSectionRef}
              aria-label={`Dossier for ${selectedArtist.name}`}
              className={`lg:col-span-8 bg-[#1E1619]/95 backdrop-blur-md rounded-3xl border-2 border-[#F59E0B]/60 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden relative scroll-mt-24 ${
                isMobileDossierOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              {/* Ornate Corner Filigree */}
              <MandalaCorner className="w-16 h-16 absolute top-0 left-0 pointer-events-none" />
              <MandalaCorner className="w-16 h-16 absolute top-0 right-0 rotate-90 pointer-events-none" />

              {/* Hero Maestro Banner */}
              <div
                className="p-6 sm:p-8 border-b-2 border-[#F59E0B]/45 relative"
                style={{
                  background: `radial-gradient(circle at 85% 20%, ${selectedArtist.accentColor}40 0%, transparent 58%), linear-gradient(135deg, #331B1A 0%, #24182B 55%, #1E1619 100%)`
                }}
              >
                {/* Mobile Back / Close Affordance */}
                <div className="lg:hidden flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#F59E0B]/35">
                  <button
                    type="button"
                    onClick={handleCloseMobileDossier}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2A2033] hover:bg-[#3A2D46] text-[#FEF3C7] border border-[#F59E0B]/65 text-xs font-bold transition cursor-pointer"
                  >
                    <span aria-hidden="true">←</span>
                    Back to Artists
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseMobileDossier}
                    aria-label="Close artist dossier"
                    className="p-2 rounded-xl bg-[#2A2033] hover:bg-[#3A2D46] text-[#FEF3C7] border border-[#C084FC]/60 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <JharokhaPortrait
                    type={selectedArtist.portraitSvgType}
                    customImage={selectedArtist.customImage}
                    name={selectedArtist.name}
                    accentColor={selectedArtist.accentColor}
                    size="lg"
                    showPhoto={showMuseumPhotos}
                  />

                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-3 py-0.5 rounded-full text-xs font-bold tracking-wide ${getTraditionHeroStyle(
                          selectedArtist.tradition
                        )}`}
                      >
                        {formatTraditionLabel(selectedArtist.tradition)}
                      </span>
                      <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[#120D0A]/80 text-[#FDE68A] border border-[#D4A349]/35">
                        {selectedArtist.instrument}
                      </span>
                      <span className="text-xs font-medium text-[#C7B69F]">{selectedArtist.lifespan}</span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FAF3E6] tracking-tight">
                        {selectedArtist.name}
                      </h2>
                      {selectedArtist.devanagari && (
                        <span className="font-devanagari text-base sm:text-lg text-[#D4A349]/90">
                          {selectedArtist.devanagari}
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-semibold text-[#E07A2B]">{selectedArtist.honorific}</p>
                    <p className="text-sm text-[#D6C7B2] leading-relaxed pt-0.5">{selectedArtist.summary}</p>
                  </div>
                </div>

                {/* Dossier Navigation Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-[#F59E0B]/35">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'overview', label: 'Biography & Artistry', icon: Feather },
                      { id: 'lineage', label: 'Parampara Lineage', icon: GitBranch },
                      { id: 'studio', label: 'Curated Recitals', icon: Volume2 }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = detailTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setDetailTab(tab.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] shadow-[0_4px_16px_rgba(251,191,36,0.4)] font-bold'
                              : 'bg-[#2A2033] text-[#EDE9FE] hover:text-white hover:bg-[#3A2D46] border border-[#C084FC]/55'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isSelectedCustom && (
                      confirmDeleteId === selectedArtist.id ? (
                        <div
                          role="group"
                          aria-label={`Confirm deleting ${selectedArtist.name}`}
                          className="inline-flex items-center gap-1.5 bg-rose-950/90 border border-rose-400/80 rounded-xl p-1"
                        >
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomMusician(selectedArtist.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-lg text-rose-100 hover:bg-rose-900/80 text-xs font-semibold transition cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal(selectedArtist)}
                            aria-label={`Edit ${selectedArtist.name}`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#3A2112] hover:bg-[#4C2C18] text-[#FEF3C7] border border-[#F59E0B]/70 transition cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(selectedArtist.id)}
                            aria-label={`Delete ${selectedArtist.name}`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-rose-950/80 hover:bg-rose-900 text-rose-100 border border-rose-400/70 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-300" aria-hidden="true" />
                            Delete
                          </button>
                        </>
                      )
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setStudiedIds((prev) => ({
                          ...prev,
                          [selectedArtist.id]: !prev[selectedArtist.id]
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        studiedIds[selectedArtist.id]
                          ? 'bg-emerald-900/85 text-emerald-100 border-emerald-400/80'
                          : 'bg-[#2A2033] text-[#EDE9FE] border-[#C084FC]/55 hover:border-[#FDE047]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      {studiedIds[selectedArtist.id] ? 'Studied' : 'Mark Studied'}
                    </button>
                  </div>
                </div>
              </div>

              {/* ============================================================
                  TAB 1: EDITORIAL BIOGRAPHY, TIMELINE, HALLMARKS & NOTES
              ============================================================ */}
              {detailTab === 'overview' && (
                <div className="p-6 sm:p-8 space-y-8">
                  {/* Editorial Drop-Cap Biography */}
                  <div className="bg-[#261B14] rounded-2xl p-5 sm:p-6 border-2 border-[#D4A349]/50 shadow-md">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-editorial text-2xl font-bold text-[#FDE68A] flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-[#FB923C]" />
                        Life &amp; Artistic Journey
                      </h3>
                      <LotusDivider className="w-32 h-5 hidden sm:block" />
                    </div>
                    <div className="space-y-4 text-sm sm:text-[15px] text-[#F5EBE0] leading-relaxed">
                      {selectedArtist.biography.map((para, i) => (
                        <p key={i} className={i === 0 ? 'drop-cap' : ''}>
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Signature Milestones Timeline — Royal Indigo */}
                  {selectedArtist.milestones && (
                    <div className="bg-[#1C1B3A] rounded-2xl p-5 sm:p-6 border-2 border-[#818CF8]/70 shadow-md">
                      <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#C7D2FE] mb-4">
                        Key Historical Milestones
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {selectedArtist.milestones.map((m, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <span className="px-2.5 py-1 rounded-lg bg-[#312E81] border border-[#A5B4FC]/80 text-[#FDE047] font-editorial font-bold text-sm shrink-0">
                              {m.year}
                            </span>
                            <p className="text-xs sm:text-[13px] text-[#E0E7FF] leading-relaxed pt-0.5">{m.event}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Stylistic Hallmarks — Banarasi Crimson-Rose */}
                  <div className="bg-[#341621] rounded-2xl p-5 sm:p-6 border-2 border-[#FB7185]/65 shadow-md">
                    <h3 className="font-editorial text-2xl font-bold text-[#FFE4E6] mb-3.5 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#FBBF24]" />
                      Signature Stylistic Hallmarks
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {selectedArtist.styleHallmarks.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-gradient-to-b from-[#4A1C2C] to-[#2B111B] border border-[#FDA4AF]/60 space-y-2 shadow-sm"
                        >
                          <div className="w-7 h-7 rounded-lg bg-[#BE123C] border border-[#FDE047]/80 flex items-center justify-center text-[#FEF08A] font-editorial font-bold">
                            {idx + 1}
                          </div>
                          <h4 className="font-bold text-sm text-white">{item.term}</h4>
                          <p className="text-xs text-[#FFE4E6] leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Embedded Personal Study Notes Scratchpad — Tulsi Emerald */}
                  <div className="p-5 rounded-2xl bg-[#132920] border-2 border-[#34D399]/65 space-y-3 shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label htmlFor="notes-textarea" className="text-xs font-bold uppercase tracking-wider text-[#A7F3D0] flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                        Personal Listening &amp; Photo Collection Notes
                      </label>
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="text-emerald-200 font-medium">
                          {backupFeedback || 'Saved locally on this device'}
                        </span>
                        <button
                          type="button"
                          onClick={handleExportBackup}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#064E3B] hover:bg-[#065F46] text-[#ECFDF5] border border-[#34D399]/70 font-semibold transition cursor-pointer"
                          title="Export your notes, studied checkmarks, and custom musicians as a JSON backup file"
                        >
                          <Download className="w-3 h-3" aria-hidden="true" />
                          Export Backup
                        </button>
                        <label
                          htmlFor="import-backup-input"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#064E3B] hover:bg-[#065F46] text-[#A7F3D0] hover:text-white border border-[#34D399]/60 font-semibold transition cursor-pointer focus-within:outline-2 focus-within:outline-[#FDE047] focus-within:outline-offset-2"
                          title="Restore notes, studied checkmarks, and custom musicians from a JSON backup file"
                        >
                          <Upload className="w-3 h-3" aria-hidden="true" />
                          Import
                          <input
                            id="import-backup-input"
                            type="file"
                            accept="application/json,.json"
                            onChange={handleImportBackup}
                            className="sr-only"
                          />
                        </label>
                      </div>
                    </div>
                    <textarea
                      id="notes-textarea"
                      rows={3}
                      value={studyNotes[selectedArtist.id] || ''}
                      onChange={(e) =>
                        setStudyNotes((prev) => ({
                          ...prev,
                          [selectedArtist.id]: e.target.value
                        }))
                      }
                      placeholder={`Jot down observations about ${selectedArtist.name}’s posture, instrument, or recordings...`}
                      className="w-full p-3.5 rounded-2xl bg-[#0B1913] border border-[#34D399]/60 text-xs sm:text-sm text-[#ECFDF5] placeholder-[#6EE7B7]/70 focus:outline-none focus:border-[#FDE047]"
                    />
                  </div>

                  {/* Direct Prompt to Sound Lab — Saffron to Peacock Teal */}
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-[#45210C] via-[#3A1B29] to-[#0F3836] border-2 border-[#FBBF24]/75 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
                    <div>
                      <p className="font-editorial text-xl font-bold text-[#FDE68A]">
                        Experience {selectedArtist.signatureRaga.name} &amp; {selectedArtist.signatureTaal.name}
                      </p>
                      <p className="text-xs sm:text-sm text-[#F1F5F9]">
                        Enter the Sound Lab to pluck their Raga scale, spin the Taal wheel, and listen to iconic recitals.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenStudioForArtist(selectedArtist)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] text-xs font-bold shadow-md hover:brightness-110 transition shrink-0 cursor-pointer"
                    >
                      <Music className="w-4 h-4" />
                      Open Raga &amp; Taal Lab
                    </button>
                  </div>
                </div>
              )}

              {/* ============================================================
                  TAB 2: GURU-SHISHYA PARAMPARA (ILLUMINATED LINEAGE TREE)
              ============================================================ */}
              {detailTab === 'lineage' && (
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="bg-[#231936] p-4 rounded-2xl border-2 border-[#C084FC]/60 text-xs sm:text-sm text-[#EDE9FE] flex items-start gap-3">
                    <span className="font-devanagari text-2xl text-[#FDE047] font-bold shrink-0">गुरु</span>
                    <p>
                      <strong className="text-[#FDE68A]">Guru–Shishya Parampara:</strong> Indian classical artistry is passed directly from master (<em>Guru</em>) to disciple (<em>Shishya</em>) across generations, preserving distinctive stylistic schools called <em>Gharanas</em> (Hindustani) or <em>Banis</em> (Carnatic).
                    </p>
                  </div>

                  {/* Illuminated Vertical Lineage Architecture */}
                  <div className="flex flex-col items-center space-y-1 py-2">
                    {/* Gharana Origin — Royal Amethyst */}
                    <div className="w-full max-w-md p-4 rounded-2xl bg-[#2E1B3F] border-2 border-[#C084FC]/75 text-center shadow-md">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E9D5FF]">
                        Gharana / Bani Foundation
                      </span>
                      <p className="font-editorial font-bold text-white text-xl mt-0.5">
                        {selectedArtist.gharana}
                      </p>
                      <p className="text-xs text-[#DDD6FE] mt-0.5">{selectedArtist.lineage.roots}</p>
                    </div>

                    {/* Glowing Gold Filament */}
                    <div className="h-7 w-[3px] bg-gradient-to-b from-[#C084FC] to-[#FBBF24]" />

                    {/* Guru — Marigold Gold */}
                    {(() => {
                      const linkedGuru = findLinkedMusician(selectedArtist.lineage.guru);
                      return (
                        <div className="w-full max-w-md p-4 rounded-2xl bg-[#3D260C] border-2 border-[#FBBF24] text-center shadow-[0_0_25px_rgba(251,191,36,0.28)]">
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FDE68A]">
                            Guru (Master Mentor)
                          </span>
                          <p className="font-editorial font-bold text-[#FEF08A] text-2xl mt-0.5">
                            {selectedArtist.lineage.guru}
                          </p>
                          {linkedGuru && (
                            <button
                              onClick={() => {
                                setSelectedArtistId(linkedGuru.id);
                                setDetailTab('overview');
                              }}
                              className="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] text-[#120C0A] border border-[#FEF08A] text-xs font-bold transition cursor-pointer"
                            >
                              Explore {linkedGuru.name} →
                            </button>
                          )}
                        </div>
                      );
                    })()}

                    <div className="h-7 w-[3px] bg-gradient-to-b from-[#FBBF24] to-[#FB7185]" />

                    {/* Featured Maestro Medallion Card — Sindoor Crimson & Saffron */}
                    <div className="w-full max-w-md p-4 rounded-2xl bg-gradient-to-r from-[#BE123C] via-[#C2410C] to-[#9A3412] border-2 border-[#FDE047] text-center shadow-[0_10px_30px_rgba(225,29,72,0.45)]">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FEF08A]">
                        Featured Maestro
                      </span>
                      <p className="font-editorial font-bold text-white text-2xl mt-0.5">
                        {selectedArtist.name}
                      </p>
                      <p className="text-xs text-amber-100">{selectedArtist.instrument}</p>
                    </div>

                    <div className="h-7 w-[3px] bg-gradient-to-b from-[#FDE047] to-[#2DD4BF]" />

                    {/* Gurubhais & Disciples */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full pt-1">
                      <div className="p-4 rounded-2xl bg-[#1C1B3A] border-2 border-[#818CF8]/75 shadow-md">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C7D2FE] block mb-2.5">
                          Gurubhais (Fellow Disciples)
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedArtist.lineage.gurubhais.map((gb, i) => {
                            const linked = findLinkedMusician(gb);
                            return linked ? (
                              <button
                                key={i}
                                onClick={() => {
                                  setSelectedArtistId(linked.id);
                                  setDetailTab('overview');
                                }}
                                className="px-3 py-1 rounded-xl bg-[#312E81] hover:bg-[#818CF8] text-[#EEF2FF] hover:text-[#1E1B4B] border border-[#A5B4FC]/80 text-xs font-semibold transition cursor-pointer"
                              >
                                {gb} →
                              </button>
                            ) : (
                              <span
                                key={i}
                                className="px-3 py-1 rounded-xl bg-[#272452] border border-[#818CF8]/55 text-xs font-medium text-[#E0E7FF]"
                              >
                                {gb}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#0F2E2D] border-2 border-[#2DD4BF]/75 shadow-md">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#99F6E4] block mb-2.5">
                          Shishyas (Disciples &amp; Torchbearers)
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedArtist.lineage.disciples.map((disc, i) => {
                            const linked = findLinkedMusician(disc);
                            return linked ? (
                              <button
                                key={i}
                                onClick={() => {
                                  setSelectedArtistId(linked.id);
                                  setDetailTab('overview');
                                }}
                                className="px-3 py-1 rounded-xl bg-[#115E59] hover:bg-[#5EEAD4] text-teal-50 hover:text-[#042F2E] border border-[#5EEAD4]/80 text-xs font-semibold transition cursor-pointer"
                              >
                                {disc} →
                              </button>
                            ) : (
                              <span
                                key={i}
                                className="px-3 py-1 rounded-xl bg-[#133A38] border border-[#2DD4BF]/55 text-xs font-semibold text-teal-100"
                              >
                                {disc}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================
                  TAB 3: CURATED RECITALS & GUIDED LISTENING
              ============================================================ */}
              {detailTab === 'studio' && (
                <div className="p-6 sm:p-8 space-y-8">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-[#2A1812] to-[#1A1A36] border border-[#F59E0B]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs sm:text-sm text-[#FEF3C7]">
                      <span className="font-bold text-[#FDE047]">Practice these recitals:</span> Open{" "}
                      <strong>{selectedArtist.signatureRaga.name}</strong> &amp;{" "}
                      <strong>{selectedArtist.signatureTaal.name}</strong> in the Raga &amp; Taal Lab.
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenStudioForArtist(selectedArtist)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] text-xs font-bold shadow-sm hover:brightness-110 transition shrink-0 cursor-pointer"
                    >
                      <Music className="w-3.5 h-3.5" aria-hidden="true" />
                      Open in Raga &amp; Taal Lab
                    </button>
                  </div>

                  {/* 3. Curated Iconic Performances & Guided Listening — Ruby Maroon */}
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-editorial text-2xl font-bold text-[#FFE4E6] flex items-center gap-2">
                        <Volume2 className="w-5 h-5 text-[#FB7185]" />
                        Curated Recitals &amp; Guided Listening Notes
                      </h3>
                      {!isOnline && (
                        <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-amber-900/80 text-amber-100 border border-amber-400/70 font-medium">
                          <WifiOff className="w-3.5 h-3.5" />
                          Offline — Sound Lab works offline; YouTube links need internet
                        </span>
                      )}
                    </div>
                    <div className="space-y-3">
                      {selectedArtist.listeningGuides.map((rec, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 rounded-2xl bg-[#311621] border-2 border-[#FB7185]/60 hover:border-[#FDE047] transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md"
                        >
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-sm sm:text-base text-white">{rec.title}</span>
                              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#4C1D30] text-[#FDE68A] border border-[#FDA4AF]/60 font-medium">
                                {rec.duration}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-[#FFE4E6] leading-relaxed">
                              <strong className="text-[#FDE047]">What to Listen For:</strong> {rec.focus}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {!isOnline && (
                              <button
                                type="button"
                                onClick={() => handleCopySearchQuery(rec.searchQuery)}
                                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#4C1D30] hover:bg-[#5E243B] text-[#FEF3C7] border border-[#FDA4AF]/60 text-xs font-semibold transition cursor-pointer"
                                title="Copy search query for later when back online"
                              >
                                {copiedQuery === rec.searchQuery ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    Copy Query
                                  </>
                                )}
                              </button>
                            )}
                            <a
                              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                                rec.searchQuery
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-sm shrink-0 ${
                                isOnline
                                  ? 'bg-[#BE123C] hover:bg-[#9F1239] text-white border border-[#FDA4AF]/60'
                                  : 'bg-[#42202E] text-[#FFE4E6] border border-[#FDA4AF]/50 hover:text-white'
                              }`}
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              {isOnline ? 'Listen on YouTube' : 'YouTube (Online)'}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
        </>
      )}


      {/* ====================================================================
          MODE 2: INDEPENDENT RAGA & TAAL EXPLORER LAB
      ==================================================================== */}
      {activeMode === 'studio' && (
        <main
          id="main-content"
          tabIndex={-1}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-ui outline-none"
        >
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
              Interactive Sound Studio
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FDF6EA]">
              Raga &amp; Taal Explorers
            </h2>
            <p className="text-sm text-[#DFCBB5] leading-relaxed">
              Explore melodic scales (<em>Aroha</em>, <em>Avaroha</em> &amp; <em>Pakad</em>) and rhythmic cycles (<em>Avartan</em> &amp; two-hand <em>Kriya</em>) independently of individual artists—mix any raga, instrument timbre, and taal cycle freely.
            </p>
          </div>

          {/* Sub-tabs: separate Ragas and Talas experiences */}
          <div
            role="tablist"
            aria-label="Raga and Taal Lab views"
            className="inline-flex flex-wrap items-center gap-2 bg-[#1E162B] p-1.5 rounded-2xl border border-[#C084FC]/45 shadow-md"
          >
            <button
              id="studio-tab-raga"
              type="button"
              role="tab"
              aria-selected={studioSubTab === 'raga'}
              aria-controls="studio-panel-raga"
              onClick={() => setStudioSubTab('raga')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                studioSubTab === 'raga'
                  ? 'bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] shadow-[0_2px_14px_rgba(251,191,36,0.45)]'
                  : 'text-[#EDE9FE] hover:text-white hover:bg-[#312445]'
              }`}
            >
              <Music className="w-4 h-4" aria-hidden="true" />
              <span>Ragas</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                  studioSubTab === 'raga'
                    ? 'bg-[#120C0A]/15 text-[#120C0A]'
                    : 'bg-[#3B2C52] text-[#FDE68A]'
                }`}
              >
                {ragaCatalog.length}
              </span>
            </button>

            <button
              id="studio-tab-taal"
              type="button"
              role="tab"
              aria-selected={studioSubTab === 'taal'}
              aria-controls="studio-panel-taal"
              onClick={() => setStudioSubTab('taal')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                studioSubTab === 'taal'
                  ? 'bg-gradient-to-r from-[#2DD4BF] to-[#818CF8] text-[#0B1026] shadow-[0_2px_14px_rgba(45,212,191,0.4)]'
                  : 'text-[#EDE9FE] hover:text-white hover:bg-[#312445]'
              }`}
            >
              <Disc className="w-4 h-4" aria-hidden="true" />
              <span>Talas</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                  studioSubTab === 'taal'
                    ? 'bg-[#0B1026]/15 text-[#0B1026]'
                    : 'bg-[#272343] text-[#99F6E4]'
                }`}
              >
                {taalCatalog.length}
              </span>
            </button>
          </div>

          {studioSubTab === 'raga' && (
            <div
              id="studio-panel-raga"
              role="tabpanel"
              aria-labelledby="studio-tab-raga"
              className="space-y-6"
            >
              {/* Raga Selector Bar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl bg-[#1C1626]/95 border-2 border-[#F59E0B]/50 p-4 sm:p-5 shadow-lg">
                <div className="space-y-1.5">
                  <label
                    htmlFor="studio-raga-select"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#FDBA74]"
                  >
                    Choose Raga ({ragaCatalog.length})
                  </label>
                  <select
                    id="studio-raga-select"
                    value={activeRaga.name}
                    onChange={(e) => {
                      clearArohaTimeouts();
                      setSelectedRagaName(e.target.value);
                      const found = ragaCatalog.find((entry) => entry.raga.name === e.target.value);
                      if (found) setStudioTimbre(found.defaultTimbre === 'vocal' ? 'sitar' : found.defaultTimbre);
                    }}
                    className="w-full rounded-xl bg-[#2A1812] border border-[#F59E0B]/70 px-3 py-2.5 text-sm font-semibold text-[#FDF6EA] cursor-pointer"
                  >
                    {ragaCatalog.map((entry) => (
                      <option key={entry.raga.name} value={entry.raga.name}>
                        {entry.raga.name} — {entry.raga.thaat}
                      </option>
                    ))}
                  </select>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {activeRagaEntry.artists.length > 0 ? (
                      <>
                        <span className="text-[10px] text-[#E5D3BD]">Featured by:</span>
                        {activeRagaEntry.artists.slice(0, 3).map((artist) => (
                          <button
                            key={artist.id}
                            type="button"
                            onClick={() => handleOpenArtistDossier(artist.id)}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-[#3A2112] hover:bg-[#5C2C10] text-[#FDE68A] border border-[#F59E0B]/55 transition cursor-pointer"
                          >
                            {artist.name}
                          </button>
                        ))}
                        {activeRagaEntry.artists.length > 3 && (
                          <span className="text-[10px] text-[#DFCBB5]">
                            +{activeRagaEntry.artists.length - 3} more
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#3A2112]/70 text-[#FDE68A]/90 border border-[#F59E0B]/40">
                        Essential classical repertoire
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="studio-timbre-select"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#FDE047]"
                  >
                    Instrument Voice
                  </label>
                  <select
                    id="studio-timbre-select"
                    value={studioTimbre}
                    onChange={(e) => setStudioTimbre(e.target.value)}
                    className="w-full rounded-xl bg-[#2E230E] border border-[#FBBF24]/70 px-3 py-2.5 text-sm font-semibold text-[#FEF3C7] capitalize cursor-pointer"
                  >
                    {[
                      ['sitar', 'Sitar'],
                      ['sarod', 'Sarod'],
                      ['bansuri', 'Bansuri Flute'],
                      ['violin', 'Violin'],
                      ['santoor', 'Santoor'],
                      ['shehnai', 'Shehnai'],
                      ['sarangi', 'Sarangi'],
                      ['percussion', 'Percussion']
                    ].map(([val, label]) => (
                      <option key={val} value={val}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-[#FDE68A]/85 pt-1">
                    Play any raga scale with the timbre of your choice.
                  </p>
                </div>
              </div>

          {/* 1. Swar-Mandal Interactive Raga Scale Explorer — Warm Terracotta & Saffron */}
          <div className="rounded-2xl border-2 border-[#F59E0B]/70 bg-[#2A1812] p-5 sm:p-6 space-y-5 relative overflow-hidden shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FDBA74]">
                    Raga Swar-Mandal Explorer
                  </span>
                  {activeRaga.devanagari && (
                    <span className="font-devanagari text-xs text-[#FDE68A]">
                      ({activeRaga.devanagari})
                    </span>
                  )}
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FDF6EA]">
                  {activeRaga.name}
                </h3>
                <p className="text-xs text-[#FDE68A]/90 mt-0.5">
                  <strong className="text-[#FDE047]">Thaat:</strong> {activeRaga.thaat} •{' '}
                  <strong className="text-[#FDE047]">Prahar (Time):</strong> {activeRaga.timeOfDay}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleToggleTanpura}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    tanpuraActive
                      ? 'bg-[#BE123C] text-white border-[#FDE047]'
                      : 'bg-[#3D2212] text-[#FEF3C7] border-[#F59E0B]/70 hover:bg-[#4F2D18]'
                  }`}
                >
                  <Disc className={`w-4 h-4 ${tanpuraActive ? 'animate-spin' : ''}`} />
                  {tanpuraActive ? 'Stop Tanpura' : 'Tanpura Drone'}
                </button>

                <button
                  onClick={handlePlayRagaScale}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition shadow-md cursor-pointer ${
                    ragaPlaybackMode === 'full'
                      ? 'bg-[#BE123C] text-white border border-[#FDE047]'
                      : 'bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] hover:brightness-110'
                  }`}
                >
                  {ragaPlaybackMode === 'full' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {ragaPlaybackMode === 'full' ? 'Stop Scale' : 'Play Aroha & Avaroha'}
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#FEF3C7] bg-[#1D120D] p-3.5 rounded-xl border border-[#F59E0B]/50">
              <strong className="text-[#FDE047]">Rasa &amp; Structure:</strong> {activeRaga.mood}.{' '}
              {activeRaga.notesExplanation}
            </p>

            {/* Dual-Path Legend & Live Direction Summary */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-xs font-semibold text-[#FDE68A] mr-1">
                  Tap any Swar to pluck ({studioTimbre}):
                </span>
                {ragaMeta.isAsymmetric ? (
                  <>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#431F12] text-[#FEF08A] border border-[#F59E0B]/70 font-semibold">
                      {ragaMeta.isVakra ? 'Vakra / Asymmetric Path' : 'Asymmetric Path'}
                    </span>
                    {ragaMeta.arohaOnly.length > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#7C2D12] text-orange-100 border border-[#FB923C]/80 font-semibold">
                        ↑ Ascent only: {ragaMeta.arohaOnly.join(', ')}
                      </span>
                    )}
                    {ragaMeta.avarohaOnly.length > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#115E59] text-teal-100 border border-[#2DD4BF]/80 font-semibold">
                        ↓ Descent only: {ragaMeta.avarohaOnly.join(', ')}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#3A2112] text-[#FDE68A] border border-[#F59E0B]/55 font-medium">
                    Symmetric Scale (Same swaras ↑ &amp; ↓)
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {activeSwarStep && ragaPlaybackMode && (
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      activeSwarStep.phase === 'avaroha'
                        ? 'bg-[#115E59] text-teal-100 border-[#2DD4BF]'
                        : 'bg-[#78350F] text-[#FEF08A] border-[#FBBF24]'
                    }`}
                  >
                    {activeSwarStep.phase === 'aroha'
                      ? 'Playing ↑ Aroha'
                      : activeSwarStep.phase === 'avaroha'
                        ? 'Playing ↓ Avaroha'
                        : 'Playing ♪ Pakad'}
                  </span>
                )}
                <span className="text-[11px] text-[#E5D3BD]">
                  Lowercase = Komal • M = Tivra Ma
                </span>
              </div>
            </div>

            {/* ROW 1: AROHA (ASCENDING PATH ↑) — Bright Kesar Saffron */}
            <div
              className={`rounded-2xl p-3.5 sm:p-4 border-2 transition-colors ${
                activeSwarStep?.phase === 'aroha'
                  ? 'bg-[#4C240E] border-[#FDE047] shadow-[0_0_24px_rgba(249,115,22,0.3)]'
                  : 'bg-[#3A1E0E] border-[#FB923C]/75'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#EA580C] border border-[#FEF08A]/80 text-white text-xs font-extrabold">
                    ↑
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FED7AA]">
                      Aroha (Ascending)
                    </span>
                    <span className="text-[11px] text-[#FDE68A]/90 ml-2">
                      {activeRaga.aroha.length} swaras
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePlayArohaOnly}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                    ragaPlaybackMode === 'aroha'
                      ? 'bg-[#BE123C] text-white border-[#FDE047]'
                      : 'bg-[#5C2C10] hover:bg-[#7C3B14] text-[#FEF3C7] border-[#FB923C]/80'
                  }`}
                >
                  {ragaPlaybackMode === 'aroha' ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {ragaPlaybackMode === 'aroha' ? 'Stop ↑' : 'Play ↑'}
                </button>
              </div>

              <div className={`grid gap-2 ${getSwarGridClass(activeRaga.aroha.length)}`}>
                {activeRaga.aroha.map((swar, idx) => {
                  const isLit = activeSwarStep?.phase === 'aroha' && activeSwarStep.index === idx;
                  const isArohaOnly = ragaMeta.arohaOnlySet.has(swar);
                  const octave = ragaMeta.arohaOctaves[idx] ?? 1;
                  const isMandra = octave < 1;
                  const isDense = activeRaga.aroha.length >= 9;
                  return (
                    <button
                      key={`aroha-${swar}-${idx}`}
                      type="button"
                      onClick={() => handleTapSwar('aroha', idx, swar, octave)}
                      className={`relative rounded-2xl border-2 text-center transition-all transform active:scale-95 cursor-pointer ${
                        isDense ? 'py-2.5 px-1' : 'py-3 px-1.5'
                      } ${
                        isLit
                          ? 'bg-gradient-to-b from-[#FEF08A] to-[#F97316] text-[#120C0A] border-white shadow-[0_0_22px_rgba(249,115,22,0.8)] scale-105 z-10'
                          : isArohaOnly
                            ? 'bg-[#5C290F] hover:bg-[#733312] text-white border-[#FDBA74]'
                            : 'bg-[#29150A] hover:bg-[#3A1E0E] text-[#FDF6EA] border-[#FB923C]/55'
                      }`}
                    >
                      {(isArohaOnly || isMandra) && (
                        <span
                          className={`block text-[9px] font-bold uppercase tracking-wider mb-0.5 ${
                            isLit
                              ? 'text-[#78350F]'
                              : isArohaOnly
                                ? 'text-[#FDE047]'
                                : 'text-[#FED7AA]'
                          }`}
                        >
                          {isArohaOnly ? '↑ only' : 'Mandra'}
                        </span>
                      )}
                      <div
                        className={`font-devanagari text-xs font-bold ${
                          isLit ? 'text-[#78350F]' : 'text-[#FDE047]'
                        }`}
                      >
                        {SWAR_DEVANAGARI[swar] || ''}
                      </div>
                      <div className={`${isDense ? 'text-base' : 'text-lg'} font-extrabold leading-tight`}>
                        {swar}
                      </div>
                      <div
                        className={`text-[10px] truncate mt-0.5 ${
                          isLit ? 'text-[#120C0A] font-semibold' : 'text-[#FED7AA]'
                        }`}
                      >
                        {isMandra ? `Lower ${swar}` : SWAR_NAMES[swar] || swar}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ROW 2: AVAROHA (DESCENDING PATH ↓) — Bright Peacock Teal */}
            <div
              className={`rounded-2xl p-3.5 sm:p-4 border-2 transition-colors ${
                activeSwarStep?.phase === 'avaroha'
                  ? 'bg-[#114240] border-[#5EEAD4] shadow-[0_0_24px_rgba(45,212,191,0.3)]'
                  : 'bg-[#0F2E2D] border-[#2DD4BF]/75'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#0D9488] border border-[#99F6E4]/80 text-white text-xs font-extrabold">
                    ↓
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#99F6E4]">
                      Avaroha (Descending)
                    </span>
                    <span className="text-[11px] text-[#CCFBF1]/90 ml-2">
                      {activeRaga.avaroha.length} swaras
                      {ragaMeta.isVakra ? ' • Vakra turns' : ''}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePlayAvarohaOnly}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                    ragaPlaybackMode === 'avaroha'
                      ? 'bg-[#0F766E] text-white border-[#99F6E4]'
                      : 'bg-[#134E4A] hover:bg-[#115E59] text-teal-100 border-[#2DD4BF]/80'
                  }`}
                >
                  {ragaPlaybackMode === 'avaroha' ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {ragaPlaybackMode === 'avaroha' ? 'Stop ↓' : 'Play ↓'}
                </button>
              </div>

              <div className={`grid gap-2 ${getSwarGridClass(activeRaga.avaroha.length)}`}>
                {activeRaga.avaroha.map((swar, idx) => {
                  const isLit = activeSwarStep?.phase === 'avaroha' && activeSwarStep.index === idx;
                  const isAvarohaOnly = ragaMeta.avarohaOnlySet.has(swar);
                  const octave = ragaMeta.avarohaOctaves[idx] ?? 1;
                  const isDense = activeRaga.avaroha.length >= 9;
                  return (
                    <button
                      key={`avaroha-${swar}-${idx}`}
                      type="button"
                      onClick={() => handleTapSwar('avaroha', idx, swar, octave)}
                      className={`relative rounded-2xl border-2 text-center transition-all transform active:scale-95 cursor-pointer ${
                        isDense ? 'py-2.5 px-1' : 'py-3 px-1.5'
                      } ${
                        isLit
                          ? 'bg-gradient-to-b from-[#99F6E4] via-[#FEF08A] to-[#F97316] text-[#120C0A] border-white shadow-[0_0_22px_rgba(45,212,191,0.75)] scale-105 z-10'
                          : isAvarohaOnly
                            ? 'bg-[#115E59] hover:bg-[#0F766E] text-white border-[#5EEAD4] shadow-[inset_0_0_12px_rgba(94,234,212,0.2)]'
                            : 'bg-[#092120] hover:bg-[#103332] text-[#ECFEFF] border-[#2DD4BF]/55'
                      }`}
                    >
                      {isAvarohaOnly && (
                        <span
                          className={`block text-[9px] font-bold uppercase tracking-wider mb-0.5 ${
                            isLit ? 'text-[#042F2E]' : 'text-[#5EEAD4]'
                          }`}
                        >
                          ↓ only
                        </span>
                      )}
                      <div
                        className={`font-devanagari text-xs font-bold ${
                          isLit
                            ? 'text-[#042F2E]'
                            : isAvarohaOnly
                              ? 'text-[#99F6E4]'
                              : 'text-[#5EEAD4]'
                        }`}
                      >
                        {SWAR_DEVANAGARI[swar] || ''}
                      </div>
                      <div className={`${isDense ? 'text-base' : 'text-lg'} font-extrabold leading-tight`}>
                        {swar}
                      </div>
                      <div
                        className={`text-[10px] truncate mt-0.5 ${
                          isLit
                            ? 'text-[#120C0A] font-semibold'
                            : isAvarohaOnly
                              ? 'text-[#CCFBF1]'
                              : 'text-[#99F6E4]/90'
                        }`}
                      >
                        {SWAR_NAMES[swar] || swar}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ROW 3: PAKAD CATCHPHRASE (PLAYABLE PHRASE) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-bold text-[#FDE047]">
                Pakad (Signature Phrase):
              </span>
              <button
                type="button"
                onClick={handlePlayPakad}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                  ragaPlaybackMode === 'pakad'
                    ? 'bg-[#BE123C] text-white border-[#FDE047]'
                    : 'bg-[#45210C] hover:bg-[#F59E0B] text-[#FEF08A] hover:text-[#120C0A] border-[#FBBF24]/80'
                }`}
              >
                {ragaPlaybackMode === 'pakad' ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {ragaPlaybackMode === 'pakad' ? 'Stop' : 'Play Pakad'}
              </button>
              {activeRaga.pakad.map((swar, i) => {
                const isLit = activeSwarStep?.phase === 'pakad' && activeSwarStep.index === i;
                const octave = ragaMeta.pakadOctaves[i] ?? 1;
                return (
                  <button
                    key={`pakad-${swar}-${i}`}
                    type="button"
                    onClick={() => handleTapSwar('pakad', i, swar, octave)}
                    title={octave < 1 ? `${SWAR_NAMES[swar] || swar} (Mandra / Lower Octave)` : SWAR_NAMES[swar] || swar}
                    className={`px-3 py-1 rounded-xl border-2 font-bold text-xs transition cursor-pointer ${
                      isLit
                        ? 'bg-gradient-to-b from-[#FEF08A] to-[#F97316] text-[#120C0A] border-white shadow-[0_0_14px_rgba(249,115,22,0.75)] scale-110'
                        : 'bg-[#3D2212] hover:bg-[#F97316] hover:text-[#120C0A] text-[#FEF3C7] border-[#F59E0B]/70'
                    }`}
                  >
                    {octave < 1 ? `${swar}̣` : swar}
                  </button>
                );
              })}
            </div>
            {/* ROW 4: CLASSIC VOCAL & BANSURI PERFORMANCES ON YOUTUBE MUSIC */}
            <div className="pt-4 border-t border-[#F59E0B]/35 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-editorial text-xl font-bold text-[#FFE4E6] flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-[#FB7185]" aria-hidden="true" />
                  Classic Performances — Voice &amp; Bansuri
                </h4>
                {!isOnline && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded-full bg-amber-900/80 text-amber-100 border border-amber-400/70 font-medium">
                    <WifiOff className="w-3 h-3" aria-hidden="true" />
                    Offline — copy query for later
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {getRagaPerformancePicks(activeRaga.name).map((pick) => {
                  const isVocal = pick.medium === 'Vocal';
                  const ytMusicUrl = `https://music.youtube.com/search?q=${encodeURIComponent(
                    pick.searchQuery
                  )}`;
                  return (
                    <div
                      key={`${activeRaga.name}-${pick.medium}`}
                      className={`p-4 rounded-2xl border-2 flex flex-col justify-between gap-3 shadow-md transition ${
                        isVocal
                          ? 'bg-[#311621] border-[#FB7185]/60 hover:border-[#FDE047]'
                          : 'bg-[#0F2E2D] border-[#2DD4BF]/60 hover:border-[#FDE047]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                              isVocal
                                ? 'bg-[#4C1D30] text-[#FFE4E6] border-[#FDA4AF]/60'
                                : 'bg-[#115E59] text-[#CCFBF1] border-[#5EEAD4]/60'
                            }`}
                          >
                            {isVocal ? 'Voice' : 'Bansuri'}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-white">
                            {pick.artist}
                          </span>
                        </div>
                        <p
                          className={`text-xs leading-relaxed ${
                            isVocal ? 'text-[#FFE4E6]/90' : 'text-[#CCFBF1]/90'
                          }`}
                        >
                          {pick.focus}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {!isOnline && (
                          <button
                            type="button"
                            onClick={() => handleCopySearchQuery(pick.searchQuery)}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1C1626] hover:bg-[#2C223B] text-[#FEF3C7] border border-[#F59E0B]/55 text-xs font-semibold transition cursor-pointer"
                            title="Copy search query for later when back online"
                          >
                            {copiedQuery === pick.searchQuery ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                Copy Query
                              </>
                            )}
                          </button>
                        )}
                        <a
                          href={ytMusicUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-sm shrink-0 ${
                            isOnline
                              ? 'bg-[#BE123C] hover:bg-[#9F1239] text-white border border-[#FDA4AF]/60'
                              : 'bg-[#42202E] text-[#FFE4E6] border border-[#FDA4AF]/50 hover:text-white'
                          }`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          {isOnline ? 'YouTube Music' : 'YouTube Music (Online)'}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
            </div>
          )}

          {studioSubTab === 'taal' && (
            <div
              id="studio-panel-taal"
              role="tabpanel"
              aria-labelledby="studio-tab-taal"
              className="space-y-6"
            >
              {/* Taal Selector Bar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl bg-[#16182F]/95 border-2 border-[#818CF8]/55 p-4 sm:p-5 shadow-lg">
                <div className="space-y-1.5">
                  <label
                    htmlFor="studio-taal-select"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#5EEAD4]"
                  >
                    Choose Taal ({taalCatalog.length})
                  </label>
                  <select
                    id="studio-taal-select"
                    value={activeTaal.name}
                    onChange={(e) => {
                      stopTaalPlayback();
                      setSelectedTaalName(e.target.value);
                    }}
                    className="w-full rounded-xl bg-[#1A1A36] border border-[#818CF8]/75 px-3 py-2.5 text-sm font-semibold text-[#E0E7FF] cursor-pointer"
                  >
                    {taalCatalog.map((entry) => (
                      <option key={entry.taal.name} value={entry.taal.name}>
                        {entry.taal.name} ({entry.taal.bols.length} matras)
                      </option>
                    ))}
                  </select>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {activeTaalEntry.artists.length > 0 ? (
                      <>
                        <span className="text-[10px] text-[#C7D2FE]">Featured by:</span>
                        {activeTaalEntry.artists.slice(0, 3).map((artist) => (
                          <button
                            key={artist.id}
                            type="button"
                            onClick={() => handleOpenArtistDossier(artist.id)}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-[#272343] hover:bg-[#37306B] text-[#E0E7FF] border border-[#818CF8]/60 transition cursor-pointer"
                          >
                            {artist.name}
                          </button>
                        ))}
                        {activeTaalEntry.artists.length > 3 && (
                          <span className="text-[10px] text-[#C7D2FE]">
                            +{activeTaalEntry.artists.length - 3} more
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#272343]/70 text-[#E0E7FF]/90 border border-[#818CF8]/45">
                        Essential classical repertoire
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-2 rounded-xl bg-[#132638]/80 border border-[#38BDF8]/40 px-4 py-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-[#BAE6FD]">
                      Cycle Structure
                    </span>
                    <span className="font-mono font-bold text-[#FEF08A]">
                      {activeTaal.bols.length} matras
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Divisions (Vibhags): <span className="text-[#5EEAD4]">{activeTaal.divisions}</span>
                  </p>
                  <p className="text-[11px] text-[#BAE6FD]/85">
                    Tap any beat on the wheel or press Spin to animate the two-hand Kriya guide.
                  </p>
                </div>
              </div>

          {/* 2. Circular Taal Avartan Wheel + Tabla Bol Synthesizer — Deep Royal Indigo */}
          <div className="rounded-2xl border-2 border-[#818CF8]/75 bg-[#1A1A36] p-5 sm:p-6 space-y-5 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5EEAD4]">
                  Cyclical Rhythm (Taal Avartan)
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
                  {activeTaal.name}
                </h3>
                <p className="text-xs text-[#C7D2FE] mt-0.5">
                  <strong className="text-[#5EEAD4]">Divisions:</strong> {activeTaal.divisions} •{' '}
                  <strong className="text-[#5EEAD4]">Cycle:</strong> {activeTaal.bols.length} matras
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleTanpura}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    tanpuraActive
                      ? 'bg-[#BE123C] text-white border-[#FDE047]'
                      : 'bg-[#272343] text-[#E0E7FF] border-[#818CF8]/70 hover:bg-[#37306B]'
                  }`}
                >
                  <Disc className={`w-4 h-4 ${tanpuraActive ? 'animate-spin' : ''}`} aria-hidden="true" />
                  {tanpuraActive ? 'Stop Tanpura' : 'Tanpura Drone'}
                </button>

                <button
                  type="button"
                  aria-pressed={taalPlaying}
                  onClick={toggleTaalPlayback}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition shadow-md cursor-pointer ${
                    taalPlaying
                      ? 'bg-[#BE123C] text-white border border-[#FDE047]'
                      : 'bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] hover:brightness-110'
                  }`}
                >
                  {taalPlaying ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
                  {taalPlaying ? 'Stop Cycle' : 'Spin Taal Wheel'}
                </button>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-6">
              {/* Left: Interactive Circular Wheel */}
              <div className="shrink-0 w-full lg:w-auto">
                <TaalAvartanWheel
                  taal={activeTaal}
                  kriyaSteps={kriyaSteps}
                  currentBeatIndex={currentBeatIndex}
                  onSelectBeat={(idx, bol) => {
                    setCurrentBeatIndex(idx);
                    audioEngine.playTablaBol(bol);
                  }}
                />
              </div>

              {/* Right: Taal Controls & Legend */}
              <div className="flex-1 space-y-4 w-full min-w-0">
                <p className="text-xs text-[#E0E7FF] leading-relaxed">
                  In Indian classical music, rhythm moves in a closed circle (<em>Avartan</em>) rather than a linear bar. Tap any beat around the wheel, follow the <strong>Kriya</strong> hand-counting guide below, or press <strong>Spin Taal Wheel</strong> above.
                </p>

                {/* Legend Badges */}
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-lg bg-[#9F1239] border border-[#FDE047] text-white font-semibold">
                    X = Sam (Beat 1 • Clap)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#78350F] border border-[#FBBF24] text-[#FEF3C7] font-semibold">
                    Tali = Clap Accent
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#0F4C4A] border border-[#2DD4BF] text-[#CCFBF1] font-semibold">
                    0 = Khali (Palm-Up Wave)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#272343] border border-[#A5B4FC] text-[#E0E7FF] font-semibold">
                    · = Silent Finger Count
                  </span>
                </div>

                {/* Interactive Kriya (Hand-Counting) Guide */}
                <div className="p-3.5 rounded-2xl bg-[#132638] border-2 border-[#38BDF8]/65 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#BAE6FD]">
                      Kriya — How to Count on Your Hand
                    </span>
                    {currentBeatIndex >= 0 && kriyaSteps[currentBeatIndex] && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F97316] text-[#120C0A] border border-[#FEF08A] text-[11px] font-extrabold">
                        <span aria-hidden="true">{kriyaSteps[currentBeatIndex].emoji}</span>
                        <span>
                          Beat {kriyaSteps[currentBeatIndex].beat}: {kriyaSteps[currentBeatIndex].label}
                        </span>
                      </span>
                    )}
                  </div>
                  <KriyaHandAnimation
                    pose={getKriyaPoseForStep(kriyaSteps, currentBeatIndex)}
                    activeStep={
                      currentBeatIndex >= 0 ? kriyaSteps[currentBeatIndex] ?? null : null
                    }
                    totalBeats={kriyaSteps.length}
                    activeBol={
                      currentBeatIndex >= 0
                        ? activeTaal.bols[currentBeatIndex] ?? null
                        : null
                    }
                    beatKey={currentBeatIndex}
                  />
                  <div
                    role="group"
                    aria-label={`Kriya hand-counting sequence for ${activeTaal.name}`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {kriyaSteps.map((step, idx) => {
                      const bol = activeTaal.bols[idx];
                      const isActive = currentBeatIndex === idx;
                      let chipClass =
                        'bg-[#1D2D44] border-[#818CF8]/55 text-[#E0E7FF] hover:border-[#FDE047]';
                      if (isActive) {
                        chipClass =
                          'bg-gradient-to-b from-[#FEF08A] to-[#F97316] border-white text-[#120C0A] font-extrabold shadow-[0_0_12px_rgba(249,115,22,0.65)] scale-105';
                      } else if (step.isSam) {
                        chipClass =
                          'bg-[#881337] border-[#FDE047]/80 text-white hover:border-white';
                      } else if (step.isKhali) {
                        chipClass =
                          'bg-[#0F4C4A] border-[#2DD4BF]/80 text-[#CCFBF1] hover:border-white';
                      } else if (step.isTali) {
                        chipClass =
                          'bg-[#78350F] border-[#FBBF24]/80 text-[#FEF3C7] hover:border-white';
                      }
                      return (
                        <button
                          key={`kriya-${idx}`}
                          type="button"
                          aria-pressed={isActive}
                          aria-label={`Beat ${step.beat}, ${bol}: ${step.detail}`}
                          onClick={() => {
                            setCurrentBeatIndex(idx);
                            audioEngine.playTablaBol(bol);
                          }}
                          className={`inline-flex flex-col items-center px-2.5 py-1.5 rounded-xl border text-[10px] leading-tight transition active:scale-95 cursor-pointer min-w-[54px] ${chipClass}`}
                        >
                          <span className="font-mono font-bold opacity-90">
                            {step.beat} · {bol}
                          </span>
                          <span className="font-bold mt-0.5 whitespace-nowrap">
                            <span aria-hidden="true" className="mr-0.5">
                              {step.emoji === '·' ? '' : step.emoji}
                            </span>
                            {step.gesture === 'count' ? 'Count' : step.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Bol Sound Guide — Royal Magenta-Plum */}
                <div className="p-3.5 rounded-2xl bg-[#2D1933] border-2 border-[#E879F9]/60 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5D0FE] block">
                    Tap to Compare Distinct Bol Sounds
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(new Set(activeTaal.bols)).map((bol) => {
                      const desc = BOL_SOUND_GUIDE[bol] || 'Percussion stroke';
                      return (
                        <button
                          key={bol}
                          type="button"
                          onClick={() => audioEngine.playTablaBol(bol)}
                          aria-label={`Play ${bol} sound: ${desc}`}
                          className="inline-flex flex-col items-start px-3 py-2 rounded-xl bg-[#40234A] hover:bg-[#522D5E] border border-[#E879F9]/65 hover:border-[#FDE047] text-left transition active:scale-95 cursor-pointer"
                        >
                          <span className="text-xs font-extrabold text-[#FEF08A] leading-tight">
                            {bol}
                          </span>
                          <span className="text-[10px] text-[#F5D0FE] leading-tight mt-0.5">
                            {desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Laya (Tempo) Control — Brass Gold */}
                <div className="p-3.5 rounded-2xl bg-[#2E230E] border-2 border-[#FBBF24]/70 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs text-[#FEF3C7] w-full sm:w-auto">
                    <label htmlFor="taal-tempo-slider" className="font-semibold whitespace-nowrap">
                      Laya (Tempo):
                    </label>
                    <input
                      id="taal-tempo-slider"
                      type="range"
                      min="65"
                      max="180"
                      value={taalTempo}
                      aria-valuetext={`${taalTempo} beats per minute`}
                      onChange={(e) => setTaalTempo(Number(e.target.value))}
                      className="flex-1 sm:w-44 accent-[#FBBF24] cursor-pointer"
                    />
                    <span className="font-mono font-bold text-[#FDE047] min-w-[54px] text-right">
                      {taalTempo} BPM
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
            </div>
          )}
        </main>
      )}

      {/* ====================================================================
          MODE 3: PARAMPARA & GHARANAS ATLAS
      ==================================================================== */}
      {activeMode === 'lineage' && (
        <main
          id="main-content"
          tabIndex={-1}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-ui outline-none"
        >
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">
              Architectural Foundations
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FDF6EA]">
              Classical Gharanas, Folk Roots, Stage &amp; Cinema Lineages
            </h2>
            <p className="text-sm text-[#E2E8F0] leading-relaxed">
              Indian musical heritage rests on <strong className="text-[#FDE047]">Raga</strong> (melodic personality) and <strong className="text-[#5EEAD4]">Tala</strong> (cyclical rhythm). Explore how North Indian <em>Gharanas</em>, South Indian <em>Banis</em>, devotional folklore, musical theatre, and golden-era cinema shaped each maestro.
            </p>
          </div>

          {/* Hindustani vs Carnatic Dual Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#3A1E0E] rounded-3xl p-6 sm:p-7 border-2 border-[#FB923C]/75 shadow-lg space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl font-bold text-[#FEF3C7]">
                  Hindustani Classical (North)
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#C2410C] text-white border border-[#FDBA74] text-xs font-bold">
                  Improvisation-Centric
                </span>
              </div>
              <p className="text-sm text-[#FFEDD5] leading-relaxed">
                Evolved across Northern India from Vedic chants, temple Dhrupad, and medieval courts. Recitals typically unfold from an unhurried, unaccompanied <strong>Alap</strong> into rhythmic Khayal or Gat compositions.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#FEF3C7]">
                <li>• <strong className="text-[#FDE047]">Vocal Forms:</strong> Dhrupad, Khayal, Thumri, Tappa</li>
                <li>• <strong className="text-[#FDE047]">Key Instruments:</strong> Sitar, Sarod, Tabla, Bansuri, Santoor</li>
                <li>• <strong className="text-[#FDE047]">Lineage System:</strong> <em>Gharanas</em> (Maihar, Kirana, Gwalior, Punjab)</li>
              </ul>
            </div>

            <div className="bg-[#0F2E2D] rounded-3xl p-6 sm:p-7 border-2 border-[#2DD4BF]/75 shadow-lg space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl font-bold text-[#CCFBF1]">
                  Carnatic Classical (South)
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#0F766E] text-white border border-[#5EEAD4] text-xs font-bold">
                  Composition-Rich
                </span>
              </div>
              <p className="text-sm text-[#CCFBF1] leading-relaxed">
                Rooted in the temples and courts of South India. Anchored by devotional <em>Kritis</em> of the Carnatic Trinity (Tyagaraja, Dikshitar, Syama Sastri), enriched with intricate <strong>Gamakas</strong> and mathematical rhythmic improvisation.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#ECFEFF]">
                <li>• <strong className="text-[#5EEAD4]">Key Forms:</strong> Varnam, Kriti, Ragam-Tanam-Pallavi, Tillana</li>
                <li>• <strong className="text-[#5EEAD4]">Key Instruments:</strong> Carnatic Violin, Saraswati Veena, Mridangam, Venu</li>
                <li>• <strong className="text-[#5EEAD4]">Lineage System:</strong> <em>Shishya Parampara</em> &amp; stylistic <em>Banis</em></li>
              </ul>
            </div>
          </div>

          {/* Major Gharanas Cards — Cycling Jewel-Tone Surfaces */}
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl font-bold text-[#FDF6EA]">
              Lineages &amp; Gharanas in Your Collection
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {GHARANA_ATLAS.map((gh, idx) => {
                const jewelThemes = [
                  'bg-[#1C1B3A] border-[#818CF8]/70',
                  'bg-[#341621] border-[#FB7185]/65',
                  'bg-[#0F2E2D] border-[#2DD4BF]/70',
                  'bg-[#3A1E0E] border-[#FB923C]/70',
                  'bg-[#2B1A3B] border-[#C084FC]/70',
                  'bg-[#132920] border-[#34D399]/65'
                ];
                const themeClass = jewelThemes[idx % jewelThemes.length];
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl p-5 border-2 flex flex-col justify-between space-y-4 shadow-md ${themeClass}`}
                  >
                    <div className="space-y-1.5">
                      <h4 className="font-editorial font-bold text-xl text-[#FEF08A]">{gh.name}</h4>
                      <p className="text-xs font-semibold text-[#FDBA74]">{gh.origin}</p>
                      <p className="text-xs sm:text-[13px] text-[#F1F5F9] leading-relaxed pt-1">{gh.hallmark}</p>
                    </div>
                    <div className="pt-3 border-t border-white/20">
                      <span className="text-[10px] font-bold text-[#E2E8F0] uppercase tracking-wider block mb-2">
                        Open Maestro Dossier:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {gh.artists.map((aName) => {
                          const found = musicians.find((m) => m.name === aName);
                          return (
                            <button
                              key={aName}
                              onClick={() => {
                                if (found) {
                                  setSelectedArtistId(found.id);
                                  setActiveMode('learn');
                                  setDetailTab('overview');
                                  setIsMobileDossierOpen(true);
                                }
                              }}
                              className="px-3 py-1 rounded-xl bg-black/35 hover:bg-[#FBBF24] hover:text-[#120C0A] text-[#FEF3C7] border border-[#FBBF24]/65 text-xs font-semibold transition cursor-pointer"
                            >
                              {aName} →
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          MODE 4: RIYAZ REFLECTION (CALM, OPTIONAL PRACTICE)
      ==================================================================== */}
      {activeMode === 'practice' && (
        <main
          id="main-content"
          tabIndex={-1}
          className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-ui outline-none"
        >
          <div className="bg-[#1D1833] rounded-3xl p-6 sm:p-8 border-2 border-[#C084FC]/70 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#C084FC]/35">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F472B6]">
                  Optional Riyaz Reflection
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
                  Gentle Familiarity Check
                </h2>
                <p className="text-xs text-[#E9D5FF] mt-0.5">
                  Explore at your own pace—return to <strong>Maestro Dossiers</strong> anytime to read and listen first.
                </p>
              </div>
              <button
                onClick={() => setActiveMode('learn')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#31214F] hover:bg-[#412C68] text-[#FEF3C7] border border-[#C084FC]/70 text-xs font-semibold transition self-start cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Back to Dossiers
              </button>
            </div>

            {quizCompleted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#3D260C] border-2 border-[#FBBF24] text-[#FEF08A] flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="font-editorial text-3xl font-bold text-white">
                  {quizScore} of {practiceQuestions.length} Reflections Matched
                </h3>
                <p className="text-sm text-[#E9D5FF] max-w-md mx-auto">
                  Every listening session deepens your familiarity with India’s master musicians, ragas, and gharanas.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setQuizIndex(0);
                      setQuizScore(0);
                      setSelectedAnswer(null);
                      setQuizCompleted(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#31214F] hover:bg-[#412C68] text-white border border-[#C084FC]/70 text-xs font-semibold cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Reflect Again
                  </button>
                  <button
                    onClick={() => setActiveMode('learn')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] text-xs font-bold cursor-pointer"
                  >
                    Explore Maestro Dossiers
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#DDD6FE]">
                  <span>
                    Reflection {quizIndex + 1} of {practiceQuestions.length}
                  </span>
                  <span>Matched: {quizScore}</span>
                </div>

                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-white leading-snug">
                  {practiceQuestions[quizIndex].question}
                </h3>

                <div className="space-y-2.5">
                  {practiceQuestions[quizIndex].options.map((option, idx) => {
                    const isAnswered = selectedAnswer !== null;
                    const isCorrect = idx === practiceQuestions[quizIndex].correct;
                    const isChosen = idx === selectedAnswer;

                    let btnStyle =
                      'bg-[#292145] hover:bg-[#382C5E] border-[#818CF8]/60 text-white cursor-pointer';
                    if (isAnswered) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-900/90 border-emerald-300 text-emerald-50 font-semibold';
                      } else if (isChosen) {
                        btnStyle = 'bg-rose-900/90 border-rose-300 text-rose-50 font-semibold';
                      } else {
                        btnStyle = 'bg-[#19142B] border-[#818CF8]/30 text-[#C4B5FD]';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => {
                          setSelectedAnswer(idx);
                          if (idx === practiceQuestions[quizIndex].correct) {
                            setQuizScore((s) => s + 1);
                          }
                        }}
                        className={`w-full text-left p-4 rounded-2xl border-2 text-sm transition ${btnStyle}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer !== null && (
                  <div className="p-4 rounded-2xl bg-[#38240E] border-2 border-[#FBBF24]/80 text-xs sm:text-sm text-[#FEF3C7] space-y-3">
                    <p>
                      <strong className="text-[#FDE047]">Historical Context:</strong>{' '}
                      {practiceQuestions[quizIndex].explanation}
                    </p>
                    <button
                      onClick={() => {
                        if (quizIndex + 1 < practiceQuestions.length) {
                          setQuizIndex((i) => i + 1);
                          setSelectedAnswer(null);
                        } else {
                          setQuizCompleted(true);
                        }
                      }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] text-xs font-bold cursor-pointer"
                    >
                      {quizIndex + 1 < practiceQuestions.length ? 'Next Reflection →' : 'View Summary'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      )}

      {/* ====================================================================
          MODAL: ADD MUSICIAN FROM YOUR PHOTO & NAME (JHAROKHA FRAMED)
      ==================================================================== */}
      {isAddModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-maestro-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setUploadError(null);
              setIsAddModalOpen(false);
            }
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-ui"
        >
          <div
            ref={modalDialogRef}
            className="bg-[#1F1729] rounded-3xl max-w-lg w-full border-2 border-[#FBBF24]/80 shadow-2xl overflow-hidden my-8"
          >
            <div className="p-5 sm:p-6 bg-[#311C2F] border-b-2 border-[#F59E0B]/50 flex items-center justify-between">
              <div>
                <h2 id="add-maestro-title" className="font-editorial text-2xl font-bold text-[#FEF3C7]">
                  {editingArtistId ? 'Edit Custom Maestro' : 'Add Maestro from Your Photo'}
                </h2>
                <p className="text-xs text-[#F5D0FE]">
                  {editingArtistId
                    ? 'Update details or replace the portrait photo for your custom musician.'
                    : 'Your photo will be framed inside a gold-leaf Jharokha arch in the gallery.'}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close add maestro dialog"
                onClick={() => {
                  setUploadError(null);
                  setIsAddModalOpen(false);
                }}
                className="p-2 rounded-xl hover:bg-black/30 text-[#FEF3C7] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                setUploadError(null);
                handleSaveNewMusician(e);
              }}
              className="p-5 sm:p-6 space-y-4"
            >
              <div>
                <label htmlFor="maestro-photo-input" className="block text-xs font-bold text-[#FDE68A] mb-2">
                  Maestro Portrait Photo (Optional — PNG, JPEG, WebP, GIF, max 4 MB)
                </label>
                <div className="flex items-center gap-4">
                  <JharokhaPortrait
                    type="vocal"
                    customImage={newArtistForm.customImage}
                    name={newArtistForm.name || 'Preview'}
                    size="sm"
                  />
                  <label
                    htmlFor="maestro-photo-input"
                    className="cursor-pointer px-4 py-2.5 rounded-xl bg-[#3A2112] hover:bg-[#4C2C18] text-[#FEF3C7] border border-[#F59E0B]/70 text-xs font-semibold transition focus-within:outline-2 focus-within:outline-[#FDE047] focus-within:outline-offset-2"
                  >
                    Select Image File
                    <input
                      id="maestro-photo-input"
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
                {uploadError && (
                  <p role="alert" className="mt-2 text-xs font-semibold text-rose-200 bg-rose-950/80 border border-rose-400/70 rounded-xl px-3 py-2">
                    {uploadError}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="maestro-name" className="block text-xs font-bold text-[#E9D5FF] mb-1">
                    Musician’s Name *
                  </label>
                  <input
                    ref={modalFirstInputRef}
                    id="maestro-name"
                    required
                    maxLength={120}
                    type="text"
                    placeholder="e.g., Ustad Bismillah Khan"
                    value={newArtistForm.name}
                    onChange={(e) =>
                      setNewArtistForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#130D1B] border border-[#C084FC]/60 text-sm text-white placeholder-[#C4B5FD]/60"
                  />
                </div>

                <div>
                  <label htmlFor="maestro-instrument" className="block text-xs font-bold text-[#E9D5FF] mb-1">
                    Instrument / Vocal *
                  </label>
                  <input
                    id="maestro-instrument"
                    required
                    maxLength={100}
                    type="text"
                    placeholder="e.g., Shehnai, Veena, Sarangi"
                    value={newArtistForm.instrument}
                    onChange={(e) =>
                      setNewArtistForm((p) => ({ ...p, instrument: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#130D1B] border border-[#C084FC]/60 text-sm text-white placeholder-[#C4B5FD]/60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="maestro-tradition" className="block text-xs font-bold text-[#E9D5FF] mb-1">
                    Tradition
                  </label>
                  <select
                    id="maestro-tradition"
                    value={newArtistForm.tradition}
                    onChange={(e) =>
                      setNewArtistForm((p) => ({ ...p, tradition: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#130D1B] border border-[#C084FC]/60 text-sm text-white"
                  >
                    <option value="Hindustani">Hindustani (North Indian)</option>
                    <option value="Carnatic">Carnatic (South Indian)</option>
                    <option value="Folk & Devotional">Folk &amp; Devotional</option>
                    <option value="Film & Stage">Film &amp; Stage</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="maestro-family" className="block text-xs font-bold text-[#E9D5FF] mb-1">
                    Instrument Family
                  </label>
                  <select
                    id="maestro-family"
                    value={newArtistForm.instrumentFamily}
                    onChange={(e) =>
                      setNewArtistForm((p) => ({ ...p, instrumentFamily: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#130D1B] border border-[#C084FC]/60 text-sm text-white"
                  >
                    <option value="Strings">Strings</option>
                    <option value="Vocal">Vocal</option>
                    <option value="Percussion">Percussion</option>
                    <option value="Wind">Wind</option>
                    <option value="Composer">Composer</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="maestro-gharana" className="block text-xs font-bold text-[#E9D5FF] mb-1">
                    Gharana / Bani
                  </label>
                  <input
                    id="maestro-gharana"
                    maxLength={120}
                    type="text"
                    placeholder="e.g., Benares Gharana"
                    value={newArtistForm.gharana}
                    onChange={(e) =>
                      setNewArtistForm((p) => ({ ...p, gharana: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#130D1B] border border-[#C084FC]/60 text-sm text-white placeholder-[#C4B5FD]/60"
                  />
                </div>

                <div>
                  <label htmlFor="maestro-guru" className="block text-xs font-bold text-[#E9D5FF] mb-1">
                    Guru (Teacher)
                  </label>
                  <input
                    id="maestro-guru"
                    maxLength={120}
                    type="text"
                    placeholder="e.g., Ali Baksh Vilayatu"
                    value={newArtistForm.guru}
                    onChange={(e) =>
                      setNewArtistForm((p) => ({ ...p, guru: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl bg-[#130D1B] border border-[#C084FC]/60 text-sm text-white placeholder-[#C4B5FD]/60"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="maestro-summary" className="block text-xs font-bold text-[#E9D5FF] mb-1">
                  Background &amp; Notes
                </label>
                <textarea
                  id="maestro-summary"
                  rows={3}
                  maxLength={2000}
                  placeholder="Add historical background, signature ragas, or notes about this musician..."
                  value={newArtistForm.summary}
                  onChange={(e) =>
                    setNewArtistForm((p) => ({ ...p, summary: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#130D1B] border border-[#C084FC]/60 text-sm text-white placeholder-[#C4B5FD]/60"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setUploadError(null);
                    setIsAddModalOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl border border-[#C084FC]/60 text-xs font-semibold text-[#E9D5FF] hover:text-white hover:bg-[#31214F] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FBBF24] to-[#F97316] text-[#120C0A] text-xs font-bold shadow-md hover:brightness-110 cursor-pointer"
                >
                  {editingArtistId ? 'Save Changes' : 'Add to Gallery'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Subtle Footer Landmark */}
      <footer className="relative z-10 mt-10 border-t border-[#F59E0B]/30 bg-[#181016]/90 font-ui">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#DFCBB5]">
          <p>
            <strong className="text-[#FDE68A]">Swara &amp; Parampara</strong> — Offline-ready interactive museum of Indian musical masters.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>All notes, studied progress, and uploaded photos stay private on your device.</span>
            <span
              title={`Built ${__BUILD_TIME__}`}
              className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#2B1F36] text-[#FDE68A] border border-[#F59E0B]/55"
            >
              v{__APP_VERSION__} • {__BUILD_COMMIT__}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}