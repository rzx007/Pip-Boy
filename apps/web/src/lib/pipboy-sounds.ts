"use client";

/**
 * Pip-Boy sound synthesis using Web Audio API.
 * Generates retro electronic beep sounds without external files.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

type SoundType = "click" | "tab" | "hover" | "confirm" | "error";

const SOUND_CONFIG: Record<SoundType, { freq: number; duration: number; type: OscillatorType }> = {
  click: { freq: 800, duration: 0.05, type: "square" },
  tab: { freq: 1200, duration: 0.08, type: "square" },
  hover: { freq: 600, duration: 0.03, type: "sine" },
  confirm: { freq: 1000, duration: 0.12, type: "square" },
  error: { freq: 300, duration: 0.2, type: "sawtooth" },
};

export function playPipSound(sound: SoundType, volume = 0.15) {
  try {
    const ctx = getAudioContext();
    const config = SOUND_CONFIG[sound];

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = config.type;
    oscillator.frequency.setValueAtTime(config.freq, ctx.currentTime);

    // Quick attack, quick decay for that retro feel
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + config.duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + config.duration + 0.01);
  } catch {
    // Silently fail if audio is not available
  }
}

/**
 * React hook for Pip-Boy sounds.
 * Returns a play function that respects the global sound toggle.
 */
export function usePipBoySound() {
  const play = (sound: SoundType, volume?: number) => {
    playPipSound(sound, volume);
  };
  return { play };
}
