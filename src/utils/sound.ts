export type SfxKind = 'click' | 'start' | 'success' | 'alert';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSfx(kind: SfxKind, enabled: boolean): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const tone = (
      freq: number,
      startOffset: number,
      duration: number,
      type: OscillatorType = 'sine',
      gainLevel = 0.04
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainLevel, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (kind === 'click') {
      tone(660, 0, 0.055, 'triangle', 0.03);
    } else if (kind === 'start') {
      tone(523.25, 0, 0.08, 'sine', 0.04);
      tone(659.25, 0.07, 0.1, 'sine', 0.04);
    } else if (kind === 'success') {
      tone(587.33, 0, 0.08, 'sine', 0.04);
      tone(880, 0.08, 0.14, 'sine', 0.045);
    } else if (kind === 'alert') {
      tone(330, 0, 0.12, 'triangle', 0.05);
      tone(261.63, 0.11, 0.16, 'triangle', 0.05);
    }
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}
