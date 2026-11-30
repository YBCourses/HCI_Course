import { slide6 } from '../session6Helpers';
import type { Slide6 } from '../session6Types';

/**
 * SESSION 6 · ACT 5 · ERRORS AND RECOVERY (35 min), slides 38-45 of the plan.
 * Minutes per slide: 1 + 3 + 3 + 7 + 3 + 6 + 3 + 9 = 35.
 * Case numbers (400 actions, 40 slips) are illustrative, "in our case".
 */
export const ACT_5_SLIDES: Slide6[] = [
  // 38 · divider (1 min)
  slide6(
    5,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 5,
      title: 'Errors and Recovery',
      question: 'What happens when someone slips, and how do they get back?',
      learn: [
        'IN: flows and states from Acts 3 and 4',
        'Slips and mistakes, prevention, undo, error messages',
        'OUT: an error plan for your top task',
      ],
    },
    {
      t: 1,
      points: [
        'Acts 3 and 4 gave every team the happy path and the states. Act 5 asks what happens when something goes wrong.',
        'Errors are normal. People are tired, rushed or interrupted; the design decides how much a slip costs.',
        'Fresh Batch example first (lecturer-run), then each team writes the error plan for its own top task.',
      ],
      script:
        'So far everything worked: the happy path. Now we look at the day when something goes wrong, because it will. A floury sleeve touches the wrong spot. A number is typed with one zero too many. In this act we learn to prevent the errors we can, and to make the rest cheap to repair. We do the bakery first, then you write the error plan for your own top task.',
      tip: 'Short slide. Read the three bullets. Nobody answers anything here.',
    },
  ),

  // 39 · spotlight: slips and mistakes (3 min)
  slide6(
    5,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'People Slip and People Err',
        subtitle: 'Two kinds of error need two kinds of design',
        badge: { icon: 'alert', label: 'Key idea', value: 'Slip vs mistake' },
      },
      statement:
        'A slip is the right goal with the wrong action. A mistake is the wrong plan. Blaming the person fixes neither: design for both.',
      points: [
        { icon: 'hand', lead: 'Slip: wrong action', text: 'Salma taps "Delete line" instead of "Done". Her goal was right.' },
        { icon: 'brain', lead: 'Mistake: wrong plan', text: 'Hassan believes 600 is right for 60. The action matched a wrong idea.' },
        { icon: 'alert', lead: 'Stakes decide', text: 'An error that could hurt, like at the ovens, needs strong protection.' },
      ],
      takeaway: 'In our case: a floury sleeve wiped an order line (note 6 in Session 4). That is a slip, not carelessness.',
    },
    {
      t: 3,
      points: [
        'Norman and Reason separate two families of human error. A slip: the person has the right intention but the action goes wrong (wrong button, a typo, a bump). A mistake: the intention itself is wrong because of a wrong idea or a wrong understanding of the situation.',
        'Slips usually happen to experts doing routine work, when tired, rushed or interrupted. Mistakes come from a wrong conceptual model or missing information.',
        'The fixes differ: slips are reduced by making the wrong action hard or easy to reverse; mistakes by clearer information, feedback and checks that show the plan before it is carried out.',
        'Stakes matter: for a wrong baguette count we can repair later; near a hot oven, a wrong action could hurt someone, so the protection must be stronger and sit in the design, not in a warning sentence.',
        'Accessibility: floury or gloved hands, tremor, small targets, noise and tiredness all raise the slip rate. Designing against slips is also designing for accessibility.',
      ],
      script:
        'Two words. A slip: you know what you want, your hand does something else. Salma wants to press Done and she presses Delete line, because her sleeve was floury and the buttons were close. A mistake: you act on a wrong idea. Hassan believes 600 is the right amount when the shop asked for 60. A slip happens even to experts. A mistake comes from a wrong picture in the head. Both are normal, and neither is solved by telling people to be careful. And one more thing: if the error could hurt someone, like next to an oven, the design must protect much more strongly. We will see how.',
      tip: 'Read the statement. Click the three points one at a time; before each, give 5 seconds of silent thinking (“is this a slip or a mistake?”). Nobody answers aloud. Say clearly: our example is the bakery, then you write the plan for your own project.',
    },
  ),

  // 40 · flipcards: slip, mistake, prevent, recover (3 min)
  slide6(
    5,
    'comparison_think',
    {
      kind: 'flipcards',
      heading: {
        title: 'Slip, Mistake, Prevent, Recover',
        subtitle: 'Four words for the error plan',
        badge: { icon: 'layers', label: 'Click a card', value: '4 terms' },
      },
      cards: [
        {
          icon: 'hand',
          term: 'Slip',
          front: 'Right goal, wrong action. What does it look like?',
          back: 'The person knows what to do but the action goes wrong: wrong button, a typo, a bump. It happens most to experts doing routine work.',
          example: 'Salma taps "Delete line" instead of "Done".',
        },
        {
          icon: 'brain',
          term: 'Mistake',
          front: 'Wrong plan. Where does it come from?',
          back: 'The action is carried out correctly but the idea behind it is wrong: a missing fact or a wrong picture of how it works.',
          example: 'Hassan thinks 600 is right for 60.',
        },
        {
          icon: 'check',
          term: 'Prevent',
          front: 'Make the error hard or impossible. How?',
          back: 'Constraints (limits), good defaults (the safe choice is pre-selected) and forcing functions (a step that must be done before going on).',
          example: 'A stepper stops at 500; above twice the usual asks for a tick.',
        },
        {
          icon: 'route',
          term: 'Recover',
          front: 'The error happened. How do we get back?',
          back: 'Make the way back easy and visible: undo, a clear message saying what to do, and nothing important lost on the way.',
          example: 'Undo for 8 seconds brings the order line back.',
        },
      ],
      takeaway: 'Prevent what you can. Make the rest cheap to repair.',
    },
    {
      t: 3,
      points: [
        'Four words for the error plan: slip, mistake, prevent, recover. Prevent comes first, recover is the safety net.',
        'Three ways to prevent: constraints (Act 2: the field refuses a wrong value), defaults (the safe choice is already chosen) and forcing functions (a step that cannot be skipped, like needing the head baker’s tick above twice the usual quantity).',
        'Recover: undo, clear messages, and no loss of the user’s work. The best recovery costs one tap.',
        'Reserve the strongest forcing functions for errors with real consequences (safety, money, the 06:00 van). Too many forced steps annoy people and they find ways around them.',
      ],
      script:
        'Four cards. Slip: right goal, wrong action. Mistake: wrong plan. Prevent: make the error hard or impossible, with a limit, a safe default or a step that must be done first. Recover: when it happens anyway, make the way back short. In the bakery, prevention is the stepper that stops at 500, and the tick from Hassan above twice the usual quantity. Recovery is undo. Notice the order: first prevent, then recover. Warnings come last.',
      tip: 'Click one card at a time, read the back, then give 5 seconds of silent thinking before the next. Nobody answers aloud. At the end, ask silently: which of these four does your top task need most?',
    },
  ),

  // 41 · custom ErrorPreventionDemo (7 min)
  slide6(
    5,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Delete by Mistake',
        subtitle: 'Four protections, 400 actions, 40 slips (illustrative)',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer-run' },
      },
      component: 'ErrorPreventionDemo',
    },
    {
      t: 7,
      points: [
        'The scene: an order line can be deleted by mistake with a floury sleeve (Salma, note 6 in Session 4). In our case, illustrative numbers: 400 actions, 40 of them slips.',
        'Four protections, one at a time: none (40 lines lost), “Are you sure?” (34 lost: people click through when rushed, and 400 interruptions), undo for 8 seconds (4 lost), hold the button for 1 second (6 lost).',
        'Why confirmation is weak: it asks at the moment people are least able to think, and after a few hundred times it becomes a reflex “yes”. Undo asks nothing, interrupts nobody, and lets the person fix the slip when they notice it.',
        'Hold-to-delete is a light forcing function: good when undo is impossible or the action is rare and serious.',
        'Rule of thumb: prefer undo to asking. For actions that cannot be undone (a sent message, anything near a hot oven), use a strong, deliberate step.',
        'Teams will apply this to the most dangerous action in their own top task.',
      ],
      script:
        'Salma wipes her sleeve over the screen and an order line disappears. Let us compare four protections, with 400 actions and 40 slips. First: nothing. Forty lines lost. Second: Are you sure? Think for a moment: how many will be saved? Now watch. Thirty-four lost. People click yes without reading when they are rushed, and everyone has been interrupted four hundred times. Third: undo for eight seconds. Four lost. The slip is noticed and repaired in one tap, and nobody was interrupted. Fourth: hold the button for one second. Six lost. The numbers are illustrative, but the lesson is real: prefer undo to asking.',
      tip: 'Run “none” first as the calm baseline. Before each of the next protections give 5 seconds of silent thinking: teams of two write on paper how many lines they think will be lost. Then click Run 400 actions. Read the counters aloud, and say that the numbers are illustrative. Nobody speaks to the room.',
    },
  ),

  // 42 · versus: confirmation vs undo (3 min)
  slide6(
    5,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'Ask First or Fix After?',
        subtitle: 'Confirmation and undo, side by side',
        badge: { icon: 'scale', label: 'Compare', value: 'Confirm vs undo' },
      },
      leftLabel: '"ARE YOU SURE?"',
      rightLabel: 'UNDO',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'clock', left: 'Stops everyone, every time: 400 interruptions', right: 'Interrupts nobody; used only after a slip' },
        { icon: 'brain', left: 'People click yes without reading when rushed', right: 'The person decides when they see the result' },
        { icon: 'target', left: 'In our case: 34 of 40 slips still got through', right: 'In our case: 4 of 40 lost, within 8 seconds' },
        { icon: 'alert', left: 'Right for what cannot be undone or could hurt', right: 'Right for most everyday actions' },
      ],
      takeaway: 'Prefer undo to asking. Keep the strong stop for actions that cannot be undone.',
    },
    {
      t: 3,
      points: [
        'Confirmation dialogs feel safe to the designer, but they train people to click through. Each extra question makes the next one less read.',
        'Undo makes errors cheap: it needs the system to keep the old state for a short time (here 8 seconds) and to show clearly that undo is there (feedback from Act 4).',
        'Not everything can be undone: a message that has been sent, a batch that has left the oven, anything physical. For those, use a stronger and more deliberate step: a hold, a second person’s tick, a physical guard.',
        'Safety and accessibility: near the ovens the protection must not depend on fast hands or good eyesight; it can be a deliberate action, a large target and a second person.',
        'Numbers are illustrative “in our case”, 40 slips in 400 actions.',
      ],
      script:
        'On the left, ask first. On the right, fix after. Look at the rows. Asking interrupts everyone every time, and when people are rushed they click yes without reading: thirty-four of the forty slips still went through. Undo interrupts nobody and let the person repair it within eight seconds: four lost. So the rule is: prefer undo to asking. The exception is what cannot be undone, or what could hurt someone. There, a strong deliberate step is right: holding a button, a second person’s tick, a physical guard.',
      tip: 'Show the left side of a row, give 5 seconds of silent thinking (“would I read this when rushed?”), then click the switch to reveal the right side. Repeat per row. No question to the room.',
    },
  ),

  // 43 · custom ErrorMessageDemo (6 min)
  slide6(
    5,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Rewrite the Error Message',
        subtitle: 'From a code to what happened, why, and what to do',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer-run' },
      },
      component: 'ErrorMessageDemo',
    },
    {
      t: 6,
      points: [
        'Three bad messages, one at a time: “Error 42: invalid input”, “Network error”, “Operation failed”. Each tells the baker nothing useful.',
        'Three questions: what happened, why, what do I do now? The demo shows the three empty slots in red for the bad message, then fills them.',
        'Good version 1, in our case: “The amount must be between 1 and 500. You typed 600. Change it, or ask Hassan to approve it.”',
        'Good version 2: “Not sent. The connection is weak near the ovens. We will try again; your plan is still showing.”',
        'Plain words, real numbers, no codes. Numbers and icons help people who read French less easily (R6), and the message should not rely on colour alone.',
        'Teams will write the message for one of their own errors in the next activity.',
      ],
      script:
        'Here is a message from today’s tools: Error 42, invalid input. Think for a moment: if you were Salma, what would you do next? Now we ask three questions. What happened? Why? What do I do now? The message answers none. Now we fill the three slots. The amount must be between 1 and 500. You typed 600. Change it, or ask Hassan to approve it. Same situation, but now the baker knows what happened, why, and what to do. Same for Network error: Not sent. The connection is weak near the ovens. We will try again; your plan is still showing. No codes, plain words, real numbers.',
      tip: 'Show the first bad message and give 5 seconds of silent thinking (“what happened? why? what now?”). Click Reveal 1 to flag the empty slots, Reveal 2 to fill them, then use the before/after switch. Repeat with the next message. Nobody speaks to the room.',
    },
  ),

  // 44 · checklist: a good error message (3 min)
  slide6(
    5,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'A Good Error Message',
        subtitle: 'Five questions before you keep a message',
        badge: { icon: 'check', label: 'Toolbox', value: '5 questions' },
      },
      items: [
        { icon: 'flag', title: 'Says what happened', text: 'Name the problem in the user’s words, with the real value if there is one.' },
        { icon: 'brain', title: 'Says why', text: 'One short reason, so the person learns and does not blame themselves.' },
        { icon: 'route', title: 'Says what to do', text: 'One clear next step, with a button or a person to ask.' },
        { icon: 'book', title: 'Plain words, no codes', text: 'No “Error 42”. Short, numbers and icons first, kind in tone.' },
        { icon: 'eye', title: 'Keeps work, is easy to see', text: 'Nothing the person did is lost. Not colour alone, and readable from where they stand.' },
      ],
      footer: 'If the error could hurt someone, do not only write a message: prevent it in the design.',
    },
    {
      t: 3,
      points: [
        'The three parts: what happened, why, what to do. Add plain language, and no loss of work.',
        'Tone: neutral and helpful, never blaming (“You made an error”). The system is the one that could not do it.',
        'Accessibility: do not rely on colour alone (red) to say something went wrong; add words or an icon. Place the message next to the problem and keep it until the person acts. Short enough to read from 2 to 4 metres where that applies.',
        'Safety: a message is the last line of defence. For errors that could hurt, prevent first with constraints and forcing functions; a message alone is not enough.',
        'Fresh Batch check: “The amount must be between 1 and 500. You typed 600. Change it, or ask Hassan to approve it.” passes all five.',
      ],
      script:
        'Five questions for every error message. Does it say what happened? Does it say why? Does it say what to do? Is it in plain words, with no codes? And does it keep the person’s work and stay easy to see, not just a red colour? Check the bakery message: the amount must be between 1 and 500, you typed 600, change it or ask Hassan. Yes to all five. One more thing: if the error could hurt someone, a message is not enough. The design must prevent it.',
      tip: 'Click the five items one by one. After the third give 5 seconds of silent thinking (“does my own message do this?”). Tell teams: the practice uses these questions. Nobody answers aloud.',
    },
  ),

  // 45 · activity: the error plan (9 min)
  slide6(
    5,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Write Your Error Plan',
        subtitle: 'Three errors: prevent, message, recover',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 9 min' },
      },
      label: 'Practice · Error plan',
      chip: 'TEAMS OF TWO · 9 MINUTES',
      title: 'Write the error plan for your top task',
      steps: [
        { text: 'Take your **top task** and its flow from Act 3. List **three likely errors**: for each, say if it is a **slip** or a **mistake**, and what it would cost. Mark any that **could hurt someone**.' },
        { text: 'For each error write how you would **prevent** it: a **constraint**, a **safe default** or a **forcing function**. For a risky error choose a **stronger protection**.' },
        { text: 'For each error write the **message** (what happened, why, what to do) in **plain words**, and **how to recover**: **undo**, retry or ask. Check it with the **five questions**.' },
      ],
      timerSeconds: 540,
      timerLabel: 'Practice Clock',
      goal: 'Plan how your interface prevents errors, explains them and helps people recover.',
      output: 'An error plan on paper: three errors, each with prevention, a three-part message and a recovery.',
    },
    {
      t: 9,
      points: [
        'Fresh Batch model, to read aloud once: error “600 instead of 60” (a mistake): prevent with a stepper that stops at 500 and a tick above twice the usual; message “The amount must be between 1 and 500. You typed 600. Change it, or ask Hassan to approve it.”; recover by editing, or ask Hassan.',
        'Second model: “Delete line” by a floury sleeve (a slip): prevent with a large gap between Delete and Done; recover with undo for 8 seconds; message “Line for shop 14 deleted. Undo”.',
        'Each team uses its own top task and flow from Act 3, and its state table from Act 4; the broken interface is the starting point.',
        'Common mistakes: a message that is only a code, “Are you sure?” everywhere, no recovery path, only the happy errors. Remind teams to mark errors that could hurt (for example next to the ovens) and give them the strongest protection.',
        'Everything on paper, in words; no screens. This plan goes straight into the Studio (Act 6, step 3).',
      ],
      script:
        'Nine minutes, with your partner. Take your top task. List three errors that are likely: a slip, a mistake, and one that could really hurt if you have one. For each one, write how you prevent it: a limit, a safe default, or a step that must be done first. Then write the message in three parts: what happened, why, what to do, in plain words. And write how the person recovers: undo, retry, or ask someone. In the bakery: typing 600 for 60 is stopped by a limit of 500, and above twice the usual needs Hassan’s tick. A deleted line comes back with undo. Be honest about the risky ones: they deserve stronger protection.',
      tip: 'Read the two Fresh Batch models once, then start the timer. Walk the room quietly; read over shoulders only if invited. Privately hint at teams that wrote “Are you sure?” everywhere or only a code. Say the time at 3 minutes and at 1 minute left. Nobody presents.',
    },
  ),
];
