import { slide6 } from '../session6Helpers';
import type { Slide6 } from '../session6Types';

/**
 * Session 6, act 3: TASK FLOWS (slides 20-27, 35 minutes).
 * Minutes: 1 + 3 + 3 + 7 + 3 + 3 + 12 + 3 = 35.
 * See course/teacher/session6-plan.md. Case: course/teacher/session4-case.md + session5-case.md + session6-case.md (Fresh Batch).
 */
export const ACT_3_SLIDES: Slide6[] = [
  /* 20 · divider (1 min) */
  slide6(
    3,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 3,
      title: 'Task Flows',
      question: 'What are the steps, and the decisions, from goal to done?',
      learn: [
        'IN: your important tasks (Act 1) and your structure (Session 5)',
        'A flow: numbered steps and decisions inside the interface',
        'OUT: a flow for each important task, checked with your partner',
      ],
    },
    {
      t: 1,
      points: [
        'Act 2 made actions discoverable. Now we look at the whole path of one task: what happens first, what next, and where the person must decide.',
        'Thread: structure (where things are), then behaviour of one control, now the FLOW of a whole task. Act 4 will give each step its feedback and states.',
        'Fresh Batch first (lecturer-run), then each team of two works on its own most important task.',
      ],
      script:
        'You know where things are, and you know how people discover what to press. Now we put the steps in order. A task is a path from a goal to done, and some steps are decisions. First the bakery, then your own project.',
      tip: 'Short slide. Announce the act and move on. Nobody needs to answer anything. Teams keep their Act 1 list of top three tasks in front of them.',
    },
  ),

  /* 21 · spotlight: what a task flow is, and what it is not (3 min) */
  slide6(
    3,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'A Flow Is the Path to Done',
        subtitle: 'Steps and decisions inside the interface',
        badge: { icon: 'route', label: 'Key idea', value: 'Task flow' },
      },
      statement:
        'A task flow is the numbered path inside the interface, from a goal to "done", with the decisions where the path can split.',
      points: [
        { icon: 'heart', lead: 'Journey (Session 4)', text: 'The whole experience over time, with feelings.' },
        { icon: 'book', lead: 'Scenario (Session 4)', text: 'One short story of one person reaching one goal.' },
        { icon: 'grid', lead: 'Structure (Session 5)', text: 'Where things are kept: a map of places, not a path.' },
      ],
      takeaway: 'Journey: feelings. Scenario: a story. Structure: places. Flow: steps and decisions.',
    },
    {
      t: 3,
      points: [
        'Four tools, four questions. Journey: how does the whole experience feel, before, during and after? Scenario: what is one concrete story of one person? Structure: where does each thing live? Task flow: what exactly does the person do, step by step, and what does the interface do back?',
        'A flow uses the others but is different from all three. The scenario gives us the goal and the first trigger; the structure gives us the places the steps go through; the journey tells us where the pain is, so we know which flow to fix first.',
        'Fresh Batch: the scenario is "03:20, shop 14 asks for 60 more baguettes". The flow lists every step from the phone ringing to all stations having seen the change.',
      ],
      script:
        'Let us separate four things you have already met. A journey is the whole experience with feelings, over time. A scenario is one short story. The structure is where things are kept, like a map. And today\'s new tool, the task flow, is the numbered path inside the interface, from the goal to done, with its decisions. Same bakery, same people, four different questions.',
      tip: 'Click the three points one at a time. Before each click give 5 seconds of silent thinking: "which of my own pages from Sessions 4 and 5 is this?". Nobody answers aloud. Read the takeaway last and leave it on screen for a moment.',
    },
  ),

  /* 22 · journey: anatomy of a flow (3 min) */
  slide6(
    3,
    'concept_model',
    {
      kind: 'journey',
      heading: {
        title: 'The Anatomy of a Flow',
        subtitle: 'Start, steps, decision, end: click each part',
      },
      steps: [
        {
          icon: 'flag',
          title: 'Start',
          short: 'The trigger: what makes the task begin',
          detail: 'Write the moment and the goal. In our case: it is 03:20 and a shop asks for 60 more baguettes. Without a clear start, nobody knows where step 1 is.',
        },
        {
          icon: 'list',
          title: 'Steps',
          short: 'One action per step, in order',
          detail: 'Each step is one action by one person or by the system, written as a short sentence and numbered: "3. Each station taps I saw it".',
        },
        {
          icon: 'scale',
          title: 'Decision',
          short: 'A question where the path can split',
          detail: 'Write it as if/then with both branches: "If the amount is above twice the usual, then Hassan ticks it. If not, go on to step 3."',
        },
        {
          icon: 'check',
          title: 'End',
          short: 'The person can tell the task is done',
          detail: 'The last step is feedback that proves it worked: "4 of 4 stations have seen it". The shortest path that reaches it is the happy path.',
        },
      ],
      footer: 'Happy path = start to end with no problem. Decisions are the branches that leave it.',
    },
    {
      t: 3,
      points: [
        'Four parts: a start (trigger and goal), steps (one action each, numbered), decisions (a question with two outcomes), an end (the person can see that it is done).',
        'The happy path is the line from start to end when nothing goes wrong. We design it first and keep it short; decisions are the places where a branch leaves it, and each branch needs its own next step.',
        'Write it in plain words, numbered, one action per line, with the person or the system named. No boxes, no arrows, no screens: Session 7 deals with looks. A numbered list with "if/then" lines is a complete flow.',
      ],
      script:
        'A flow has four parts. A start: what triggers the task. Steps: one action each, numbered. A decision: a question where the path can split, always with both branches. And an end: the moment the person can see it is done. The straight line from start to end, when nothing goes wrong, is the happy path. You can write all of this as a numbered list. No drawing needed.',
      tip: 'Click the four parts in order. After each, give 5 seconds of silent thinking: "what is the start of my most important task?". Nobody answers aloud. Say clearly that a numbered list with "if/then" lines is enough: nobody will draw.',
    },
  ),

  /* 23 · custom FlowBuilderDemo (7 min) */
  slide6(
    3,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Handle a Late Change',
        subtitle: 'Nine steps today, four steps proposed, with the decisions',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'FlowBuilderDemo',
    },
    {
      t: 7,
      points: [
        'Step 1, "Show today": nine steps build one by one (phone rings, Nadia tells Hassan, Hassan writes it on the whiteboard, shouts, one baker hears, one does not, Hassan walks to each station, stations change the batch, Hassan checks by looking). Pain points: shouting, not hearing, walking.',
        'Step 2, "Show proposed": four steps. 1 Nadia enters the change; 2 the board shows NEW with the change on every station and the packing line; 3 each station taps "I saw it"; 4 Hassan sees "4 of 4 seen" and the ovens adjust. This is the happy path.',
        'Step 3, "Add the decisions": three questions. Is the amount above twice the usual? (needs Hassan\'s tick). Is it after 03:30? (needs Hassan\'s approval). Is a station offline? (queue and retry, show "not sent"). Then "Count": 9 against 4 (illustrative, in our case).',
      ],
      script:
        'Here is a real task from the bakery: handle a late change. First, how it works today. Nine steps: the phone rings, Nadia tells Hassan, Hassan writes it in the corner of the whiteboard, shouts, one baker hears, one does not, Hassan walks to each station, the stations change the batch, and Hassan checks by looking at each oven. Now the proposed flow, only four steps. And now the decisions: three questions where the path can split. Count: nine against four. A flow is the shortest path from the goal to done, with its decisions visible.',
      tip: 'Click "Show today" and pause 5 seconds of silent thinking when the nine steps are on screen: "where would a change get lost?". Then "Show proposed", pause again, then "Add the decisions", then "Count". Nobody is asked to answer aloud. Point out that the demo is only numbered steps, exactly what teams will write on paper.',
    },
  ),

  /* 24 · checklist: what a good flow looks like (3 min) */
  slide6(
    3,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'What a Good Flow Looks Like',
        subtitle: 'Five checks before you keep a flow',
        badge: { icon: 'check', label: 'Toolbox', value: '5 checks' },
      },
      items: [
        {
          icon: 'flag',
          title: 'One goal, one start',
          text: 'It begins with a clear trigger and answers one goal of one user.',
        },
        {
          icon: 'route',
          title: 'A short happy path',
          text: 'The main route has as few steps as possible: every step must earn its place.',
        },
        {
          icon: 'scale',
          title: 'Decisions are visible',
          text: 'Each if/then has both branches written, and each branch leads somewhere.',
        },
        {
          icon: 'hand',
          title: 'No waiting on a person',
          text: 'Steps that depend on shouting, walking or memory are marked as weak.',
        },
        {
          icon: 'eye',
          title: 'A clear end',
          text: 'The user can see that it worked, for example "4 of 4 seen".',
        },
      ],
      footer: 'Check the flow against the user: the baker, not the designer.',
    },
    {
      t: 3,
      points: [
        'One goal, one start: a flow that tries to cover two tasks is two flows. A short happy path: count the steps, and ask of each step "what would be lost if it were gone?".',
        'Visible decisions: every question has a "yes" and a "no" line, and nothing is left hanging. No waiting on a person: if a step needs someone to shout, walk or remember, the design has not solved the problem yet.',
        'A clear end: the last step gives feedback the person can see (Act 4 deepens this). In our case, the proposed flow passes all five; the flow today fails at least three (no clear end, steps that depend on shouting and walking, a path that depends on who hears).',
      ],
      script:
        'Five checks for a good flow. One goal and one start. A short happy path. Decisions that are visible, with both branches. No step that depends on a person shouting or walking. And a clear end, where the user can see it worked. Try them on the bakery: the flow today fails at least three. The proposed flow passes all five. Keep these five for the practice.',
      tip: 'Click to tick the five checks one by one. At each, give 5 seconds of silent thinking: "would the flow of my own task pass this?". Do not ask anyone to answer aloud. Tell teams the checks will be used on their paper flow right after.',
    },
  ),

  /* 25 · versus: too many steps vs short (3 min) */
  slide6(
    3,
    'concept_model',
    {
      kind: 'versus',
      heading: {
        title: 'Too Many Steps or Few?',
        subtitle: 'The same task, told two ways',
        badge: { icon: 'scale', label: 'Compare', value: '9 steps vs 4 steps' },
      },
      leftLabel: 'TOO MANY STEPS (9)',
      rightLabel: 'SHORT FLOW (4)',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'users', left: 'Phone, whiteboard, shouting, walking', right: 'One entry, shown to every station' },
        { icon: 'alert', left: 'Baker 2 does not hear the change', right: 'Each station taps "I saw it"' },
        { icon: 'eye', left: 'Hassan checks each oven by looking', right: 'Hassan sees "4 of 4 seen"' },
        { icon: 'scale', left: 'Decisions hidden in people\'s heads', right: 'Three decisions written with branches' },
      ],
      takeaway: 'Fewer steps is not the goal itself: every step that remains must do real work.',
    },
    {
      t: 3,
      points: [
        'Many steps are not bad by themselves; they are a warning when steps are there only to repair a gap (shouting because nobody can see the board, walking because nobody confirms).',
        'A short flow removes such steps by moving the work into the system, and adds no hidden step in exchange. Decisions stay, but they are written down with their branches, so the person is never guessing.',
        'Careful: cutting steps must not cut safety. In our case the tick for a large change stays, because it protects against the 600 versus 60 mistake. Cut waiting and repetition, keep protection.',
      ],
      script:
        'Same task, two ways. On the left nine steps, most of them patching a gap: shouting because nobody can see, walking because nobody confirms. On the right, four steps, with the three decisions written down. Fewer steps is not the aim in itself. Cut the waiting and the repetition. Keep the steps that protect: the tick for a large change stays.',
      tip: 'Use the switch to show the left side first, then the right. Give 5 seconds of silent thinking on each row: "which of these steps exists only to repair a gap?". Nobody answers aloud. End by telling teams they will cut one step in their own flow in the last practice of this act.',
    },
  ),

  /* 26 · activity: write the flow (12 min) */
  slide6(
    3,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Write Your Most Important Flow',
        subtitle: 'Numbered steps and decisions, on paper, in words',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 12 min' },
      },
      label: 'Practice · Act 3',
      chip: 'TEAM OF TWO · 12 MINUTES',
      title: 'Write the flow of your most important task',
      steps: [
        {
          text: 'Take your **most important task** (from your top three in Act 1). On a clean page write its **goal** and its **start**: the trigger and who begins. Use the user’s words.',
        },
        {
          text: 'Write the **happy path** as **numbered steps**, one action per line, each with **who acts** (the user or the system), from the start to a visible “done”. Use the places of your structure.',
        },
        {
          text: 'Find the **decisions** (a limit, a missing thing, a failure) and write each as **“If … then step X, else step Y”**. Write what the user sees at the end. **Three decisions at most.**',
        },
      ],
      timerSeconds: 720,
      timerLabel: 'Practice Clock',
      goal: 'Know exactly, step by step, what the user and the system do from the goal to done.',
      output: 'A numbered flow with its decisions (if/then), in words, on one page.',
    },
    {
      t: 12,
      points: [
        'Each team uses its own most important task from Act 1, its Structure Pack (places and labels) and its Session 4 scenarios. The broken interface is the starting point: write how the task goes there today if that helps, then write the flow you propose.',
        'Format example from the bakery: "1. Nadia enters the change (shop, product, amount). 2. The board shows NEW on every station. 3. Each station taps I saw it. 4. Hassan sees 4 of 4 seen." plus "If the amount is above twice the usual, then Hassan ticks it (step 1b), else go on to step 2."',
        'Quiet check as teams write: one action per line, named actor, every decision has two branches, the last step is something the user can see. Do not draw boxes or screens: the list is the flow.',
      ],
      script:
        'Twelve minutes at your table. Take your most important task. Write its goal and its start. Then write the happy path as numbered steps, one action per line, with who acts: the user or the system. End with something the user can see, so they know it is done. Then find the decisions and write each as if this, then step so-and-so, else step so-and-so. Three decisions at most. Words only, no boxes, no screens. In the bakery the flow has four steps and three decisions. Yours may have more; that is fine, we will trim it in the next practice.',
      tip: 'Walk the room and read over shoulders. Quiet prompts: "who does this step: the user or the system?", "what happens if this fails?", "how does the user know it is done?". Never ask a team to read aloud. Announce the time at 6 minutes (the happy path should be written) and at 2 minutes. Move on when most pages have a numbered path and at least one decision.',
    },
  ),

  /* 27 · activity: count, cut one, check with partner (3 min) */
  slide6(
    3,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Count, Cut One, Check',
        subtitle: 'Shorten your flow, then let your partner follow it',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 3 min' },
      },
      label: 'Practice · Act 3',
      chip: 'TEAM OF TWO · 3 MINUTES',
      title: 'Count the steps, cut one, then follow the steps silently',
      steps: [
        {
          text: '**Count** the steps on your happy path and write the number at the top. Choose **one step** that only repairs a gap (waiting, repeating, remembering) and **cross it out**, unless it protects the user.',
        },
        {
          text: 'Rewrite the list with the **new numbers** and the new count. Check that the decisions still point to the right steps.',
        },
        {
          text: 'Your partner **follows the steps silently with a finger**, one line at a time, as if they were the user. **Note where they hesitate**, stop or ask. Fix those lines, then swap roles if time allows.',
        },
      ],
      timerSeconds: 180,
      timerLabel: 'Practice Clock',
      goal: 'Make the flow shorter and make sure a stranger could follow it without help.',
      output: 'The same flow with one step fewer, and a note of every line where your partner hesitated.',
    },
    {
      t: 3,
      points: [
        'Each team works on the flow it just wrote. Counting is simple: one numbered action is one step. The bakery went from 9 steps to 4; we ask teams to cut only one, which is a small, realistic move.',
        'Which step to cut: the one that waits, repeats or relies on memory. Never cut a step that protects the user (a check on a large change, a confirmation that something was seen).',
        'The silent finger walk-through is a first test: where the partner\'s finger stops, hesitates or goes back is exactly where the flow is unclear. The hesitation spots go into the Interaction Pack notes, and the flow comes back in Act 6.',
      ],
      script:
        'Three minutes. Count the steps on your happy path and write the number. Choose one step that only repairs a gap, and cross it out. But keep any step that protects the user. Then your partner follows your steps silently with a finger, one line at a time, as if they were the user. Notice where they hesitate. That is where your flow needs work. In the bakery, nobody hesitated on the four steps, but the first draft had a step that said the board shows it, and the finger stopped: on which station?',
      tip: 'Walk the room. Do not help partners follow: the aim is to see where they hesitate. Quiet prompts: "what did your finger do on line 3?", "which step could the system do for the user?". Say when 1 minute remains. Tell teams to keep this page for the studio in Act 6.',
    },
  ),
];
