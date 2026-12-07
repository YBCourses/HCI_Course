import { slide8 } from '../session8Helpers';
import type { Slide8 } from '../session8Types';

/**
 * Session 8, act 1 · BRIDGE: THREE PACKS, ONE PROTOTYPE (30 min). See course/teacher/session8-plan.md.
 * Feeds from: the Structure Pack, the Interaction Pack and the Interface Pack (all three).
 * Output: each team knows which task flow it will prototype, and its screens, states and key layout.
 * Minutes: 1 + 3 + 7 + 3 + 4 + 3 + 4 + 5 = 30.
 */
export const ACT_1_SLIDES: Slide8[] = [
  // 1 · hero
  slide8(
    1,
    'title',
    {
      kind: 'hero',
      sessionLabel: 'SESSION 08',
      pill: 'Master Course · Human-Centered Systems',
      title: 'Prototype',
      subtitle: 'Paper · Clicks · Fidelity',
      cta: 'Begin Session 8',
    },
    {
      t: 1,
      points: [
        'This is the Session 7 teaser made real: “Prototype”. For seven sessions we described people, needs, screens, behaviour and looks. Today we make something people can try.',
        'A prototype is not a smaller product. It is a question you can ask people: “can you do this task with it?”.',
        'Everything is done in teams of two at your own table. The lecturer runs all demos. All hands-on work comes at the end, in the studio. Nobody has to speak in front of the room.',
      ],
      script:
        'Last week we gave the Fresh Batch Board a look. Today we build something you can put in front of a person and watch. We start with paper, then grey clickable screens, then the real look, and we test at every step. Your three packs are the raw material. First, a quick check that you remember what is in them.',
      tip: 'Start on time. Say that the lecturer runs all demos, that nobody presents, and that the practical work is in the last 100 minutes. Mention the paper and a marker are needed later.',
    },
  ),

  // 2 · quiz (silent recall of the three packs)
  slide8(
    1,
    'question',
    {
      kind: 'quiz',
      heading: {
        title: 'Three Packs: Which Answers What?',
        subtitle: 'Think in silence, then click to reveal',
        badge: { icon: 'brain', label: 'Retrieval practice', value: '3 minutes' },
      },
      items: [
        {
          q: 'Which screens exist, and what are they called?',
          a: 'The **Structure Pack** (S5): in our case NOW, ORDERS, PACKING AND LOADING and NIGHT RECORD.',
        },
        {
          q: 'What happens when someone taps or when something fails?',
          a: 'The **Interaction Pack** (S6): flows, six states, feedback in 0.1 s, 1 s, 10 s, undo for 8 s.',
        },
        {
          q: 'How does it look and read, from 3 m, in glare?',
          a: 'The **Interface Pack** (S7): type scale, spacing, a palette with contrast checks, NOW on a grid.',
        },
      ],
    },
    {
      t: 3,
      points: [
        'Structure Pack = which screens exist. Interaction Pack = what happens when people act. Interface Pack = how it looks and reads. These three phrases are the whole session.',
        'Fresh Batch: Structure gave the tree (NOW as home), Interaction gave the 4-step flow “Handle a late change” and six states of “I saw it”, Interface gave a type scale (base 32, ratio 1.25), spacing 8 inside and 24 between, and a palette with roles.',
        'Teams: look at your own three packs at your table. If one answer felt fuzzy, note it: you will need it in the studio.',
      ],
      script:
        'Three questions, three packs. Which screens exist? What happens when someone acts? How does it look and read? Think of the pack that answers each one before I reveal it. Remember the three short phrases: which screens exist, what happens when people act, how it looks and reads. We will use them all day.',
      tip: 'Stay silent for 30 seconds on each question, then click to reveal. If teams brought their packs, tell them to glance at the pack named in each answer. Never call on anyone.',
    },
  ),

  // 3 · custom PacksMapDemo
  slide8(
    1,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Three Packs, One Prototype',
        subtitle: 'What each pack hands to the prototype',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'PacksMapDemo',
    },
    {
      t: 7,
      points: [
        'Three tiles: Structure Pack, Interaction Pack, Interface Pack, and an empty PROTOTYPE tile below. “Next pack” lights one pack and shows its Fresh Batch contents; an arrow drops a labelled piece into the prototype: “screens”, “flow and states”, “look”.',
        'Structure hands over the screens (NOW, ORDERS, PACKING AND LOADING, NIGHT RECORD). Interaction hands over the 4-step flow and the six states of “I saw it”. Interface hands over the type scale 32/40/50/63/78, spacing 8 inside and 24 between, the palette roles with icon plus word, and NOW on 12 columns.',
        'The aha: the prototype is built FROM the packs. Nothing is invented from zero. The final tile shows a mini strip of four screens: “Three packs, one prototype”. This demo draws from all three packs.',
      ],
      script:
        'Here are your three packs and an empty prototype tile. Before each click, think in silence: what does this pack hand to the prototype? Structure hands over the screens. Interaction hands over what happens when people tap. Interface hands over how it looks and reads. At the end the prototype is made of four screens, one flow, and a look, and we invented none of it today.',
      tip: 'Show the silent hint (10 seconds). Click “Next pack” once per pack; before each click give 5 seconds of silent thinking. Use “Back” if someone looks puzzled. End on the final strip, then “Reset”. Nobody answers aloud.',
    },
  ),

  // 4 · journey: the thread
  slide8(
    1,
    'concept_model',
    {
      kind: 'journey',
      heading: { title: 'The Thread to a Prototype', subtitle: 'Evidence, need, structure, behaviour, look, prototype' },
      steps: [
        {
          icon: 'users',
          title: 'Evidence',
          short: 'People and users, seen first-hand',
          detail: 'Limits of people (S2) and two nights of watching (S3). Note 8: “I read the numbers, the French words I guess.”',
        },
        {
          icon: 'target',
          title: 'Need',
          short: 'What must be true: 12 requirements',
          detail: 'Five Musts. R2: a late change reaches every station within a minute. This is the task we will prototype.',
        },
        {
          icon: 'compass',
          title: 'Structure',
          short: 'Which screens exist (Structure Pack)',
          detail: 'Four groups: NOW, ORDERS, PACKING AND LOADING, NIGHT RECORD. Tells the prototype which screens exist.',
        },
        {
          icon: 'hand',
          title: 'Behaviour',
          short: 'What happens when people act (Interaction Pack)',
          detail: 'A late change in 4 steps, six states of “I saw it”, undo for 8 s. Tells the prototype what happens.',
        },
        {
          icon: 'eye',
          title: 'Look',
          short: 'How it looks and reads (Interface Pack)',
          detail: 'Type scale, spacing, palette with contrast, NOW on a grid. Applied last, once the flow works.',
        },
        {
          icon: 'layers',
          title: 'Prototype',
          short: 'Something people can try, today',
          detail: 'Paper, then low, mid and high fidelity of one task flow. Not a product: a question for a tester.',
        },
      ],
      footer: 'Each step keeps the promise of the one before.',
    },
    {
      t: 3,
      points: [
        'The thread in six words: evidence, need, structure, behaviour, look, prototype. Structure, Behaviour and Look are the three packs; the prototype is where they meet and get tried by a person.',
        'Each pack feeds the prototype in a different way. Structure Pack: which screens exist. Interaction Pack: what happens when people act. Interface Pack: how it looks and reads. Evidence and need tell us which task is worth prototyping.',
        'Fresh Batch: the task is “Handle a late change” (R2). Without the earlier steps we would be drawing screens from our own imagination, which is exactly the mistake of Session 3: you are not the user.',
      ],
      script:
        'Six steps on one thread. Evidence, need, structure, behaviour, look, and now the prototype. Before I click each step, think of one Fresh Batch fact that belongs to it. Notice the three middle steps are your three packs, and the last step is where they finally meet a person. A prototype is where all the earlier work gets tried instead of just argued about.',
      tip: 'Click the six steps in order. Before each click, 5 seconds of silent thinking: one Fresh Batch fact for this step. On the last step say “this is today”. Nobody answers aloud.',
    },
  ),

  // 5 · spotlight: Fresh Batch on one page
  slide8(
    1,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Fresh Batch: Handle a Late Change',
        subtitle: 'One task flow, seen through the three packs',
      },
      statement:
        'It is 03:20. Shop 14 asks for 60 more baguettes. Every station must see the change, and each baker must tap “I saw it”.',
      points: [
        { icon: 'compass', lead: 'Screens (Structure Pack)', text: 'ORDERS for Nadia, then NOW at each oven: 4 screens.' },
        { icon: 'hand', lead: 'Flow (Interaction Pack)', text: 'Send change, see the banner, tap “I saw it”, “4 of 4 seen”.' },
        { icon: 'eye', lead: 'Look (Interface Pack)', text: 'Big type for 3 m, green “Seen 03:41”, icon plus word.' },
      ],
      takeaway: 'One task, four screens, three packs: this is our prototype.',
    },
    {
      t: 4,
      points: [
        'The Fresh Batch task flow for the whole session, “Handle a late change” (R2), in its proposed 4-step version. Screen 1 ORDERS (Nadia): shop 14, Baguette, 60, “Send change”. Screen 2 NOW: the NEW banner and the button “I saw it”. Screen 3 NOW after the tap: green “Seen 03:41”, “3 of 4 stations have seen it”. Screen 4 NOW at Hassan: “4 of 4 seen”, undo for 8 s.',
        'Which pack gives what: Structure Pack = which screens exist (ORDERS and NOW). Interaction Pack = what happens when people act (the 4 steps, the six states, feedback, undo). Interface Pack = how it looks and reads (size, spacing, colour roles, the 12-column grid).',
        'Numbers are illustrative, in our case. Teams will do the same with their own project: one task flow, 3 to 5 screens. The task is the same for all fidelities, so we can compare them.',
      ],
      script:
        'The lecturer’s example for the whole day. It is twenty past three. Shop 14 asks for sixty more baguettes. Nadia sends the change from the ORDERS screen. Every oven station sees a banner and taps “I saw it”. Hassan sees four of four. That is four screens and four steps. Before each click, think which pack answers each part: which screens, what happens, how it looks.',
      tip: 'Read the statement, then click once per point. Before each click, 5 seconds of silent thinking: which pack is this? At the end say “same task, four fidelities, all day”. Nobody answers aloud.',
    },
  ),

  // 6 · versus: decided vs tested
  slide8(
    1,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'Already Decided and Still to Test',
        subtitle: 'What the packs settled, and what a prototype asks',
        badge: { icon: 'scale', label: 'Compare', value: 'Decided vs tested' },
      },
      leftLabel: 'DECIDED (THE THREE PACKS)',
      rightLabel: 'A PROTOTYPE WILL TEST',
      leftTone: 'good',
      rightTone: 'warn',
      rows: [
        { icon: 'compass', left: 'Screens: ORDERS and NOW exist', right: 'Can people find the right screen?' },
        { icon: 'hand', left: 'Flow: 4 steps, undo for 8 s', right: 'Do they do the 4 steps without help?' },
        { icon: 'target', left: 'Six states, with real words', right: 'Do they understand each state?' },
        { icon: 'eye', left: 'Type 32 to 78, palette, grid', right: 'Can it be read from 3 m in glare?' },
      ],
      takeaway: 'The packs say what to build. The prototype asks if people can use it.',
    },
    {
      t: 3,
      points: [
        'Left column: decisions already made. Structure Pack: the screens. Interaction Pack: the flow and the states. Interface Pack: the type scale, spacing, palette and grid. These are decisions on paper, in words and numbers.',
        'Right column: what only people can tell us. Decisions are guesses until someone tries them. A prototype turns each decision into a question: can they find it, do it, understand it, read it?',
        'Rule stated here: Structure and Interaction decide WHAT to build; Interface decides how READABLE it is. A clickable prototype is not a visual design: it tests flow and behaviour; the look is applied last.',
      ],
      script:
        'On the left, what your three packs already decided. On the right, what a prototype is for: asking people. Every row on the left is a guess until someone tries it. Think of one decision in your own packs that you are not sure about. That is the one a prototype can test. And remember: a clickable prototype is not a visual design. We test the flow first, and the look comes last.',
      tip: 'Show the left column, then switch to the right. Before each switch, 5 seconds of silent thinking. Do not ask anyone to answer aloud. Tell teams to keep their uncertain decision in mind for slide 8.',
    },
  ),

  // 7 · custom ProcessMapPrototype
  slide8(
    1,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: You Are Here',
        subtitle: 'After Session 7, the Prototype comes next',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'ProcessMapPrototype',
    },
    {
      t: 4,
      points: [
        'The process map of the whole course with “you are here” on the Prototype (Session 8). Done: Humans, User, Need, Structure, Interaction, Interface. Next: Evaluation (Session 9).',
        'The prototype stage takes all three packs as input: Structure Pack, Interaction Pack and Interface Pack. It produces the Prototype Pack: paper photos, four screens, a task script, quick-test notes and a decision list (kept, changed, dropped).',
        'The Prototype Pack goes to Session 9, where it is evaluated properly with task completion and scores. Teams: the broken interface is never modified; your own packs are the real input.',
      ],
      script:
        'The map of the whole course. We are here: after Session 7. Behind us, six stages done, each with its pack. Look at the arrow into the Prototype stage: it carries all three packs. And look at what comes out: a Prototype Pack, which goes to Session 9, where we evaluate it properly. Think in silence: which of your three packs is thinnest, the one you will have to guess from?',
      tip: 'Click through the stages in order, pausing 5 seconds of silent thinking on the Interface stage and on the Prototype stage. Point to the banner “Out of Session 8”. Nobody answers aloud.',
    },
  ),

  // 8 · activity: choose your task flow
  slide8(
    1,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Pick Your Task Flow',
        subtitle: 'Screens, states and key layout from your packs',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 5 min' },
      },
      label: 'Practice · Act 1',
      chip: 'TEAM OF TWO · 5 MINUTES',
      title: 'Choose the one task flow you will prototype',
      steps: [
        { text: 'Alone and in silence (**2 minutes**), choose **one task flow** from your Interaction Pack that matters most for your users.' },
        { text: 'In turn (**2 minutes**), list its **3 to 5 screens** from your Structure Pack and name the **states** each one needs (ready, working, done, failed, offline, empty).' },
        { text: 'Note which **key screen layout** from your Interface Pack you will reuse. Write the task as one plain sentence.' },
      ],
      timerSeconds: 300,
      timerLabel: 'Practice Clock',
      goal: 'Choose one task flow and know which screens, states and layout you will prototype today.',
      output: 'One sentence for the task, a list of 3 to 5 screens with their states, and the key layout, all on paper.',
    },
    {
      t: 5,
      points: [
        'Each team uses its own project and its three packs. Input: the Structure Pack (which screens exist), the Interaction Pack (what happens when people act) and the Interface Pack (how it looks and reads). Output: one task flow, with 3 to 5 screens.',
        'Fresh Batch example (lecturer-run, on screen): the task “Handle a late change”; 4 screens (ORDERS, NOW, NOW after the tap, NOW at Hassan); states needed: ready, working, done, failed, offline, empty; key layout: NOW on 12 columns. The task sentence: “A change just arrived. Find out what it is and tell the board you saw it.”',
        'Pick a flow that is short and central. One flow done well beats three half-done. This page is kept for the studio at the end of the session; the whole session builds this one flow at four fidelities. Everything stays on paper for now.',
      ],
      script:
        'Five minutes at your table. First, two minutes alone and in silence: choose the one task flow from your Interaction Pack that matters most. Then tell your partner, and list the three to five screens it needs from your Structure Pack, with the states each one needs. Last, note which key layout from your Interface Pack you will reuse. For the bakery it is: handle a late change, four screens. Nobody presents to the room.',
      tip: 'Walk the room and read over shoulders. Quiet prompts: “which task would hurt most if it failed?”, “how many screens does it touch?”. Never ask a team to speak aloud. Announce the time at 2 minutes (switch to the list) and at 1 minute. Tell teams to keep this page for the studio.',
    },
  ),
];
