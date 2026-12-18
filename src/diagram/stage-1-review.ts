import { type Diagram, card, decision, link, merge, section } from './builder';
import { MID_Y, S1, SECTION_1, laneLabelOffset } from './layout';

const START_ID = 'start';
const NEXT_STAGE = 'emergency';

export const stage1: Diagram = merge(
  section({
    id: 'section-review',
    stage: 'review',
    index: 1,
    icon: 'CalendarCheck',
    label: 'The Year-End Review',
    description: 'A perfectly serious look back. For now.',
    ...SECTION_1,
    lanes: [
      {
        title: 'What you did',
        icon: 'ListChecks',
        offsetX: S1.firstQuestion - SECTION_1.x,
        offsetY: laneLabelOffset(S1.trackA, SECTION_1.y),
      },
      {
        title: 'How you feel',
        icon: 'MoonStars',
        offsetX: S1.firstQuestion - SECTION_1.x,
        offsetY: laneLabelOffset(S1.trackB, SECTION_1.y),
      },
    ],
  }),

  card('start', {
    id: START_ID,
    x: S1.start,
    cy: MID_Y,
    icon: 'BellRinging',
    properties: {
      label: 'Another year is coming to an end!',
      description: "Before Christmas begins, it's time to look back and see how things went this year.",
    },
  }),
  link(START_ID, 'd1-plans'),
  link(START_ID, 'd3-postponed'),

  // Track A: what you did
  decision({
    id: 'd1-plans',
    x: S1.firstQuestion,
    cy: S1.trackA,
    icon: 'ListChecks',
    stage: 'review',
    lane: 'What you did',
    label: 'Did you achieve everything you planned this year?',
    description: 'Be honest. Santa has the list.',
    next: 'd2-plan',
    answers: [
      { answer: 'Yes', verdict: "Wow. Who are you and what's your secret?", tone: 'cheer', icon: 'Sparkle' },
      { answer: 'No', verdict: "There's always next year!", tone: 'chaos', icon: 'CalendarCheck' },
      { answer: 'Somehow', verdict: "That's probably the most realistic answer.", tone: 'meh', icon: 'Scales' },
    ],
  }),
  decision({
    id: 'd2-plan',
    x: S1.secondQuestion,
    cy: S1.trackA,
    icon: 'Compass',
    stage: 'review',
    lane: 'What you did',
    label: 'Did everything go according to plan?',
    description: 'Any plan. Even a small one.',
    next: NEXT_STAGE,
    answers: [
      { answer: 'Yes', verdict: 'A Christmas miracle!', tone: 'cheer', icon: 'Star' },
      { answer: 'No', verdict: 'Welcome to the club.', tone: 'meh', icon: 'UsersThree' },
    ],
  }),

  // Track B: how you feel
  decision({
    id: 'd3-postponed',
    x: S1.firstQuestion,
    cy: S1.trackB,
    icon: 'Hourglass',
    stage: 'review',
    lane: 'How you feel',
    label: 'How many things did you postpone this year?',
    description: 'Including the ones you postponed thinking about.',
    next: 'd4-rest',
    answers: [
      { answer: 'Just a few', verdict: "Let's call it strategic prioritization.", tone: 'cheer', icon: 'Lightbulb' },
      { answer: 'Too many', verdict: "We'll deal with them next year.", tone: 'chaos', icon: 'Package' },
      { answer: 'Lost count', verdict: "Excellent, let's move on.", tone: 'meh', icon: 'Confetti' },
    ],
  }),
  decision({
    id: 'd4-rest',
    x: S1.secondQuestion,
    cy: S1.trackB,
    icon: 'MoonStars',
    stage: 'review',
    lane: 'How you feel',
    label: 'Did you get enough rest?',
    description: 'Scrolling in bed does not count.',
    next: NEXT_STAGE,
    answers: [
      { answer: 'Yes', verdict: 'Are you absolutely sure?', tone: 'meh', icon: 'Question' },
      { answer: 'No', verdict: 'We have identified the problem.', tone: 'chaos', icon: 'WarningCircle' },
    ],
  }),
);
