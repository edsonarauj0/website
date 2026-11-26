"use client";

export type Win7Sound =
  | "startup"
  | "notify"
  | "click"
  | "windowOpen"
  | "windowClose"
  | "minimize"
  | "startMenu"
  | "boom"
  | "victory"
  | "recycleEmpty"
  | "msnNudge"
  | "msnMessage";

const CUSTOM_SOUND_URLS: Partial<Record<Win7Sound, string>> = {};

let audioCtx: AudioContext | null = null;
let audioUnlocked = false;
let pendingStartupChime = false;
const unlockListeners = new Set<() => void>();

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

export function isAudioUnlocked(): boolean {
  return audioUnlocked;
}

export function onAudioUnlock(callback: () => void): () => void {
  unlockListeners.add(callback);
  return () => {
    unlockListeners.delete(callback);
  };
}

export async function unlockAudio(): Promise<boolean> {
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    if (ctx.state === "running") {
      const wasLocked = !audioUnlocked;
      audioUnlocked = true;
      if (wasLocked) {
        unlockListeners.forEach((cb) => cb());
      }
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function queueStartupIfBlocked(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") {
    pendingStartupChime = true;
  }
}

export function flushPendingStartup(muted: boolean) {
  if (pendingStartupChime && !muted) {
    pendingStartupChime = false;
    void playWin7Sound("startup", muted);
  }
}

function playBellTone(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  peakGain: number,
  type: OscillatorType = "sine"
) {
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const overtoneGain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  overtone.type = "triangle";
  overtone.frequency.setValueAtTime(freq * 2, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  overtoneGain.gain.setValueAtTime(0.0001, startTime);
  overtoneGain.gain.linearRampToValueAtTime(peakGain * 0.24, startTime + 0.012);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.55);

  osc.connect(gain);
  overtone.connect(overtoneGain);
  gain.connect(dest);
  overtoneGain.connect(dest);

  osc.start(startTime);
  overtone.start(startTime);
  osc.stop(startTime + duration + 0.05);
  overtone.stop(startTime + duration + 0.05);
}

function synthesizeSound(ctx: AudioContext, sound: Win7Sound) {
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.7, now);
  master.connect(ctx.destination);

  switch (sound) {
    case "startup": {
      const notes = [
        { freq: 493.88, delay: 0.0, dur: 1.5, gain: 0.16 },
        { freq: 659.25, delay: 0.16, dur: 1.55, gain: 0.17 },
        { freq: 987.77, delay: 0.34, dur: 1.7, gain: 0.18 },
        { freq: 739.99, delay: 0.56, dur: 1.9, gain: 0.2 },
      ];
      notes.forEach((n) => {
        playBellTone(ctx, master, n.freq, now + n.delay, n.dur, n.gain, "sine");
      });

      const padFreqs = [246.94, 369.99, 493.88];
      padFreqs.forEach((freq) => {
        const pad = ctx.createOscillator();
        const padGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1100, now);

        pad.type = "triangle";
        pad.frequency.setValueAtTime(freq, now);

        padGain.gain.setValueAtTime(0.0001, now);
        padGain.gain.linearRampToValueAtTime(0.045, now + 0.45);
        padGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

        pad.connect(filter);
        filter.connect(padGain);
        padGain.connect(master);

        pad.start(now);
        pad.stop(now + 2.45);
      });
      break;
    }

    case "notify": {
      playBellTone(ctx, master, 1046.5, now, 0.42, 0.2, "sine");
      playBellTone(ctx, master, 1318.51, now + 0.11, 0.65, 0.22, "sine");
      playBellTone(ctx, master, 1567.98, now + 0.22, 0.85, 0.14, "sine");
      break;
    }

    case "click": {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1850, now);
      filter.Q.setValueAtTime(2.2, now);

      osc.type = "triangle";
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.032);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc.start(now);
      osc.stop(now + 0.045);
      break;
    }

    case "windowOpen": {
      playBellTone(ctx, master, 587.33, now, 0.18, 0.11, "sine");
      playBellTone(ctx, master, 880.0, now + 0.055, 0.28, 0.12, "sine");
      break;
    }

    case "windowClose": {
      playBellTone(ctx, master, 659.25, now, 0.14, 0.1, "sine");
      playBellTone(ctx, master, 440.0, now + 0.05, 0.2, 0.09, "sine");
      break;
    }

    case "minimize": {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.11);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.13);
      break;
    }

    case "startMenu": {
      playBellTone(ctx, master, 783.99, now, 0.2, 0.09, "sine");
      playBellTone(ctx, master, 1174.66, now + 0.045, 0.26, 0.08, "sine");
      break;
    }

    case "boom": {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.42);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.46);
      break;
    }

    case "victory": {
      playBellTone(ctx, master, 523.25, now, 0.26, 0.14, "sine");
      playBellTone(ctx, master, 659.25, now + 0.1, 0.28, 0.15, "sine");
      playBellTone(ctx, master, 783.99, now + 0.2, 0.34, 0.16, "sine");
      playBellTone(ctx, master, 1046.5, now + 0.32, 0.65, 0.18, "sine");
      break;
    }

    case "recycleEmpty": {
      const sampleRate = ctx.sampleRate;
      const bursts = [
        { delay: 0.0, dur: 0.11, freq: 2400, q: 1.4, gain: 0.22 },
        { delay: 0.08, dur: 0.14, freq: 3100, q: 1.8, gain: 0.26 },
        { delay: 0.19, dur: 0.13, freq: 2100, q: 1.5, gain: 0.2 },
        { delay: 0.29, dur: 0.14, freq: 3600, q: 2.0, gain: 0.15 },
      ];

      bursts.forEach((b) => {
        const frameCount = Math.floor(sampleRate * b.dur);
        const buffer = ctx.createBuffer(1, frameCount, sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < frameCount; i += 1) {
          const t = i / frameCount;
          const env = Math.sin(t * Math.PI) * (0.65 + 0.35 * Math.sin(t * 28));
          data[i] = (Math.random() * 2 - 1) * env;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(b.freq, now + b.delay);
        filter.Q.setValueAtTime(b.q, now + b.delay);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(b.gain, now + b.delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + b.delay + b.dur);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(master);

        source.start(now + b.delay);
        source.stop(now + b.delay + b.dur + 0.01);
      });
      break;
    }

    case "msnNudge": {
      const pulses = [0.0, 0.14, 0.28];
      pulses.forEach((delay) => {
        const osc = ctx.createOscillator();
        const mod = ctx.createOscillator();
        const modGain = ctx.createGain();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(165, now + delay);
        osc.frequency.linearRampToValueAtTime(135, now + delay + 0.1);

        mod.type = "square";
        mod.frequency.setValueAtTime(42, now + delay);
        modGain.gain.setValueAtTime(55, now + delay);

        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.linearRampToValueAtTime(0.24, now + delay + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.11);

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(620, now + delay);
        filter.Q.setValueAtTime(1.6, now + delay);

        mod.connect(modGain);
        modGain.connect(osc.frequency);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);

        osc.start(now + delay);
        mod.start(now + delay);
        osc.stop(now + delay + 0.12);
        mod.stop(now + delay + 0.12);
      });
      break;
    }

    case "msnMessage": {
      playBellTone(ctx, master, 783.99, now, 0.16, 0.14, "sine");
      playBellTone(ctx, master, 1046.5, now + 0.09, 0.18, 0.16, "sine");
      playBellTone(ctx, master, 1318.51, now + 0.18, 0.34, 0.18, "sine");
      break;
    }
  }
}

export async function playWin7Sound(sound: Win7Sound, isMuted = false): Promise<boolean> {
  if (isMuted || typeof window === "undefined") return false;

  const customUrl = CUSTOM_SOUND_URLS[sound];
  if (customUrl) {
    try {
      const audio = new Audio(customUrl);
      audio.volume = 0.65;
      await audio.play();
      audioUnlocked = true;
      return true;
    } catch {
      return false;
    }
  }

  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    if (ctx.state !== "running") {
      return false;
    }
    audioUnlocked = true;
    synthesizeSound(ctx, sound);
    return true;
  } catch {
    return false;
  }
}
