export type DrumVoice = 'rum' | 'rumpi' | 'le' | 'shaker';

export interface AtabaqueStep {
  stepIndex: number;
  voice: DrumVoice;
  velocity: number; // 0..1 gentle meditative dynamic
  pitchHz: number;
  decaySec: number;
}

export const ATABAQUE_STEPS_PER_CYCLE = 12;
export const ATABAQUE_BPM = 78; // Slow, meditative nocturnal Umbanda pulse

/**
 * Computes step duration in seconds for a 12/8 compound ceremonial cycle
 * (3 eighth-note subdivisions per dotted-quarter pulse).
 */
export function getStepDurationSeconds(bpm: number = ATABAQUE_BPM): number {
  const safeBpm = Math.max(40, Math.min(140, bpm));
  return 60 / safeBpm / 3;
}

/**
 * Gentle, subtle 12/8 Umbanda-inspired atabaque cadence:
 * - Rum (deep low hand drum): anchors steps 0 and 6, warm pickup on step 10
 * - Rumpi (mid resonant open tone): flowing conversational phrasing on 3, 5, 9, 11
 * - Lé (soft high muted tap): subtle rhythmic breath on 2, 4, 8
 * - Shaker (whisper-soft caxixi/xequerê): soft pulse on 0, 3, 6, 9
 */
export const UMBANDA_SUBTLE_PATTERN: readonly AtabaqueStep[] = [
  { stepIndex: 0, voice: 'rum', velocity: 0.72, pitchHz: 84, decaySec: 0.42 },
  { stepIndex: 0, voice: 'shaker', velocity: 0.16, pitchHz: 3200, decaySec: 0.06 },

  { stepIndex: 2, voice: 'le', velocity: 0.24, pitchHz: 215, decaySec: 0.11 },

  { stepIndex: 3, voice: 'rumpi', velocity: 0.46, pitchHz: 142, decaySec: 0.24 },
  { stepIndex: 3, voice: 'shaker', velocity: 0.12, pitchHz: 3000, decaySec: 0.05 },

  { stepIndex: 4, voice: 'le', velocity: 0.2, pitchHz: 222, decaySec: 0.1 },
  { stepIndex: 5, voice: 'rumpi', velocity: 0.34, pitchHz: 138, decaySec: 0.18 },

  { stepIndex: 6, voice: 'rum', velocity: 0.62, pitchHz: 80, decaySec: 0.38 },
  { stepIndex: 6, voice: 'shaker', velocity: 0.14, pitchHz: 3150, decaySec: 0.06 },

  { stepIndex: 8, voice: 'le', velocity: 0.26, pitchHz: 218, decaySec: 0.11 },

  { stepIndex: 9, voice: 'rumpi', velocity: 0.48, pitchHz: 146, decaySec: 0.24 },
  { stepIndex: 9, voice: 'shaker', velocity: 0.12, pitchHz: 2950, decaySec: 0.05 },

  { stepIndex: 10, voice: 'rum', velocity: 0.44, pitchHz: 92, decaySec: 0.28 },
  { stepIndex: 11, voice: 'rumpi', velocity: 0.32, pitchHz: 140, decaySec: 0.16 },
];

export function getEventsForStep(stepIndex: number): AtabaqueStep[] {
  const normalized = ((stepIndex % ATABAQUE_STEPS_PER_CYCLE) + ATABAQUE_STEPS_PER_CYCLE) % ATABAQUE_STEPS_PER_CYCLE;
  return UMBANDA_SUBTLE_PATTERN.filter((item) => item.stepIndex === normalized);
}
