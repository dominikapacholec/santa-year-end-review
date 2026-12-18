import { type Diagram, card, decision, link, merge, section } from './builder';
import { MID_Y, S3, SECTION_3 } from './layout';

const END_ID = 'christmas-mode';

export const stage3: Diagram = merge(
  section({
    id: 'section-verdict',
    stage: 'verdict',
    index: 3,
    icon: 'Star',
    label: 'The Final Verdict',
    description: 'Every road leads home.',
    ...SECTION_3,
  }),

  card('task', {
    id: 'find-hat',
    x: S3.hat,
    cy: MID_Y,
    icon: 'MagnifyingGlass',
    properties: {
      label: "Find Santa's missing hat",
      description: 'Last seen: on Santa. Current location: unknown.',
      stage: 'verdict',
      lane: 'Final checks',
    },
  }),
  link('find-hat', 'd11-ready'),

  decision({
    id: 'd11-ready',
    x: S3.q11,
    cy: MID_Y,
    icon: 'ListChecks',
    stage: 'verdict',
    label: 'Is everything finally ready for Christmas?',
    description: 'Define "everything". Define "ready".',
    next: 'd12-slow-down',
    answers: [
      { answer: 'Yes', verdict: 'Christmas is saved!', tone: 'cheer', icon: 'Star' },
      { answer: 'No', verdict: 'Does everything really need to be perfect?', tone: 'meh', icon: 'Question' },
    ],
  }),
  decision({
    id: 'd12-slow-down',
    x: S3.q12,
    cy: MID_Y,
    icon: 'PauseCircle',
    stage: 'verdict',
    label: 'Are you ready to slow down?',
    description: 'This is the important one.',
    next: END_ID,
    answers: [
      { answer: 'Yes', verdict: 'Finally!', tone: 'cheer', icon: 'Heart' },
      {
        answer: 'No',
        verdict: 'What are you waiting for? Santa has already left!',
        tone: 'chaos',
        icon: 'AirplaneTakeoff',
      },
    ],
  }),

  card('end', {
    id: END_ID,
    x: S3.end,
    cy: MID_Y,
    icon: 'Star',
    properties: {
      label: 'Christmas Mode Activated',
      headline: "You've done enough.",
      shout: 'SLOW DOWN.',
      description: [
        'Not everything needs to be perfect.',
        "You don't have to finish everything, fix everything or figure everything out before the new year.",
        'Enjoy the little things. Be with your people. Have another cookie. ❤️',
      ].join('\n\n'),
      statusText: 'Year successfully completed.',
    },
  }),
);
