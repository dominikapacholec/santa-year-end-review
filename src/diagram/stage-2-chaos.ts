import { type Diagram, card, decision, link, merge, section } from './builder';
import { MID_Y, QUESTION_LANE, S2, SECTION_2, TASK_LANE, laneLabelOffset } from './layout';

const JOIN = 'find-hat';
const { lanes } = S2;

export const stage2: Diagram = merge(
  section({
    id: 'section-chaos',
    stage: 'chaos',
    index: 2,
    icon: 'Siren',
    label: 'Emergency: Christmas Preparations!',
    description: 'Santa has reviewed the year. Unfortunately, there is still one little thing to do…',
    ...SECTION_2,
    lanes: [
      {
        title: 'Reindeer Ops',
        icon: 'Carrot',
        offsetX: S2.col.a - SECTION_2.x,
        offsetY: laneLabelOffset(lanes.reindeer, SECTION_2.y),
      },
      {
        title: 'Sleigh & Gifts',
        icon: 'Gift',
        offsetX: S2.col.a - SECTION_2.x,
        offsetY: laneLabelOffset(lanes.sleigh, SECTION_2.y),
      },
      {
        title: 'Workshop Crew',
        icon: 'UsersThree',
        offsetX: S2.col.a - SECTION_2.x,
        offsetY: laneLabelOffset(lanes.crew, SECTION_2.y),
      },
      {
        title: 'Cookie Kitchen',
        icon: 'Cookie',
        offsetX: S2.col.a - SECTION_2.x,
        offsetY: laneLabelOffset(lanes.kitchen, SECTION_2.y),
      },
      {
        title: 'Front Yard',
        icon: 'TreeEvergreen',
        offsetX: S2.col.a - SECTION_2.x,
        offsetY: laneLabelOffset(lanes.yard, SECTION_2.y),
      },
    ],
  }),

  // The fork: everything happens at once, as it always does.
  card('task', {
    id: 'emergency',
    x: S2.emergency,
    cy: MID_Y,
    icon: 'Siren',
    properties: {
      label: 'Emergency: Christmas preparations!',
      description: "Santa reviewed the year. There's still one little thing to do…",
      stage: 'chaos',
      lane: 'All hands',
    },
  }),
  link('emergency', 'find-nose'),
  link('emergency', 'check-wrapping'),
  link('emergency', 'd-bonus'),
  link('emergency', 'd8-cookies'),
  link('emergency', 'd-tree'),

  // ---- Reindeer Ops --------------------------------------------------------
  card('task', {
    id: 'find-nose',
    x: TASK_LANE.task,
    cy: lanes.reindeer,
    icon: 'MagnifyingGlass',
    properties: {
      label: "Find out why Rudolph's nose is glowing",
      description: 'Theories so far: enthusiasm, static electricity, eggnog.',
      stage: 'chaos',
      lane: 'Reindeer Ops',
    },
  }),
  link('find-nose', 'd9-nose'),
  decision({
    id: 'd9-nose',
    x: TASK_LANE.q1,
    cy: lanes.reindeer,
    icon: 'Lightbulb',
    stage: 'chaos',
    lane: 'Reindeer Ops',
    label: "Is Rudolph's nose glowing?",
    description: 'Fog is forecast over the entire planet.',
    next: 'd5-carrots',
    answers: [
      { answer: 'Yes', verdict: 'Excellent, navigation system ready.', tone: 'cheer', icon: 'Compass' },
      { answer: 'No', verdict: 'Check the batteries.', tone: 'meh', icon: 'BatteryWarning' },
      { answer: 'Still no', verdict: 'Call the electrician.', tone: 'chaos', icon: 'Siren' },
    ],
  }),
  decision({
    id: 'd5-carrots',
    x: TASK_LANE.q2,
    cy: lanes.reindeer,
    icon: 'Carrot',
    stage: 'chaos',
    lane: 'Reindeer Ops',
    label: 'How many carrots do the reindeer need?',
    description: 'Nine reindeer. One very long night.',
    next: JOIN,
    answers: [
      { answer: '10', verdict: "They're on a diet.", tone: 'meh', icon: 'Scales' },
      { answer: '50', verdict: 'Better safe than hungry.', tone: 'cheer', icon: 'CheckCircle' },
      { answer: '100', verdict: 'Rudolph requested extra.', tone: 'chaos', icon: 'Carrot' },
    ],
  }),

  // ---- Sleigh & Gifts ------------------------------------------------------
  card('task', {
    id: 'check-wrapping',
    x: TASK_LANE.task,
    cy: lanes.sleigh,
    icon: 'Gift',
    properties: {
      label: 'Check whether the elves have finished wrapping the presents',
      description: 'Tape status: critical.',
      stage: 'chaos',
      lane: 'Sleigh & Gifts',
    },
  }),
  link('check-wrapping', 'd6-wrapped'),
  decision({
    id: 'd6-wrapped',
    x: TASK_LANE.q1,
    cy: lanes.sleigh,
    icon: 'Gift',
    stage: 'chaos',
    lane: 'Sleigh & Gifts',
    label: 'Are all the presents wrapped?',
    description: 'The bicycle-shaped one counts too.',
    next: 'd7-sleigh',
    answers: [
      { answer: 'Yes', verdict: 'Check again.', tone: 'meh', icon: 'MagnifyingGlass' },
      { answer: 'No', verdict: 'Activate panic mode.', tone: 'chaos', icon: 'Siren' },
      { answer: 'Almost', verdict: "That's good enough, right?", tone: 'cheer', icon: 'CheckCircle' },
    ],
  }),
  decision({
    id: 'd7-sleigh',
    x: TASK_LANE.q2,
    cy: lanes.sleigh,
    icon: 'Package',
    stage: 'chaos',
    lane: 'Sleigh & Gifts',
    label: "Does everything fit in Santa's sleigh?",
    description: 'Including the 47 extra decorations.',
    next: JOIN,
    answers: [
      { answer: 'Yes', verdict: 'Perfect planning!', tone: 'cheer', icon: 'SealCheck' },
      { answer: 'No', verdict: 'Remove unnecessary stuff.', tone: 'meh', icon: 'Broom' },
      { answer: 'Still no', verdict: 'Santa needs a bigger sleigh.', tone: 'chaos', icon: 'AirplaneTakeoff' },
    ],
  }),

  // ---- Workshop Crew -------------------------------------------------------
  decision({
    id: 'd-bonus',
    x: QUESTION_LANE.q1,
    cy: lanes.crew,
    icon: 'HandCoins',
    stage: 'chaos',
    lane: 'Workshop Crew',
    label: 'Do the elves deserve a Christmas bonus?',
    description: 'They did work 364 days straight.',
    next: 'd-team',
    answers: [
      { answer: 'Yes', verdict: 'Absolutely!', tone: 'cheer', icon: 'Heart' },
      // The one path that crosses lanes: someone has to look into this.
      { answer: 'No', verdict: 'Who ate all the cookies?', tone: 'chaos', icon: 'Cookie', next: 'investigate' },
    ],
  }),
  decision({
    id: 'd-team',
    x: QUESTION_LANE.q2NoTask,
    cy: lanes.crew,
    icon: 'UsersThree',
    stage: 'chaos',
    lane: 'Workshop Crew',
    label: 'Is the Christmas team ready?',
    description: 'Elves, reindeer, one snowman, Santa (pending).',
    next: JOIN,
    answers: [
      { answer: 'Yes', verdict: 'Suspiciously efficient.', tone: 'meh', icon: 'Detective' },
      { answer: 'No', verdict: 'Mandatory hot chocolate break.', tone: 'cheer', icon: 'Coffee' },
    ],
  }),

  // ---- Cookie Kitchen ------------------------------------------------------
  decision({
    id: 'd8-cookies',
    x: QUESTION_LANE.q1,
    cy: lanes.kitchen,
    icon: 'Cookie',
    stage: 'chaos',
    lane: 'Cookie Kitchen',
    label: 'How many cookies can Santa eat before take-off?',
    description: 'Always account for milk.',
    next: 'investigate',
    answers: [
      { answer: '3', verdict: 'Responsible Santa.', tone: 'cheer', icon: 'SealCheck' },
      { answer: '10', verdict: "It's Christmas!", tone: 'meh', icon: 'Confetti' },
      { answer: 'All of them', verdict: 'We have a logistics problem.', tone: 'chaos', icon: 'WarningCircle' },
    ],
  }),
  card('task', {
    id: 'investigate',
    x: QUESTION_LANE.task,
    cy: lanes.kitchen,
    icon: 'Detective',
    properties: {
      label: 'Investigate who ate the last gingerbread cookie',
      description: 'Crumbs found near the sleigh. Suspicious.',
      stage: 'chaos',
      lane: 'Cookie Kitchen',
    },
  }),
  link('investigate', 'd10-gingerbread'),
  decision({
    id: 'd10-gingerbread',
    x: QUESTION_LANE.q2,
    cy: lanes.kitchen,
    icon: 'MagnifyingGlass',
    stage: 'chaos',
    lane: 'Cookie Kitchen',
    label: 'Who ate the last gingerbread cookie?',
    description: 'Nobody leaves the kitchen.',
    next: JOIN,
    answers: [
      { answer: 'The elves', verdict: 'Conduct an investigation.', tone: 'chaos', icon: 'Detective' },
      { answer: 'Santa', verdict: 'No further questions.', tone: 'meh', icon: 'Scales' },
      { answer: 'Nobody knows', verdict: 'A Christmas mystery.', tone: 'cheer', icon: 'Sparkle' },
    ],
  }),

  // ---- Front Yard ----------------------------------------------------------
  decision({
    id: 'd-tree',
    x: QUESTION_LANE.q1,
    cy: lanes.yard,
    icon: 'TreeEvergreen',
    stage: 'chaos',
    lane: 'Front Yard',
    label: 'Is the Christmas tree perfect?',
    description: 'Stand back. Squint. Decide.',
    next: 'snowman-melting',
    answers: [
      { answer: 'Yes', verdict: "Don't touch it!", tone: 'cheer', icon: 'Star' },
      { answer: 'No', verdict: 'Add another 47 decorations.', tone: 'chaos', icon: 'Sparkle' },
    ],
  }),
  card('task', {
    id: 'snowman-melting',
    x: QUESTION_LANE.task,
    cy: lanes.yard,
    icon: 'ThermometerCold',
    properties: {
      label: "Make sure the snowman isn't melting",
      description: 'He says he is fine. He is dripping.',
      stage: 'chaos',
      lane: 'Front Yard',
    },
  }),
  link('snowman-melting', 'd-snowman'),
  decision({
    id: 'd-snowman',
    x: QUESTION_LANE.q2,
    cy: lanes.yard,
    icon: 'Snowflake',
    stage: 'chaos',
    lane: 'Front Yard',
    label: 'Does the snowman need a vacation?',
    description: 'He has been standing there since November.',
    next: JOIN,
    answers: [
      { answer: 'Yes', verdict: 'Book him a trip to the North Pole.', tone: 'cheer', icon: 'AirplaneTakeoff' },
      { answer: 'No', verdict: "He's just chilling.", tone: 'meh', icon: 'Snowflake' },
    ],
  }),
);
