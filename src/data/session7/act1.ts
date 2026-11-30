import { slide7 } from '../session7Helpers';
import type { Slide7 } from '../session7Types';

/**
 * Session 7, act 1 · BRIDGE: THE WHOLE STORY SO FAR (40 min). See course/teacher/session7-plan.md.
 * One homogeneous replay of Sessions 1 to 6 on the Fresh Batch case (session7-case.md "Input").
 * Input: each team's Structure Pack and Interaction Pack. Output: the whole chain in the head, and the list of
 * Musts and constraints that affect the LOOK.
 * Minutes: 1 + 4 + 8 + 3 + 3 + 3 + 4 + 4 + 6 + 4 = 40.
 */
export const ACT_1_SLIDES: Slide7[] = [
  // 1 · hero
  slide7(
    1,
    'title',
    {
      kind: 'hero',
      sessionLabel: 'SESSION 07',
      pill: 'Master Course · Human-Centered Systems',
      title: 'Interface',
      subtitle: 'Type · Space · Colour · Grids',
      cta: 'Begin Session 7',
    },
    {
      t: 1,
      points: [
        'This is the Session 6 teaser made real: “Interface”. For six sessions we worked on people, needs, structure and behaviour. Today, for the first time, we work on how the interface LOOKS.',
        'We still do not draw screens. Your work is a style sheet in words, numbers and tables, plus one key-screen layout made only of rectangles and words.',
        'Everything is done in teams of two at your own table. Nobody has to speak in front of the room.',
      ],
      script:
        'Last week we described how the Fresh Batch Board behaves. Today we give it a look: letters people can read from three metres, space that groups things, colours that carry meaning, and a grid that holds it all together. First, we replay the whole story so far, in forty minutes, so that everybody holds the full chain in their head.',
      tip: 'Start on time. Say that the lecturer runs all demos, teams work at their own tables, and nobody presents. Announce that the first 40 minutes are a replay, not new content.',
    },
  ),

  // 2 · quiz (silent recall of the chain)
  slide7(
    1,
    'question',
    {
      kind: 'quiz',
      heading: {
        title: 'The Chain So Far: Recall',
        subtitle: 'Write your answers on paper first, then compare',
        badge: { icon: 'brain', label: 'Retrieval practice', value: '4 minutes' },
      },
      items: [
        {
          q: 'HUMANS AND USER (S2, S3): what did they give us?',
          a: 'The **limits of people** (about 0.25 s to react, about 4 chunks) and an **audience profile** from 12 notes.',
        },
        {
          q: 'NEED (S4): what did it give us?',
          a: 'Personas, a journey and **12 requirements**, 5 of them Musts. R1: read the next batch from 3 m in 3 s.',
        },
        {
          q: 'STRUCTURE (S5): what did it give us?',
          a: 'An **inventory of 19 things**, grouped in a tree: NOW, ORDERS, PACKING AND LOADING, NIGHT RECORD.',
        },
        {
          q: 'INTERACTION (S6): what did it give us?',
          a: '**Flows, states and feedback**: 4 steps for a late change, six states of “I saw it”, undo for 8 s.',
        },
      ],
    },
    {
      t: 4,
      points: [
        'Four steps, one chain: Humans and User gave the limits of people and an audience profile, Need gave the requirements, Structure gave the tree, Interaction gave flows, states and feedback. Each stage used the output of the one before.',
        'Fresh Batch: the bakery has 8 people on the night shift, 30 shops and 4 hotels, and the vans leave at 06:00. All numbers are illustrative, in our case.',
        'Today’s input is each team’s Structure Pack and Interaction Pack. If an answer felt fuzzy, look at that stage again tonight.',
      ],
      script:
        'Two minutes alone with a sheet of paper. For each of the four steps, write what it gave us: one line each. No phones. Then compare with your partner for two minutes. I will show the answers one by one afterwards. The ones that felt fuzzy are the ones to look at again, because today we use all of them at once.',
      tip: 'Stay silent for the first 2 minutes, then give 2 minutes for pairs to compare on paper. Reveal the answers one by one after the pause. Never call on anyone.',
    },
  ),

  // 3 · custom RecapChainDemo
  slide7(
    1,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Seven Stages, One Story',
        subtitle: 'What each stage handed to the next',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'RecapChainDemo',
    },
    {
      t: 8,
      points: [
        'The Fresh Batch chain in one view: Idea, Humans (S2), User (S3), Need (S4), Structure (S5), Interaction (S6), and Interface (S7) waiting, greyed. “Next stage” lights one tile and shows its question, its artifact and the one fact that matters for the look.',
        'Each arrow carries what the stage handed on: limits of people, then an audience profile, then requirements, then a tree, then flows and states. Fact for the look: note 8, “I read the numbers, the French words I guess”; R1, 3 m in 3 s; four sections; six states.',
        'The aha: the course is one chain, and each stage’s output is the next stage’s input. The Interface stage has to keep every fact the earlier stages found. “Show all” gives the table view at the end.',
      ],
      script:
        'Here is the whole story in one row. We start with an idea: a shared board that tells the night team what to bake next. Then humans, user, need, structure, interaction. Each tile gives something to the next one. Before each click, think in silence: what did this stage give to the next? The last tile is grey: the look. It has to keep everything the earlier tiles found: readable from three metres, numbers and icons first, two languages, glare and flour.',
      tip: 'Start with the silent hint (10 seconds). Click “Next stage” once per tile; before each click give 5 seconds of silent thinking about what that stage gave. Pause on the arrows (“gave: ...”). At the end click “Show all”, then Reset. Nobody answers aloud.',
    },
  ),

  // 4 · journey: the thread
  slide7(
    1,
    'concept_model',
    {
      kind: 'journey',
      heading: { title: 'The Thread of the Course', subtitle: 'Evidence, need, structure, behaviour, look' },
      steps: [
        {
          icon: 'users',
          title: 'Evidence',
          short: 'People and users, seen first-hand',
          detail: 'Limits of people (S2) and two nights of watching (S3). Note 8: “I read the numbers, the French words I guess.” Everything starts here.',
        },
        {
          icon: 'target',
          title: 'Need',
          short: 'What must be true: 12 requirements',
          detail: 'Hassan and Salma, a journey that bottoms out at 03:30, five Musts. R1: the next batch readable from 3 m in 3 s.',
        },
        {
          icon: 'compass',
          title: 'Structure',
          short: 'Where things live, and their names',
          detail: '19 things in four groups: NOW, ORDERS, PACKING AND LOADING, NIGHT RECORD. Tree-test fix: change one thing at a time.',
        },
        {
          icon: 'hand',
          title: 'Behaviour',
          short: 'What happens when someone acts',
          detail: 'A late change: 9 steps today, 4 proposed. Six states of “I saw it”. Feedback in 0.1 s, 1 s, 10 s. Undo for 8 s.',
        },
        {
          icon: 'eye',
          title: 'Look',
          short: 'What it looks like: type, space, colour',
          detail: 'Today: make all of it readable from 3 m, in two languages, with floury hands, in glare and flour haze. Session 7.',
        },
      ],
      footer: 'Each step keeps the promise of the one before.',
    },
    {
      t: 3,
      points: [
        'The thread in five words: evidence, need, structure, behaviour, look. Evidence merges Sessions 2 and 3; each later step answers the question left open by the one before it.',
        'Evidence says what is true. Need says what must be true. Structure says where things are. Behaviour says what happens when someone acts. Look says how all of it is seen. If a step is skipped, the next one guesses.',
        'Fresh Batch: the “look” step is not decoration. R1, R5, R6, R2 and R9 (readable from 3 m, no touch, numbers and icons, changes impossible to miss without sound) are all decided by type, space, colour and layout.',
      ],
      script:
        'Five steps on one thread. Evidence: who are these people, what do they really do. Need: what must be true. Structure: where things live and how they are named. Behaviour: what happens when someone acts. And now the look. Before I click each step, think of one Fresh Batch fact that belongs to it. Notice that the look is not decoration: it is how all the earlier work reaches the baker’s eyes.',
      tip: 'Click the five steps in order. Before each click, 5 seconds of silent thinking: one Fresh Batch fact for this step. On the last step, say that the Interface Pack is today’s output. Nobody answers aloud.',
    },
  ),

  // 5 · flipcards: Sessions 1 to 3
  slide7(
    1,
    'concept_model',
    {
      kind: 'flipcards',
      heading: {
        title: 'Sessions 1 to 3 in Four Cards',
        subtitle: 'The foundations under everything else',
        badge: { icon: 'layers', label: 'Foundations', value: '4 ideas' },
      },
      cards: [
        {
          icon: 'brain',
          term: 'People have limits',
          front: 'What can a baker not do at 03:30?',
          back: 'React in less than about a quarter of a second, hold more than about 4 chunks in mind, or read small text at the edge of vision.',
          example: 'Fresh Batch: the whiteboard fails all three.',
        },
        {
          icon: 'users',
          term: 'You are not the user',
          front: 'Who decides what the baker needs?',
          back: 'Not us. We see our own world. The baker lives in dust, noise, heat and floury gloves. Only evidence tells us what that is like.',
          example: 'Fresh Batch: Salma, “My hands are never clean.”',
        },
        {
          icon: 'eye',
          term: 'Ask and watch',
          front: 'What do people say, and what do they do?',
          back: 'People say one thing and do another. We ask (interviews) and we watch (shadowing, think-aloud), and we compare both.',
          example: 'Fresh Batch: 2 nights, 3 interviews, 12 notes.',
        },
        {
          icon: 'chart',
          term: 'Patterns draw a profile',
          front: 'What do twelve notes say together?',
          back: 'Group notes into patterns, write insights as sentences, and describe the audience as a group, not as one average person.',
          example: 'Fresh Batch: 8 people, hands busy, 2 to 4 m away.',
        },
      ],
      takeaway: 'Everything in the Interface Pack must trace back to evidence.',
    },
    {
      t: 3,
      points: [
        'Session 1: why interfaces fail (the two gulfs). Session 2: the limits of people (reaction time, working memory, vision). Session 3: you are not the user, so ask and watch, then find patterns and write an audience profile.',
        'These four cards are the base: today every choice about size, space and colour is a response to a limit of people or a fact seen in the hall. “I read the numbers, the French words I guess” (note 8) is a fact; “the board should look modern” is not.',
        'Teams: the same four cards apply to your own project. Your Session 3 notes and the limits of your own users are the evidence.',
      ],
      script:
        'Four cards for three sessions. People have limits. You are not the user. Ask, and also watch. And patterns turn notes into a profile. Before each flip, think of one bakery example. These are the foundations. Every colour, size and gap we choose today must trace back to one of them, or to a requirement built on them.',
      tip: 'Flip the four cards in order. Before each flip, 5 seconds of silent thinking: one bakery example. Do not re-teach: one minute per card at most. Nobody answers aloud.',
    },
  ),

  // 6 · versus: decided vs undecided
  slide7(
    1,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'Decided and Still Open',
        subtitle: 'What the first six sessions settled, and what they did not',
        badge: { icon: 'scale', label: 'Compare', value: 'Decided vs open' },
      },
      leftLabel: 'DECIDED (SESSIONS 1 TO 6)',
      rightLabel: 'STILL OPEN: THE LOOK',
      leftTone: 'good',
      rightTone: 'warn',
      rows: [
        { icon: 'target', left: 'Need: R1 to R12, five Musts', right: 'How big must the letters be for 3 m?' },
        { icon: 'compass', left: 'Structure: four sections, 19 things', right: 'What is seen first on the NOW screen?' },
        { icon: 'hand', left: 'Behaviour: six states of “I saw it”', right: 'How does each state look, in which colour?' },
        { icon: 'book', left: 'Labels in Arabic and French, numbers first', right: 'How does the layout work right to left?' },
      ],
      takeaway: 'Six sessions told us what and where. The look is how it is seen.',
    },
    {
      t: 3,
      points: [
        'Left column: what is already decided. Need (R1 to R12, five Musts), structure (the tree and the labels), behaviour (flows, the six states of “I saw it”, feedback times, the error plan).',
        'Right column: the questions nobody has answered yet. Each one is a question about how things are seen: size, order of attention, colour, layout and direction.',
        'Teams: do the same for your own project. List your decided items on the left and the look questions you can already see on the right; you will answer them over the next four acts.',
      ],
      script:
        'On the left, everything we already decided. On the right, the questions that are still open. Notice that every row on the right is about how something is seen: letter size, what is seen first, colour for each state, and layout in two languages. Nobody has answered these yet. That is today. Before I switch, think of one open question about your own project.',
      tip: 'Show the left column first, then switch to the right column. Before each switch, 5 seconds of silent thinking. Do not ask anyone to answer aloud. Tell teams that the right column becomes their working questions for the day.',
    },
  ),

  // 7 · spotlight: Fresh Batch on one page
  slide7(
    1,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Fresh Batch on One Page',
        subtitle: 'Who, where, what happens, and what the look must do',
      },
      statement:
        'The look must keep every promise made so far: the next batch readable from 3 metres in 3 seconds, in two languages, with floury hands, in glare and flour haze.',
      points: [
        { icon: 'users', lead: 'Who and what they need', text: '8 night staff must see the next batch and each change, at a distance.' },
        { icon: 'compass', lead: 'Where things are', text: 'NOW, ORDERS, PACKING AND LOADING, NIGHT RECORD.' },
        { icon: 'hand', lead: 'What happens', text: 'One tap on “I saw it”: green, “Seen 03:41”, 3 of 4 stations.' },
      ],
      takeaway: 'The look is how all of this is read, from 3 m, in 3 s.',
    },
    {
      t: 4,
      points: [
        'One page for the case. Who: night-shift staff, hands busy, 2 to 4 m from the board. Need: R1 (3 m in 3 s), R2 (changes reach everyone in a minute). Structure: four sections, NOW as home. Behaviour: “I saw it” turns green with “Seen 03:41” and a counter “3 of 4 stations”.',
        'What the look must achieve: readable from 3 m in 3 s (R1); nothing to touch to read (R5); numbers and icons first (R6); changes impossible to miss without sound (R2, R9); works in Arabic and French; survives glare, flour haze and heat.',
        'Each of these six requirements is the target of one act: type (R1), space and hierarchy (R2, R9), colour and contrast (R6, glare), grids and layout (languages, reading direction).',
      ],
      script:
        'Fresh Batch on one page. Who and what they need: eight people on the night shift, standing, hands busy, two to four metres from the board, who must see the next batch and every change. Where things are: four sections. What happens: one tap on “I saw it”. And so the look must achieve one thing: all of that readable from three metres, in three seconds, in two languages, through glare and flour haze. Before each click, think which of the three facts matters most for the look.',
      tip: 'Read the statement, then click once per point. Before each click, give 5 seconds of silent thinking. At the end, read the takeaway slowly: it is the brief for the whole session. Nobody answers aloud.',
    },
  ),

  // 8 · custom ProcessMapInteraction
  slide7(
    1,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: You Are Here',
        subtitle: 'After Session 6, the Interface comes next',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'ProcessMapInteraction',
    },
    {
      t: 4,
      points: [
        'The process map of the whole course, with “you are here” after Session 6 (Interaction). Done: Humans, User, Need, Structure, Interaction. Next: Interface (S7), then Prototype (S8).',
        'Each stage has an input, an output and a Fresh Batch artifact. Interaction gave flows for the top tasks, a state table, feedback rules and an error plan: this Interaction Pack is today’s input, together with the Structure Pack.',
        'Teams: the broken interface is never modified; it is a source of ideas. Your own packs are the real input. If a pack is thin, today is also the day to patch it.',
      ],
      script:
        'The map of the whole course. We are here: after Session 6. Behind us, five stages done, each with its pack. In front of us: the Interface stage, and after it the Prototype. Look at the arrow into the Interface stage: it carries the Structure Pack and the Interaction Pack. Think in silence: which parts of your own packs will matter most for the look?',
      tip: 'Click through the stages in order, pausing 5 seconds of silent thinking on the Interaction stage and on the next one. Do not re-read every artifact: the point is where we are. Nobody answers aloud.',
    },
  ),

  // 9 · activity: retell your own chain
  slide7(
    1,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Retell Your Chain',
        subtitle: 'Six artifacts, silently first, then in turn',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 6 min' },
      },
      label: 'Practice · Act 1',
      chip: 'TEAM OF TWO · 6 MINUTES',
      title: 'Retell your project’s chain to your partner',
      steps: [
        { text: 'Alone and in silence (**2 minutes**), write one line for each of your **six artifacts**: audience profile, personas and journey, requirements, structure and tree, flow and states, error plan.' },
        { text: 'Take turns (**2 minutes each**). Tell your partner the chain in order, and say after each artifact **what it handed to the next one**.' },
        { text: 'Mark with a **star** the link in the chain that is **weakest** or missing. Do not fix it now: write it down.' },
      ],
      timerSeconds: 360,
      timerLabel: 'Practice Clock',
      goal: 'Hold the whole chain of your own project in your head before you give it a look.',
      output: 'Six lines on paper, one per artifact, each with what it handed on, and a star on the weakest link.',
    },
    {
      t: 6,
      points: [
        'Each team uses its own project: the Session 3 audience profile, the Session 4 personas, journey and requirements, the Session 5 structure and tree, the Session 6 flow, state table and error plan. The broken interface is a source of ideas, never modified.',
        'Fresh Batch example (lecturer-run, on screen): audience profile (8 staff, hands busy); Hassan and Salma, journey low at 03:30; R1 to R12; the tree with four sections; “Handle a late change” in 4 steps and six states; undo for 8 s. Each handed something on.',
        'The star marks the weakest link. It is not a score: it tells the team where the Interface Pack will have to guess. Everything stays on paper, in words.',
      ],
      script:
        'Six minutes at your table. First, two minutes alone and in silence: one line for each of your six artifacts. Then you tell your partner the chain in order, and after each artifact you say what it handed to the next. Put a star on the weakest link. Nobody presents to the room. If you cannot say what an artifact handed on, that is exactly the kind of link worth noticing now.',
      tip: 'Walk the room and read over shoulders. Quiet prompts: “what did the persona give to the requirements?”. Never ask a team to speak aloud. Announce the time at 3 minutes (switch speaker) and at 1 minute.',
    },
  ),

  // 10 · activity: what you carry into the look
  slide7(
    1,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: What You Carry Forward',
        subtitle: 'Which Musts and constraints change the look?',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 4 min' },
      },
      label: 'Practice · Act 1',
      chip: 'TEAM OF TWO · 4 MINUTES',
      title: 'List what your project’s look must keep',
      steps: [
        { text: 'Read your **Must requirements** and your constraints. Underline every one that affects **how things look or are read**.' },
        { text: 'Sort the underlined ones under four headings: **reading distance**, **hands**, **languages** and **light** (or another heading of your own).' },
        { text: 'Pick the **three most important** ones. Write each as a short rule, for example “readable from 3 m in 3 s”.' },
      ],
      timerSeconds: 240,
      timerLabel: 'Practice Clock',
      goal: 'Decide what your look must keep from the earlier sessions, before choosing any size or colour.',
      output: 'Up to three rules on paper, each linked to a Must or a constraint, under the headings distance, hands, languages and light.',
    },
    {
      t: 4,
      points: [
        'Same teams, same project. The input is the Musts and constraints from Session 4 (and anything from Sessions 5 and 6, such as language or error rules). The output is a short list of rules the look must keep.',
        'Fresh Batch example (lecturer-run): distance: R1, next batch from 3 m in 3 s. Hands: R5, no touch to read. Languages: R6, numbers and icons first, labels in Arabic and French. Light: glare, flour haze and heat. Plus R2 and R9: a change must be impossible to miss without sound.',
        'These three rules are the team’s brief for the rest of the day: Act 2 sets the type for the distance, Act 3 the hierarchy for the change, Act 4 the colours for the light, Act 5 the grid for the languages.',
      ],
      script:
        'Four minutes. Take your Must requirements and your constraints. Underline the ones that change how things look or are read. Then sort them under four headings: how far away people read, what their hands are doing, which languages they read, and what the light is like. Pick the three that matter most and write each as a short rule. For the bakery it is: readable from three metres in three seconds. That rule decides the type, the space, the colour and the layout.',
      tip: 'Walk the room and help with prompts: “how far is your user from the screen? what is in their hands? which language do they read? is it bright or dark?”. Never ask a team to read aloud. At the end, tell them to keep this page: it is the brief for the next four acts.',
    },
  ),
];
