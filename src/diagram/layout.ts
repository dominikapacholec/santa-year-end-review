import { CARD, after, verdictsEnd } from './builder';

/*
 * The whole diagram flows left to right through three stage panels:
 *
 *   [1 Year-End Review]  →  [2 Preparation & Chaos: five parallel lanes]  →  [3 Final Verdict]
 *       two tracks                 fan out, cross once, converge                 one road home
 *
 * Every column is derived from the one before it, so moving a stage moves
 * everything in it.
 */

/** Vertical centre line of the whole story. */
export const MID_Y = 210;

/** Padding inside a stage panel and room for its header. */
const PAD_X = 70;
const HEADER = 150;
const LANE_LABEL = 44;
const BOTTOM_PAD = 70;
/** Gap between two stage panels; converging edges bend inside it. */
const STAGE_GAP = 120;
/** Half the height of a three-verdict stack. */
const STACK_HALF = 88 + CARD.outcome.height / 2;

// ---- Stage 1: two review tracks -------------------------------------------
const s1Left = 0;
export const S1 = {
  start: s1Left,
  firstQuestion: after('start', s1Left),
  secondQuestion: after('outcome', after('decision', after('start', s1Left))),
  trackA: MID_Y - 210,
  trackB: MID_Y + 210,
};
const s1Right = verdictsEnd(S1.secondQuestion);

export const SECTION_1 = {
  x: s1Left - PAD_X,
  y: S1.trackA - STACK_HALF - LANE_LABEL - HEADER,
  width: s1Right - s1Left + 2 * PAD_X,
  height: 0,
};
SECTION_1.height = S1.trackB + STACK_HALF + BOTTOM_PAD - SECTION_1.y;

// ---- Stage 2: emergency fork and five lanes -------------------------------
const s2Left = SECTION_1.x + SECTION_1.width + STAGE_GAP;
const LANE_PITCH = 330;
const laneStart = after('task', s2Left + PAD_X) + 70;

export const S2 = {
  emergency: s2Left + PAD_X,
  lanes: {
    reindeer: MID_Y - 2 * LANE_PITCH,
    sleigh: MID_Y - LANE_PITCH,
    crew: MID_Y,
    kitchen: MID_Y + LANE_PITCH,
    yard: MID_Y + 2 * LANE_PITCH,
  },
  /** Column grid shared by the lanes. */
  col: {
    a: laneStart,
    taskThenQuestion: after('task', laneStart),
  },
};

/** Lanes that open with a task: task → question → verdicts → question → verdicts. */
export const TASK_LANE = {
  task: S2.col.a,
  q1: S2.col.taskThenQuestion,
  q2: after('outcome', after('decision', S2.col.taskThenQuestion)),
};

/** Lanes that open with a question: question → verdicts → (task) → question → verdicts. */
export const QUESTION_LANE = {
  q1: S2.col.a,
  task: after('outcome', after('decision', S2.col.a)),
  q2: after('task', after('outcome', after('decision', S2.col.a))),
  q2NoTask: after('outcome', after('decision', S2.col.a)),
};

const s2Right = Math.max(verdictsEnd(TASK_LANE.q2), verdictsEnd(QUESTION_LANE.q2));
const s2Top = S2.lanes.reindeer - STACK_HALF - LANE_LABEL - HEADER;

export const SECTION_2 = {
  x: s2Left,
  y: s2Top,
  width: s2Right - s2Left + PAD_X,
  height: S2.lanes.yard + STACK_HALF + BOTTOM_PAD - s2Top,
};

/** Where a lane's label sits inside a stage panel: just above the lane's tallest verdict stack. */
export const laneLabelOffset = (laneCentre: number, sectionTop: number) =>
  laneCentre - STACK_HALF - LANE_LABEL + 6 - sectionTop;

// ---- Stage 3: the road home -----------------------------------------------
const s3Left = SECTION_2.x + SECTION_2.width + STAGE_GAP;
export const S3 = {
  hat: s3Left + PAD_X,
  q11: after('task', s3Left + PAD_X),
  q12: after('outcome', after('decision', after('task', s3Left + PAD_X))),
  end: 0,
};
S3.end = after('outcome', after('decision', S3.q12));

export const SECTION_3 = {
  x: s3Left,
  y: MID_Y - CARD.end.height / 2 - 40 - HEADER,
  width: S3.end + CARD.end.width + PAD_X - s3Left,
  height: CARD.end.height + 40 + HEADER + BOTTOM_PAD,
};
