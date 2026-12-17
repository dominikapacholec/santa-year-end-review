/** Node `type` keys. Each is both the palette item type and the React Flow node type. */
export const NODE_KIND = {
  start: 'xmas-start',
  decision: 'xmas-decision',
  task: 'xmas-task',
  outcome: 'xmas-outcome',
  end: 'xmas-end',
  section: 'xmas-section',
} as const;

export type NodeKind = (typeof NODE_KIND)[keyof typeof NODE_KIND];

export const STAGES = {
  review: { short: 'Stage 1', nav: 'Review', title: 'The Year-End Review' },
  chaos: { short: 'Stage 2', nav: 'Chaos', title: 'Christmas Preparation & Chaos' },
  verdict: { short: 'Stage 3', nav: 'Verdict', title: 'Final Verdict' },
} as const;

export type Stage = keyof typeof STAGES;

export const stageOptions = (Object.keys(STAGES) as Stage[]).map((stage, index) => ({
  label: `${index + 1} · ${STAGES[stage].title}`,
  value: stage,
}));

/** Mood of a verdict sticker. */
export const TONES = {
  cheer: 'Cheer (it went fine)',
  chaos: 'Chaos (here we go again)',
  meh: 'Meh (that is life)',
} as const;

export type Tone = keyof typeof TONES;

export const toneOptions = (Object.keys(TONES) as Tone[]).map((tone) => ({ label: TONES[tone], value: tone }));

/** Properties every festive node may carry; templates read them loosely. */
export type XmasProperties = {
  label?: string;
  description?: string;
  stage?: Stage;
  lane?: string;
  tone?: Tone;
  headline?: string;
  shout?: string;
  statusText?: string;
};
