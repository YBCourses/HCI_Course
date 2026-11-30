import { slide6 } from '../session6Helpers';
import type { Slide6 } from '../session6Types';

/**
 * Session 6, act 2: DISCOVERABILITY (slides 10-19, 45 minutes).
 * Minutes: 1 + 3 + 6 + 3 + 6 + 3 + 6 + 3 + 9 + 5 = 45.
 * See course/teacher/session6-plan.md, session4-case.md, session5-case.md and session6-case.md (Fresh Batch).
 */
export const ACT_2_SLIDES: Slide6[] = [
  /* 10 · divider (1 min) */
  slide6(
    2,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 2,
      title: 'Discoverability',
      question: 'Can a person tell what can be done, and how, without help?',
      learn: [
        'IN: your structure and your top 3 tasks (goal, action, feedback) from Act 1',
        'Signifiers, mappings and constraints: three ways to make the right action obvious',
        'OUT: for each top task, one signifier, one mapping and one constraint',
      ],
    },
    {
      t: 1,
      points: [
        'Act 1 ended with each team’s top three tasks written as goal, action and expected feedback, plus the places where the user could be lost.',
        'Act 2 is about the first gulf: can the person tell WHAT they can do and HOW, just by looking? That is discoverability.',
        'Thread: structure and tasks in, signifiers, mappings and constraints for the top tasks out. Act 3 will string the actions into flows.',
      ],
      script:
        'In Act 1 you wrote what your user wants to do and what they should see afterwards. Now the first question: can they tell what to press, without anyone explaining? That is discoverability. You come in with your structure and your top tasks. You go out with three tools for each task: a signifier, a mapping and a constraint.',
      tip: 'Short slide. Announce the act and ask teams to keep their top three tasks from Act 1 on the table. Nobody answers anything.',
    },
  ),

  /* 11 · spotlight: affordance vs signifier (3 min) */
  slide6(
    2,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Affordance and Signifier',
        subtitle: 'What you can do, and what shows you can',
        badge: { icon: 'eye', label: 'Key idea', value: 'Signifiers' },
      },
      statement:
        'An affordance is what an object lets you do. A signifier is the visible hint that tells you it can be done, and how.',
      points: [
        { icon: 'hand', lead: 'Affordance = possible', text: 'A flat plate lets you press it, even if nobody can see that.' },
        { icon: 'eye', lead: 'Signifier = visible', text: 'The label, the shape, the check icon: they communicate it.' },
        { icon: 'alert', lead: 'Hidden = unused', text: 'An action nobody can see is an action nobody takes.' },
      ],
      takeaway: 'Norman later corrected his own wording: for designers, the signifier is what matters.',
    },
    {
      t: 3,
      points: [
        'Affordance: a relation between a thing and a person: what the person can do with it (a handle lets you pull, a flat plate lets you press). It exists whether or not anyone notices it.',
        'Signifier: any visible or audible cue that tells people where and how to act: a label, an outline, an arrow, an icon, a state. In Norman’s later writing (The Design of Everyday Things, revised edition), signifiers are what communicate the affordance; designers add signifiers.',
        'Why the correction: in 1988 “affordance” was used loosely for “the thing looks pressable”. That is a signifier. A screen has few real physical affordances, so what people use is the signifiers.',
        'Fresh Batch example first: the grey word “ack” in a corner may technically be pressable (affordance) but nothing says so (no signifier). Then each team looks at its own project.',
      ],
      script:
        'Two words that people mix up. An affordance is what you can do with something: a flat plate lets you press it. A signifier is the visible hint that tells you so: the outline, the label, the check icon. Norman later corrected how the field used the word: the affordance can be there, but if nothing signals it, nobody finds it. In our bakery the grey word “ack” can be pressed, but nothing says so. So as designers, our job is the signifier.',
      tip: 'Read the statement, then click the three points one at a time. Before each click give 5 seconds of silent thinking (“what in my own project looks pressable?”). Nobody answers aloud. Do not call every pressable thing an affordance: say “the signifier tells you”.',
    },
  ),

  /* 12 · custom SignifierDemo (6 min) */
  slide6(
    2,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Mark Batch Done, Four Ways',
        subtitle: 'Which one can be pressed? Look from 3 metres',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'SignifierDemo',
    },
    {
      t: 6,
      points: [
        'Four versions of the control “Mark batch done”, shown as Salma sees them from 3 metres, hands floury: (A) a flat grey word “done”, (B) an outlined rectangle, (C) a large button with a check icon and “Batch done”, (D) like C but greyed with “12 min left” until the bake ends, then it lights up.',
        'First the silent think: “which ones tell you they can be pressed?”. Then “Reveal”: each card gets a verdict and a bar of how many of 12 bakers recognised it as pressable (illustrative, in our case: A 3, B 8, C 12, D 12).',
        'Version D adds the state: the signifier also says WHEN you can act (0 early presses in our case). The aha: a signifier tells you that you can act, and when.',
      ],
      script:
        'Four versions of one control: mark a batch as done. Salma is three metres away, her hands are floury. Before I show the results, think silently: which of these tell you they can be pressed? A is just a grey word: it looks like a label. B has an outline: it looks like a button. C has a big shape, a check icon and the words. D is like C, but it also tells you when: greyed with twelve minutes left, lit up when the bake ends. In our case, three of twelve bakers saw A as pressable, eight saw B, twelve saw C and D.',
      tip: 'Show the cards at 3 m first (small) and give 10 seconds of silent thinking on paper (“A, B, C or D?”). Click “Walk closer” once to show the difference from 1 m, then click “Reveal”. Click through version D’s state change last. The numbers are illustrative: say “in our case”. No question to the room.',
    },
  ),

  /* 13 · flipcards: four ways to signal an action (3 min) */
  slide6(
    2,
    'concept_model',
    {
      kind: 'flipcards',
      heading: {
        title: 'Four Ways to Signal an Action',
        subtitle: 'Shape, label, position and state',
        badge: { icon: 'shapes', label: 'Signifiers', value: '4 ways' },
      },
      cards: [
        {
          icon: 'shapes',
          term: 'Shape',
          front: 'How does it look like something you press?',
          back: 'A solid, outlined or raised form with a clear edge looks pressable. A bare word looks like a label.',
          example: 'Fresh Batch: a big plate, not a grey word.',
        },
        {
          icon: 'book',
          term: 'Label and icon',
          front: 'What does it say, in the user’s words?',
          back: 'A short verb in the user’s language, with an icon that works without reading. Numbers and icons help when reading is harder.',
          example: 'Fresh Batch: “I saw it” with a check icon.',
        },
        {
          icon: 'compass',
          term: 'Position',
          front: 'Where is it, compared to what it acts on?',
          back: 'Put the control next to the thing it changes, where the eye goes next. A control far from its target is easy to miss.',
          example: 'Fresh Batch: “Mark done” under each oven.',
        },
        {
          icon: 'zap',
          term: 'State',
          front: 'Does it show when it can or cannot be used?',
          back: 'Greyed out, lit up, or counting down: the look changes with what is possible right now.',
          example: 'Fresh Batch: greyed with “12 min left”, then lit.',
        },
      ],
      takeaway: 'A good signifier uses at least two of these together.',
    },
    {
      t: 3,
      points: [
        'Shape: the form says “I am a control”. Label and icon: it says what it does. Position: it sits near what it acts on. State: it shows whether the action is possible now.',
        'These are the four levers you have. None needs a drawing today: you will name them in words for your own tasks in the practice.',
        'Fresh Batch example: version C of the demo used shape, label and icon; version D added state. Position comes back in the next demo (mapping).',
      ],
      script:
        'Four ways to signal an action. Shape: it looks like something you press. Label and icon: it says what it does, in the user’s words. Position: it sits next to the thing it changes. State: it shows whether you can use it right now. Version D in the demo used three of the four. You will choose them for your own tasks in the practice.',
      tip: 'Flip the four cards in order. Before each flip give 5 seconds of silent thinking (“which one did version D use?”). Never ask anyone to answer aloud. Tell teams: in the practice you name these in words only, no drawing.',
    },
  ),

  /* 14 · custom MappingDemo (6 min) */
  slide6(
    2,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Three Ovens, Three Controls',
        subtitle: 'Same order as the ovens, or scrambled?',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'MappingDemo',
    },
    {
      t: 6,
      points: [
        'Three ovens in a row (Oven 1, 2, 3, left to right) and three “Mark done” controls below. A toggle switches between the same order as the ovens (natural mapping) and a scrambled order (3, 1, 2).',
        'Banner: “Mark Oven 2 as done”. “Run 12 tries” animates 12 taps: lines join each control to its oven (parallel when natural, crossing when scrambled) and wrong taps turn red. In our case: natural 0 wrong, scrambled 5 wrong.',
        'The aha: when controls are laid out like the things they control, you need no label. That is a natural mapping (the relation between controls and what they control).',
      ],
      script:
        'Three ovens in a row. Under them, three controls to mark a batch done. In the first layout the controls are in the same left to right order as the ovens. In the second, they are scrambled: three, one, two. The task: mark Oven 2 as done. Think silently: in which layout will people tap the wrong oven? Now run twelve tries. Natural order, no mistakes. Scrambled, five wrong taps in our case. The lines show why: parallel lines versus crossing lines.',
      tip: 'Start on the natural layout and give 5 seconds of silent thinking (“where would I tap for Oven 2?”). Click “Run 12 tries”, then toggle to scrambled and click “Run 12 tries” again; point at the crossing lines. Numbers are illustrative: say “in our case”. No question to the room.',
    },
  ),

  /* 15 · versus: arbitrary vs natural mapping (3 min) */
  slide6(
    2,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'Arbitrary or Natural Mapping?',
        subtitle: 'Does the layout of the controls follow the world?',
        badge: { icon: 'scale', label: 'Compare', value: 'Mapping' },
      },
      leftLabel: 'ARBITRARY MAPPING',
      rightLabel: 'NATURAL MAPPING',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'compass', left: 'Order of controls has no link to the ovens', right: 'Controls sit in the same order as the ovens' },
        { icon: 'book', left: 'You must read every label to be sure', right: 'You can tell what goes with what at a glance' },
        { icon: 'alert', left: 'Wrong taps under stress (5 of 12, in our case)', right: 'Wrong taps are rare (0 of 12, in our case)' },
        { icon: 'users', left: 'Newcomers need to be taught', right: 'Newcomers get it the first time' },
      ],
      takeaway: 'Where you cannot copy the layout, show the link: same colour, same number, same side.',
    },
    {
      t: 3,
      points: [
        'Mapping is the relation between controls and what they control (or between a control and its effect). Natural mapping uses spatial or conceptual analogy: left to left, up for more, same colour for same thing.',
        'The classic example is a stove whose burners are in a square but whose knobs are in a row: people check the labels each time. When knobs follow the burners’ layout, no label is needed.',
        'Fresh Batch example: Oven 1, 2, 3 left to right and controls in the same order. When a screen cannot copy the hall, it can copy with numbers, colours or position: Oven 2 is blue on the plan and blue on the control.',
      ],
      script:
        'Mapping is the link between a control and the thing it controls. Natural mapping means the layout of the controls follows the layout of the world: left oven, left control. Arbitrary mapping means you have to read every label to be sure. Under stress and with floury hands, nobody reads every label. If you cannot copy the layout, copy something else: the same number or the same colour on both ends.',
      tip: 'Click the switch to move from the left column to the right. Before each switch give 5 seconds of silent thinking (“where does my own project make me read a label?”). Do not ask anyone to answer aloud. Say clearly: the numbers are the case’s illustrative numbers.',
    },
  ),

  /* 16 · custom ConstraintsDemo (6 min) */
  slide6(
    2,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Enter “+60 Baguettes”',
        subtitle: 'Four versions of one form: how many errors?',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'ConstraintsDemo',
    },
    {
      t: 6,
      points: [
        'Four versions of the entry of a changed quantity: free text, numbers only, a stepper (maximum 500, steps of 10), and a stepper with a check by the head baker above twice the usual quantity.',
        '“Run 40 entries” animates scripted typos (600, “sixty”, “6O”) and counts errors per version. In our case: free text 7, numbers only 3, stepper 1, stepper plus check 0 (illustrative). In the stepper versions the typo is refused, not corrected afterwards.',
        'A time rule is added: after 03:30 the form shows “Needs Hassan’s approval”. The aha: the best error message is a design that makes the error impossible. That is a constraint: a limit that makes wrong actions hard or impossible.',
      ],
      script:
        'Same task in four versions: enter plus sixty baguettes. Version one is free text: you can type anything, even sixty in letters or a letter O for a zero. Version two accepts numbers only. Version three is a stepper that stops at five hundred. Version four adds a check by the head baker for very large changes. Think silently: how many errors in forty entries? In our case seven, three, one, and zero. And after 03:30 the form says it needs Hassan’s approval: that is a rule, built in.',
      tip: 'Show the four versions and give 10 seconds of silent thinking on paper (“errors per version?”). Click “Run 40 entries”, then point at the counters from left to right. Click the 03:30 control last. The numbers are illustrative: say “in our case”. No question to the room.',
    },
  ),

  /* 17 · tiles: four kinds of constraint (3 min) */
  slide6(
    2,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'Four Kinds of Constraint',
        subtitle: 'Limits that make the wrong action hard or impossible',
        badge: { icon: 'flag', label: 'Constraints', value: '4 kinds' },
      },
      tiles: [
        {
          icon: 'hand',
          name: 'Physical',
          tells: 'The shape or size only allows the right action',
          when: 'A plug fits one way; a stepper stops at 500.',
          tag: 'Shape',
        },
        {
          icon: 'brain',
          name: 'Logical',
          tells: 'Common sense leaves only one option',
          when: 'Three ovens, three controls: the last one left goes last.',
          tag: 'Sense',
        },
        {
          icon: 'users',
          name: 'Cultural',
          tells: 'Habits and conventions guide the choice',
          when: 'Red means stop, green means done; reading direction.',
          tag: 'Habit',
        },
        {
          icon: 'landmark',
          name: 'Rule',
          tells: 'A business rule the system enforces',
          when: 'After 03:30 a change needs Hassan’s approval.',
          tag: 'Policy',
        },
      ],
      takeaway: 'Prefer a constraint to an error message: stop the slip before it happens.',
    },
    {
      t: 3,
      points: [
        'Norman’s constraint types are physical, semantic, cultural and logical. Here we group them for the practice as four plain kinds: physical (the form allows only the right thing), logical (reasoning leaves one option), cultural (conventions and habits) and rule (a business or safety rule the system enforces; for example a “forcing function” that blocks a step until a condition is met).',
        'The rule kind is our practical addition (it is how a business policy becomes part of the design); do not present it as one of Norman’s own four.',
        'Fresh Batch example: the stepper (physical), the last free oven (logical), green for done (cultural), the 03:30 approval (rule). Cultural constraints depend on the audience: test them (Arabic and French readers may expect different directions).',
      ],
      script:
        'Constraints are limits that make the wrong action hard or impossible. Four kinds. Physical: the shape only allows the right thing, like our stepper that stops at five hundred. Logical: common sense leaves one option, like the last free oven. Cultural: habits, like green for done. Rule: a business rule that the system enforces, like the approval after 03:30. For each of your tasks you will choose one.',
      tip: 'Click the four tiles in order. Before each click give 5 seconds of silent thinking (“which constraint is the stepper?”). Nobody answers aloud. Be clear: rule is a practical category for our work, not one of Norman’s four terms.',
    },
  ),

  /* 18 · activity: signifier, mapping, constraint per task (9 min) */
  slide6(
    2,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Signifier, Mapping, Constraint',
        subtitle: 'For each top task, make the right action obvious',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 9 min' },
      },
      label: 'Practice · Act 2',
      chip: 'TEAM OF TWO · 9 MINUTES',
      title: 'Name what shows, links and limits, for your top 3 tasks',
      steps: [
        { text: 'Take your **top three tasks** from Act 1 (goal, action, expected feedback). Write each task on a line. Together, **1 minute**.' },
        { text: 'For each task write **one signifier** (what shows that the action is possible and how: shape, label, position or state), **one mapping** (how the control matches what it controls) and **one constraint** (physical, logical, cultural or rule). **Words only, no drawing**. About **6 minutes**.' },
        { text: 'Check each line: is the signifier **visible from where your user stands**? Does the constraint block a **real slip** from your notes? Fix one weak line. About **2 minutes**.' },
      ],
      timerSeconds: 540,
      timerLabel: 'Practice Clock',
      goal: 'Decide, for each top task, how your user will know what to press, which control goes with what, and what is made impossible.',
      output: 'Three lines on paper (one per task), each with one signifier, one mapping and one constraint, in words.',
    },
    {
      t: 9,
      points: [
        'Input: each team’s top three tasks from Act 1 and the Structure Pack from Session 5. The broken interface they started from is never changed.',
        'Model first (done on slides 12, 14 and 16): “Confirm a change was seen”: signifier = a big button “I saw it” with a check icon (and its state); mapping = one control per station in the station’s own place, same number on both ends; constraint = the button works once, and after 03:30 changes need Hassan’s approval.',
        'Words only: no screens, no drawings. Write plain sentences such as “the Done button is greyed with the minutes left”. Check against the evidence in their Session 3 notes: where the user stands, what the hands are doing, which language.',
      ],
      script:
        'Nine minutes, at your table. Take your top three tasks. For each one, write three things in words. One signifier: what shows the action can be done and how. One mapping: how the control matches the thing it controls. One constraint: what is made impossible or hard. For the bakery: signifier, a big button “I saw it” with a check; mapping, the same number on the control and the station; constraint, it can be pressed once. Words only, no drawing.',
      tip: 'Start the timer. Say at minute 1: tasks written. At minute 7: check your lines against where your user stands. Walk the room; if a team writes “make it clear”, ask quietly “clear how? what would the user see?”. Never ask a team to read its lines aloud.',
    },
  ),

  /* 19 · activity: partner check, silent on paper (5 min) */
  slide6(
    2,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Can a Newcomer Tell?',
        subtitle: 'A silent check on paper, with your partner',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 5 min' },
      },
      label: 'Practice · Act 2',
      chip: 'TEAM OF TWO · 5 MINUTES',
      title: 'Check: what to press, without any help',
      steps: [
        { text: '**Swap your papers**. Read your partner’s line for the **first task**, **in silence**. Imagine you have never seen their interface. Do not ask any question. About **1 minute** per task is enough.' },
        { text: 'For each task write **one word on the paper**: **YES** if a newcomer could tell what to press without help, **MAYBE** or **NO** if not, with **one short reason** (for example “no hint that it can be pressed”).' },
        { text: '**Swap back**, read the verdicts in silence, and **fix the weakest line** (add a signifier, a clearer mapping or a stronger constraint). Everything stays on paper and in words.' },
      ],
      timerSeconds: 300,
      timerLabel: 'Practice Clock',
      goal: 'Find, with a fresh pair of eyes, any task where a newcomer could not tell what to press, and fix the weakest one.',
      output: 'Your three lines with a partner’s verdict (YES, MAYBE or NO) and a reason, and one improved line.',
    },
    {
      t: 5,
      points: [
        'Input: the three lines from the previous practice (signifier, mapping, constraint per top task). The check is silent and written, so nobody has to explain or defend anything aloud.',
        'The question is the one on the slide: could a newcomer tell what to press without help? It is a fast version of a discoverability test; the real one (with two people from the audience) is part of the Milestone 6 homework.',
        'Fresh Batch example: a newcomer reading “I saw it, with a check, one per station” says YES; a line that says “a small link in the corner” gets a NO and the reason “no hint it can be pressed”.',
      ],
      script:
        'Five minutes, in silence. Swap your papers. Read your partner’s lines as if you had never seen the interface. For each task write one word: yes, maybe or no. Yes means a newcomer could tell what to press without help. Add a short reason. Then swap back, read, and fix the weakest line. Do not explain your line. If it needs an explanation, that is the answer.',
      tip: 'Start the timer. Say at minute 1: swap and read in silence. At minute 3: swap back. At minute 4: fix one line. Walk the room; if a partner starts explaining, quietly say “if it needs explaining, mark it MAYBE”. Say this check is not the real test: that is homework. Never ask a team to share its verdicts aloud.',
    },
  ),
];
