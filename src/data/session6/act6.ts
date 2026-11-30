import { slide6 } from '../session6Helpers';
import type { Slide6 } from '../session6Types';

/**
 * Session 6, act 6: studio and handoff (see course/teacher/session6-plan.md).
 * Minutes: 1 + 4 + 3 + 10 + 10 + 11 + 6 + 3 + 1 + 1 = 50.
 */
export const ACT_6_SLIDES: Slide6[] = [
  // 46 · divider (1)
  slide6(
    6,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 6,
      title: 'Studio and Handoff',
      question: 'Can you describe how your own project behaves, and test it?',
      learn: [
        'IN: your Structure Pack, plus Acts 1 to 5: discoverability, flows, states, feedback, errors',
        'Build your Interaction Pack: flows, state table, feedback words, error plan, walk-through',
        'OUT: the Interaction Pack (Milestone 6) that feeds Session 7, where the behaviour gets a look',
      ],
    },
    {
      t: 1,
      points: [
        'Last part of Session 6: a long studio where each team builds its own Interaction Pack, in words and on paper.',
        'IN: the Structure Pack from Session 5. OUT: the Interaction Pack, the input of Session 7.',
      ],
      script:
        'Last part of today. You have seen how people discover what to do, how a task flows, how the system answers, and how people recover from errors. Now you do it for your own project, with your partner, at your table. Nobody presents. At the end you will have an Interaction Pack that Session 7 will give a look.',
      tip: 'Say that the studio is in teams of two at their own tables and nobody presents. Pause 3 seconds, then click to the next slide.',
    },
  ),

  // 47 · custom ProcessMapInteraction (4)
  slide6(
    6,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'You Are Here: End of Session 6',
        subtitle: 'What Session 7 takes from your Interaction Pack',
        badge: { icon: 'route', label: 'Process map', value: 'Lecturer-run' },
      },
      component: 'ProcessMapInteraction',
    },
    {
      t: 4,
      points: [
        'The map shows the whole process: Session 5 gave the Structure Pack (where things live), Session 6 gives it behaviour (what happens when people act).',
        'Fresh Batch example: flows for the top tasks (Handle a late change goes from 9 steps to 4), the state table of "I saw it" (ready, working, done, failed, offline, empty), the feedback rules (instant, sending, done) and the error plan (prevent, message, recover). That is the pack that goes to Session 7.',
        'Session 7 takes the Interaction Pack and gives it a look: type, space, colour, grids. Without clear behaviour there is nothing to make look right.',
      ],
      script:
        'Let us look at the map again. We started with people, then needs, then requirements. Last time you gave every requirement a place, a name and a path. Today you gave the structure behaviour. For the bakery, that is flows for the top tasks, a state table for the control I saw it, rules for the answers, and a plan for errors. This Interaction Pack comes out of this stage and goes into the next one. In session seven we give it a look, so people can read it from across the hall. So your pack matters. Now you build it.',
      tip: 'Click through the stages: first the ones already done, then the "you are here" marker on Interaction, then the arrow toward Session 7. Pause 5 seconds for silent thinking, then say the studio starts now. No questions to the room.',
    },
  ),

  // 48 · activity: studio rules (3)
  slide6(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio: Your Interaction Pack',
        subtitle: 'Four steps, all inside your team of two',
        badge: { icon: 'clock', label: 'Studio', value: '4 steps · 37 min' },
      },
      label: 'Studio · Rules',
      chip: 'TEAMS OF TWO · FOUR STEPS',
      title: 'Your pack in four steps',
      steps: [
        { text: '**Step 1 (10 min):** finalise the **flows** of your **top three tasks**: numbered steps and decisions.' },
        { text: '**Step 2 (10 min):** write the **state table** and the **feedback words** for your key screen or control.' },
        { text: '**Step 3 (11 min):** write the **error plan**: how to **prevent**, the **message**, how to **recover**.' },
        { text: '**Step 4 (6 min):** **walk it through** with your partner: one acts, the other plays the system.' },
      ],
      timerSeconds: 180,
      timerLabel: 'Read the rules',
      goal: 'Describe how your interface behaves, so that someone else can follow it without help.',
      output: 'Your Interaction Pack: flows, state table, feedback rules, error plan and walk-through notes.',
    },
    {
      t: 3,
      points: [
        'The pack has five parts: flows, state table, feedback rules, error plan, walk-through notes. Steps of 10, 10, 11 and 6 minutes.',
        'Everything is words on paper or in a shared text file: numbered lists, tables, written messages. No screens, no drawings of interfaces: the look is Session 7.',
        'Work on your own project: the Structure Pack from Session 5 is the input and the broken interface stays untouched. Use the Fresh Batch slides only as a model.',
      ],
      script:
        'Now you build your Interaction Pack for your own project. Four steps. One: finalise the flows of your top three tasks. Two: write the state table and the words for your key screen. Three: write the error plan. Four: walk it through with your partner. Words only, no screens. Your Structure Pack is your source. Read these rules silently now.',
      tip: 'Stay silent for 3 minutes while teams read. Then start the clock for step 1. Nobody presents; walk around and answer quietly at tables. Keep the Fresh Batch slides ready if a team needs a model.',
    },
  ),

  // 49 · step 1 (10)
  slide6(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 1: Flows',
        subtitle: 'Finalise the path of your top three tasks',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 1 · 10 min' },
      },
      label: 'Studio · Step 1 of 4',
      chip: 'TEAMS OF TWO · 10 MINUTES',
      title: 'Finalise the flows of your top three tasks',
      steps: [
        { text: 'For each task, write the **numbered steps** from the **goal** to **done**. Mark each **decision** and its **branches**.' },
        { text: '**Count the steps** and **cut one** if you can. Keep the **happy path** short and clear.' },
        { text: 'Check each flow against your **Structure Pack**: every step must happen **somewhere that exists**.' },
      ],
      timerSeconds: 600,
      timerLabel: 'Step 1 Clock',
      goal: 'Have a short, complete flow for each of your three most important tasks.',
      output: 'Three flows: numbered steps, decisions, branches, with the step count of each.',
    },
    {
      t: 10,
      points: [
        'Fresh Batch model: "Handle a late change" goes from 9 steps today to 4 proposed (Nadia enters it, the board shows NEW on every station, each station taps "I saw it", Hassan sees "4 of 4 seen"). Decisions: above twice the usual amount? after 03:30? a station offline?',
        'Teams reuse the flows begun in Act 3 (the flow of the most important task) and add the other two top tasks from Act 1. This step finishes and tidies them; it is not new research.',
        'Each flow is a numbered list with decisions written as questions. A step that has no place in the Structure Pack is a hole to fix.',
      ],
      script:
        'Step one. Take your three most important tasks. For each, write the numbered steps from the goal to done, and mark each decision with its branches. Then count the steps and try to cut one. Check each step against your structure: it must happen somewhere that exists. For the bakery, handling a late change went from nine steps to four. You have ten minutes.',
      tip: 'Start the clock. Walk the room quietly. Look for flows with more than 7 steps, decisions with only one branch, and steps that depend on a place missing from the structure. Announce 2 minutes left, then the end.',
    },
  ),

  // 50 · step 2 (10)
  slide6(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 2: States and Words',
        subtitle: 'What the user sees and what the system says',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 2 · 10 min' },
      },
      label: 'Studio · Step 2 of 4',
      chip: 'TEAMS OF TWO · 10 MINUTES',
      title: 'Write the state table and the feedback words',
      steps: [
        { text: 'Pick your **key screen or control**. Write a **table**: one row per **state** (ready, working, done, failed, offline, empty).' },
        { text: 'For each state, write what the user **sees**, what they **can do**, and what the system **says**.' },
        { text: 'Write the **feedback rules**: **instant** (0.1 s), **sending** (1 s), **progress** (10 s). Use **plain words**.' },
      ],
      timerSeconds: 600,
      timerLabel: 'Step 2 Clock',
      goal: 'Make sure the system always answers, in every state, in words people understand.',
      output: 'A state table for your key control, plus feedback rules and the exact words for each state.',
    },
    {
      t: 10,
      points: [
        'Fresh Batch model: the state table of "I saw it". Ready: big button "I saw it". Working: greyed, "Sending…". Done: green "Seen 03:41" and "3 of 4 stations". Failed: "Not sent. Will try again" with retry. Offline: "showing the plan from 03:12". Empty: "No changes right now".',
        'Feedback rules in our case: the tick turns green at once (0.1 s), "Sending…" appears within 1 s, anything near 10 s shows progress ("Still sending, 3 of 4 reached").',
        'Not every control has all six states: write the ones that can really happen, and say why the others do not. Never leave a silent state.',
      ],
      script:
        'Step two. Choose the key screen or control of your project. Write a table with one row per state: ready, working, done, failed, offline, empty. For each, write what the user sees, what they can do, and what the system says. Then write your feedback rules: what answers instantly, what says sending, what shows progress. Plain words, as your users would say them. Ten minutes.',
      tip: 'Start the clock. Look for rows with an empty "what the system says" cell, and for messages in technical words. Ask quietly: what does your user see when the connection drops? At 2 minutes left, remind them to check the timing words.',
    },
  ),

  // 51 · step 3 (11)
  slide6(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 3: Error Plan',
        subtitle: 'Prevent it, say it, recover from it',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 3 · 11 min' },
      },
      label: 'Studio · Step 3 of 4',
      chip: 'TEAMS OF TWO · 11 MINUTES',
      title: 'Write the error plan for your top task',
      steps: [
        { text: 'List **3 errors** that can happen in your top task. Mark each as a **slip** (right goal, wrong action) or a **mistake** (wrong plan).' },
        { text: 'For each, write how to **prevent** it: a **constraint**, a **default**, a **check** or a **forcing function**.' },
        { text: 'Write the **message** (what happened, why, what to do) and the way to **recover**: **undo** if you can.' },
      ],
      timerSeconds: 660,
      timerLabel: 'Step 3 Clock',
      goal: 'Make the likely errors hard to make, and easy to fix when they happen.',
      output: 'An error plan: three errors, how to prevent each, the exact message, and the recovery path.',
    },
    {
      t: 11,
      points: [
        'Fresh Batch model: slip = Salma taps "Delete line" instead of "Done" (note 6, a floury sleeve). Prevent: the two buttons far apart, then undo for 8 seconds (in our case 4 lost of 40, against 34 with "Are you sure?"). Mistake = Hassan believes 600 is the right amount for 60: prevent with a stepper with a maximum of 500 and the head baker\'s tick above twice the usual amount.',
        'Message model: "The amount must be between 1 and 500. You typed 600. Change it, or ask Hassan to approve it." What happened, why, what to do. Another: "Not sent. The connection is weak near the ovens. We will try again; your plan is still showing."',
        'Teams use the errors from Act 5 as a start. Rule of thumb: prefer undo to asking; use a check only for what cannot be undone.',
      ],
      script:
        'Step three, the error plan. Take your top task and list three things that can go wrong. For each one, say if it is a slip or a mistake. Then write how you would prevent it, with a limit, a default, a check or a forcing function. Then write the message in three parts: what happened, why, what to do. And the way back: can the person undo it? Eleven minutes.',
      tip: 'Start the clock. Look for messages like "Error" or "Invalid input", and for recovery steps that need an expert. Remind teams that undo is better than "Are you sure?". Announce 3 minutes left, then 1 minute.',
    },
  ),

  // 52 · step 4 (6)
  slide6(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 4: Walk-Through',
        subtitle: 'One acts, the other plays the system',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 4 · 6 min' },
      },
      label: 'Studio · Step 4 of 4',
      chip: 'TEAMS OF TWO · 6 MINUTES',
      title: 'Walk your pack through with your partner',
      steps: [
        { text: 'One of you is the **user**: a **finger on the paper**, saying what you would do. The other plays the **system** and **answers out loud**, in whispers.' },
        { text: 'Walk **one flow**, then **one error**. Note every place where the user **hesitated** or the system had **nothing to say**.' },
        { text: '**Swap roles**, fix the **top gaps** in your pack and **save** all five parts in one file.' },
      ],
      timerSeconds: 360,
      timerLabel: 'Step 4 Clock',
      goal: 'Find where your behaviour is unclear before a real person does.',
      output: 'Walk-through notes: where the user hesitated, what the system did not say, what you fixed.',
    },
    {
      t: 6,
      points: [
        'Fresh Batch model: the user\'s finger on "I saw it"; the partner answers "Seen 03:41, 3 of 4 stations". Then the error: the finger on "Delete line" and the answer "Line deleted. Undo for 8 seconds". Any pause or "I do not know what to say" is a gap.',
        'This stays inside the team: whispers, at their own table, nobody performs for the room. The one who wrote the pack must answer only what the paper says, and not explain.',
        'Remind teams that the pack will be finished as homework (Milestone 6) with a walk-through with two real people. Save in one shared file.',
      ],
      script:
        'Last step. One of you is the user. Put a finger on the paper and say what you would do. The other plays the system and answers out loud, in a whisper, only with what is written on the paper. Walk one flow, then one error. Every time the user hesitates, or the system has nothing to say, write it down: that is a gap. Then swap, fix the biggest gaps, and save your pack in one file. Six minutes.',
      tip: 'Start the clock. Keep it moving: only 6 minutes. Remind teams to whisper and to stay at their own table. At 3 minutes, say it is time to swap. In the last minute, remind them to save the pack in one file with both names.',
    },
  ),

  // 53 · tiles: homework (3)
  slide6(
    6,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'Homework: Interaction Pack',
        subtitle: 'Milestone 6: five parts, words and paper only',
        badge: { icon: 'flag', label: 'Due', value: 'Before Session 7' },
      },
      tiles: [
        { icon: 'route', name: 'Flows', tells: 'Steps and decisions of your top three tasks.', when: 'Short, with branches written down.', tag: 'Part 1' },
        { icon: 'layers', name: 'State table', tells: 'What the user sees, can do and is told in each state.', when: 'For your key screen or control.', tag: 'Part 2' },
        { icon: 'clock', name: 'Feedback rules', tells: 'What answers instantly, what says sending, what shows progress.', when: 'In plain words.', tag: 'Part 3' },
        { icon: 'alert', name: 'Error plan', tells: 'Three errors: prevent, message, recover.', when: 'Undo wherever you can.', tag: 'Part 4' },
        { icon: 'check', name: 'Walk-through notes', tells: 'Where people hesitated and what you fixed.', when: 'From your team walk-through.', tag: 'Part 5' },
        { icon: 'users', name: 'Walk-through with people', tells: 'Walk the pack through with 2 real people.', when: 'Outside class: anonymous, ask consent first.', tag: 'Also' },
      ],
      takeaway: 'One pack per team of two, due before Session 7. Words and paper only, no screens.',
    },
    {
      t: 3,
      points: [
        'Deliverable: Milestone 6, the Interaction Pack, one per team of two, due before Session 7. Five parts: flows, state table, feedback rules, error plan, walk-through notes.',
        'Also: walk the pack through with 2 real people outside class (not experts, not close friends). One finger on the paper, you play the system and answer only what the pack says. Keep it anonymous and ask consent first; people may stop at any time.',
        'Words and paper only: no screens, wireframes or interface drawings. Flows are numbered steps, states are a table, messages are written words.',
        'The pack is the input of Session 7, where the behaviour gets a look: type, space, colour, grids.',
      ],
      script:
        'Your homework is Milestone 6: the Interaction Pack, in five parts. The flows of your top three tasks, the state table, the feedback rules, the error plan, and your walk-through notes. Also, walk it through with two real people outside class. Always ask permission and keep it anonymous. Words and paper only, no screens. It is due before session seven.',
      tip: 'Click the six tiles one at a time, from Part 1 to the walk-through with people, reading the short line of each. Pause 5 seconds after the last tile for silent note-taking. Confirm the template and the consent text are on the course portal. Take written questions at the lectern afterwards, not in front of the room.',
    },
  ),

  // 54 · spotlight: three ideas (1)
  slide6(
    6,
    'summary_takeaway',
    {
      kind: 'spotlight',
      heading: { title: 'Three Ideas to Remember', subtitle: 'From a structure to a behaviour people trust' },
      statement: 'Show what can be done, answer every action, make the way back easy.',
      points: [
        { icon: 'eye', lead: 'Show what to do', text: 'A clear signifier tells people what is pressable and how.' },
        { icon: 'clock', lead: 'Always answer', text: 'Every action gets a reply: instant, sending, done or failed.' },
        { icon: 'alert', lead: 'Plan the way back', text: 'Prevent slips, explain errors, and prefer undo to asking.' },
      ],
      takeaway: 'Your Interaction Pack is the hand-off to Session 7.',
    },
    {
      t: 1,
      points: [
        'Idea 1: signifiers, mapping and constraints show what can be done (Act 2). Idea 2: feedback and states, so the system always answers (Act 4). Idea 3: error prevention, clear messages and undo (Act 5).',
        'Students can write each idea in their own notes.',
      ],
      script:
        'Three sentences to keep. Show people what they can do, with a clear signifier. Answer every action, so nobody has to wonder if it worked. And plan the way back: prevent slips, explain errors, and prefer undo to asking.',
      tip: 'Show the statement and pause 5 seconds. Then click to reveal the three points one at a time. Students copy each idea silently; no repeating aloud.',
    },
  ),

  // 55 · teaser (1)
  slide6(
    6,
    'preview_next',
    {
      kind: 'teaser',
      label: 'Conclusion & Next Class',
      icon: 'layers',
      kicker: 'Previewing Session 7 · Next Class',
      title: 'Interface',
      subtitle: 'Type · Space · Colour · Grids',
      blurb:
        'The behaviour gets a look, readable from across the hall: type, space, colour and grids. The class opens with a short update of the Fresh Batch case.',
      thanks: 'Thank you for Session 6 · Questions & Discussion Open at Lectern',
    },
    {
      t: 1,
      points: [
        'Session 7: Interface (UI design systems and ergonomics: type, space, colour, grids).',
        'The Interaction Pack is the raw material: it says how the product behaves, Session 7 gives that behaviour a look people can read from across the hall.',
        'The class opens with a short update of the Fresh Batch case. Reminder: Milestone 6, the Interaction Pack with the walk-through with 2 real people, is due before Session 7.',
      ],
      script:
        'Today you described how your product behaves: its flows, its states, its feedback and its errors, and you tested it on paper. Next time the behaviour gets a look: type, space, colour and grids, readable from across the hall. We start with a short update of the bakery case. See you then.',
      tip: 'Stay for questions at the lectern; teams with doubts about their pack should come to you now.',
    },
  ),
];
