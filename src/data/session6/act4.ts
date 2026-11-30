import { slide6 } from '../session6Helpers';
import type { Slide6 } from '../session6Types';

/**
 * Session 6, act 4: FEEDBACK AND STATES (slides 28-37, 45 minutes).
 * Minutes: 1 + 3 + 8 + 3 + 8 + 3 + 2 + 10 + 4 + 3 = 45.
 * See course/teacher/session6-plan.md and session6-case.md (Fresh Batch: the control "I saw it", the three time limits, the state table).
 * Numbers are illustrative ("in our case"). Everything on paper, in words: no screens.
 */
export const ACT_4_SLIDES: Slide6[] = [
  /* 28 · divider (1 min) */
  slide6(
    4,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 4,
      title: 'Feedback and States',
      question: 'How does the system answer every action?',
      learn: [
        'IN: the task flows you wrote in Act 3',
        'Feedback, the three time limits (0.1 s, 1 s, 10 s) and the states of a screen',
        'OUT: a state table and the exact words of the feedback',
      ],
    },
    {
      t: 1,
      points: [
        'Act 3 gave each task a path. Act 4 asks what the person sees at every step of that path: did it work, is it still working, did it fail.',
        'Thread: flows in, a state table and the words of the feedback out. Act 5 then deals with errors and recovery.',
        'Everything stays on paper, in words and tables. No screens, no drawing.',
      ],
      script:
        'Your flows say what people do. Now we look at what the system says back. Every step of a flow needs an answer. Your flows go in. A state table and the exact words of your messages come out.',
      tip: 'Short slide. Ask teams to put their flows from Act 3 on the table. Nobody answers anything.',
    },
  ),

  /* 29 · spotlight: feedback closes the loop (3 min) */
  slide6(
    4,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Feedback Closes the Loop',
        subtitle: 'The system answers every action',
        badge: { icon: 'activity', label: 'Key idea', value: 'Feedback' },
      },
      statement:
        'Feedback is the system’s answer to an action. Without it, the person cannot tell whether anything happened: the loop stays open.',
      points: [
        { icon: 'eye', lead: 'Seen', text: 'The answer can be seen from where the person stands.' },
        { icon: 'zap', lead: 'Right away', text: 'It comes fast enough that the person is not left guessing.' },
        { icon: 'book', lead: 'Plain words', text: 'It says what happened, in the words of the users.' },
      ],
      takeaway: 'In our case: a tap on “I saw it” must answer at once, and say how many stations have seen the change.',
    },
    {
      t: 3,
      points: [
        'Recall Act 1: Norman’s action loop (goal, do, the world changes, see, judge) and the evaluation gulf, “what happened?”. Feedback is what lets the person cross that gulf.',
        'Good feedback is visible (from where the person stands), timely (right away) and clear (plain words, no codes). Silence is also an answer, and it is usually read as “it did not work”.',
        'Fresh Batch example first: a baker taps “I saw it” and nothing changes; in our case that baker taps again, and again. Then each team thinks about its own most important control.',
      ],
      script:
        'Remember the action loop from the start of the session. You act, the world changes, you look, you judge. Feedback is the step where the system shows the change. If it shows nothing, the person has to guess. In our bakery, a baker taps “I saw it” at twenty past three. If nothing changes, she does not know if Hassan will ever learn that she saw it. So she taps again. Feedback should be visible from where she stands, fast, and in plain words.',
      tip: 'Read the statement, then click the three points one at a time. Before each click give 5 seconds of silent thinking: “what goes wrong if this is missing?”. Nobody answers aloud. Say clearly: the example is the bakery; then you do it for your own project.',
    },
  ),

  /* 30 · custom FeedbackTimingDemo (8 min) */
  slide6(
    4,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: How Long Is Too Long?',
        subtitle: 'The same tap answered at 0.1 s, 1 s and 10 s',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'FeedbackTimingDemo',
    },
    {
      t: 8,
      points: [
        'Four versions of the same tap on “I saw it”: an answer after 0.1 s, after 1 s with “Sending…”, after 10 s with nothing, and after 10 s with a progress message (“Still sending, 3 of 4 reached”).',
        'Watch the baker’s behaviour, the patience meter and the duplicates counter. With 10 s of silence the baker taps four times and four duplicate “seen” marks appear (illustrative).',
        'The aha: the speed and the presence of the answer decide whether people trust, wait or repeat. A message or a progress sign makes a slow answer bearable.',
      ],
      script:
        'Same tap, four answers. First: the button turns green almost at once, a tenth of a second. It feels like the baker did it herself. Second: one second, with the word “Sending…”. Still calm, because she was told. Third: ten seconds and nothing. She taps again, and again: four taps, four duplicate marks, and Hassan’s counter is wrong. Fourth: ten seconds, but the screen says “Still sending, 3 of 4 reached”. She waits. The wait is the same; the difference is what the screen said.',
      tip: 'Click “Tap” on the first version and, before the answer appears, give 5 seconds of silent thinking: “what will the baker do?”. Repeat for each version and keep the same wording: “what the baker sees, what the baker does”. Point at the patience meter and the duplicates counter. Say “illustrative” when reading numbers. Nobody answers aloud.',
    },
  ),

  /* 31 · flipcards: three time limits (3 min) */
  slide6(
    4,
    'concept_model',
    {
      kind: 'flipcards',
      heading: {
        title: 'Three Time Limits',
        subtitle: 'A rule of thumb from Session 2: 0.1 s, 1 s, 10 s',
        badge: { icon: 'timer', label: 'Rule of thumb', value: '0.1 s · 1 s · 10 s' },
      },
      cards: [
        {
          icon: 'zap',
          term: '0.1 second',
          front: 'Feels instant: the person did it themselves',
          back: 'Under about a tenth of a second, the answer feels like part of the action itself. No message is needed.',
          example: 'The tick turns green as the finger lifts.',
        },
        {
          icon: 'hourglass',
          term: '1 second',
          front: 'The person’s flow of thought is kept',
          back: 'Up to about a second, people notice the delay but keep their train of thought. Show that something is happening.',
          example: 'Show the word “Sending…” right away.',
        },
        {
          icon: 'gauge',
          term: '10 seconds',
          front: 'Attention is lost: the person drifts or repeats',
          back: 'Around ten seconds is the limit of keeping attention on one task. Beyond it, show progress or the person taps again.',
          example: '“Still sending, 3 of 4 reached.”',
        },
      ],
      takeaway: 'Only a rule of thumb: the longer the wait, the more the screen must say. Our latency budgets from Session 2 use the same three numbers.',
    },
    {
      t: 3,
      points: [
        'These three limits are a commonly used rule of thumb (Nielsen), seen in Session 2 in our latency budgets. They are not exact laws; they are anchors for design decisions.',
        '0.1 s: feels instant, no message. 1 s: the delay is noticed but the thought is not broken; show “Sending…”. 10 s: the limit for keeping attention; beyond it show progress, or people repeat or leave.',
        'Link to the demo: a baker with floury hands who gets no answer at 10 s taps again, and the system now has four marks instead of one. Each team will write a timing for each state in practice 36.',
      ],
      script:
        'Three numbers to remember, as a rule of thumb. A tenth of a second: it feels instant. A second: people notice, but their thought continues, so say “Sending…”. Ten seconds: attention is gone, so show progress or people tap again. You saw these numbers in Session 2 in our latency budgets. Now we use them for the words on the screen.',
      tip: 'Flip the three cards in order. Before each flip give 5 seconds of silent thinking: “what would you do at this wait?”. Nobody answers aloud. Say “rule of thumb” each time so nobody takes the numbers as exact laws.',
    },
  ),

  /* 32 · custom StatesDemo (8 min) */
  slide6(
    4,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: One Control, Six States',
        subtitle: 'Ready, working, done, failed, offline, empty',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'StatesDemo',
    },
    {
      t: 8,
      points: [
        'A state is a condition of a control or screen at a moment: one control, “I saw it”, goes through ready, working, done, failed, offline and empty. The state table on screen has four columns: state, what the user sees, what the user can do, what the system says.',
        'The current row is highlighted and the mock-up changes with it. “Trigger a failure” shows the weak Wi-Fi near the ovens: failed, then offline, with the last plan still readable (R7).',
        'The final “All six” view shows one rule per state. The aha: design every state, not only the happy one.',
      ],
      script:
        'Here is our one control, “I saw it”. Ready: a big blue button. Working: greyed, with “Sending…”. Done: green, “Seen 03:41”, and a counter, “3 of 4 stations”. Now the Wi-Fi near the ovens gets weak. Failed: “Not sent. Will try again”. Then offline: the plan from 03:12 stays on screen so the baker can still read it. And the empty state: nothing is changed right now, and the screen says it calmly instead of staying blank. The happy path is one state of six.',
      tip: 'Click “Next state” and give 5 seconds of silent thinking before each: “what does the baker see now? what can she do?”. Point at the highlighted row of the table. Then click “Trigger a failure”, and finally “All six”. Nobody answers aloud.',
    },
  ),

  /* 33 · tiles: states to design for every screen (3 min) */
  slide6(
    4,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'The States of Every Screen',
        subtitle: 'Six situations to design for, not only one',
        badge: { icon: 'layers', label: 'States', value: '6 to design' },
      },
      tiles: [
        {
          icon: 'check',
          name: 'Ready',
          tells: 'Waiting for the person to act',
          when: 'Show what can be done: a big blue “I saw it”.',
          tag: 'Start',
        },
        {
          icon: 'hourglass',
          name: 'Working',
          tells: 'The action is being handled',
          when: 'Say “Sending…” and ignore a second tap.',
          tag: 'Wait',
        },
        {
          icon: 'flag',
          name: 'Done',
          tells: 'The action worked',
          when: 'Show proof: green “Seen 03:41”, “3 of 4 stations”.',
          tag: 'Success',
        },
        {
          icon: 'alert',
          name: 'Failed',
          tells: 'The action did not work',
          when: 'Say what, and what happens next: “Will try again”.',
          tag: 'Error',
        },
        {
          icon: 'server',
          name: 'Offline',
          tells: 'No connection to the system',
          when: 'Keep the last plan, say when it is from (R7).',
          tag: 'No link',
        },
        {
          icon: 'list',
          name: 'Empty',
          tells: 'There is nothing to show yet',
          when: 'Say it calmly: “No changes right now”.',
          tag: 'Nothing',
        },
      ],
      takeaway: 'A blank screen is not a state. People read a blank screen as broken.',
    },
    {
      t: 3,
      points: [
        'Six states cover most screens and controls: ready, working, done, failed, offline, empty. Many teams design only “ready” and “done”; the other four are where trust is won or lost.',
        'Each state needs three things written down: what the user sees, what the user can do, what the system says. This is the state table of practice 35.',
        'Fresh Batch example: “I saw it” in each state. For another team’s control the names may change (“loading” for working), but the idea is the same.',
      ],
      script:
        'Six states to design for, every time. Ready: the person can act. Working: the system is busy, say so. Done: show proof. Failed: say what, and what happens next. Offline: keep what you have, and say how old it is. Empty: say that nothing is there yet, rather than leaving a blank. The blank screen is the worst state, because people think it is broken. Think silently about which of these you have never designed for in your own project.',
      tip: 'Click the six tiles one at a time. Before each click give 5 seconds of silent thinking: “has my interface got this state?”. Nobody answers aloud. Tell teams the state table of the next practice uses exactly these six.',
    },
  ),

  /* 34 · versus: silent screen vs a screen that tells (2 min) */
  slide6(
    4,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'Silent or Telling?',
        subtitle: 'The same moment on two kinds of screen',
        badge: { icon: 'scale', label: 'Compare', value: 'Silent vs telling' },
      },
      leftLabel: 'SILENT screen',
      rightLabel: 'Screen that TELLS',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'pointer', left: 'After the tap: nothing changes', right: 'After the tap: green “Seen 03:41” at once' },
        { icon: 'hourglass', left: 'A slow send: the button just waits', right: 'A slow send: “Sending…”, then “3 of 4 reached”' },
        { icon: 'server', left: 'No Wi-Fi: the plan disappears', right: 'No Wi-Fi: the 03:12 plan stays, marked offline' },
        { icon: 'list', left: 'No changes: a blank screen', right: 'No changes: “No changes right now”' },
      ],
      takeaway: 'Same system, same speed. The silent screen makes people tap again, ask around and distrust it.',
    },
    {
      t: 2,
      points: [
        'Both screens do the same work in the same time; only the words differ. The silent screen leaves the person with the evaluation gulf from Act 1.',
        'Consequences in our case (illustrative): repeated taps and duplicate marks, a baker walking to ask Hassan, a plan that vanishes at the moment it is needed.',
        'Quick, no new theory: it prepares the practice by showing what “a screen that tells” looks like in words.',
      ],
      script:
        'Same four moments, two kinds of screen. After the tap: nothing, or a green “Seen 03:41”. A slow send: a waiting button, or “Sending…” and then “3 of 4 reached”. No Wi-Fi: the plan vanishes, or it stays with a note that it is from 03:12. No changes: a blank screen, or a calm sentence. Nothing here costs more computing. It only costs the decision to speak.',
      tip: 'Show the silent side first and give 5 seconds of silent thinking: “what would you do as the baker?”. Then switch to the right side and read the four rows. Keep it to two minutes. Nobody answers aloud.',
    },
  ),

  /* 35 · activity: state table (10 min) */
  slide6(
    4,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Write Your State Table',
        subtitle: 'Six rows, four columns, on paper',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 10 min' },
      },
      label: 'Practice · Act 4',
      chip: 'TEAM OF TWO · 10 MINUTES',
      title: 'Write the state table of your most important screen or control',
      steps: [
        { text: 'Choose **one control or screen** from your most important task (the flow of Act 3). Write its name at the top of a page and rule **six rows**: ready, working, done, failed, offline, empty.' },
        { text: 'Make **four columns**: **state**, **what the user sees**, **what the user can do**, **what the system says**. Fill them row by row, in short plain phrases, no drawing.' },
        { text: 'Look for a **blank** or a **silent** row. Rewrite it so the user always sees something and knows what to do next. Mark a state that does **not apply** with a reason.' },
      ],
      timerSeconds: 600,
      timerLabel: 'Practice Clock',
      goal: 'Make sure your most important control behaves well in every situation, not only when everything works.',
      output: 'A paper state table: 6 states by 4 columns, with no blank cell.',
    },
    {
      t: 10,
      points: [
        'Each team works on its own project: the most important control or screen of the flow from Act 3. The broken interface is the starting point, never modified.',
        'Example format, bakery: Ready | big blue button “I saw it” | press it | (nothing). Working | greyed, spinner | wait; a second press does nothing | “Sending…”. Row by row, in words.',
        'Common traps: filling only ready and done, writing “nothing” in the user-sees column, or writing screen design instead of behaviour. A state that does not apply is allowed if the reason is written.',
      ],
      script:
        'Ten minutes at your table. Pick the control or screen of your most important task. Rule six rows: ready, working, done, failed, offline, empty. Four columns: what the user sees, what the user can do, what the system says. Fill it in short words. When you find a row that says “nothing”, rewrite it. In our bakery, “offline” became “the plan from 03:12 stays on screen”. That is the kind of line you are looking for.',
      tip: 'Walk the room and read over shoulders. Help quietly: “what does the user see when the connection drops?”, “what can they do in that state?”. Never ask a team to read aloud. Say when 5 minutes remain, and again when 1 minute remains.',
    },
  ),

  /* 36 · activity: words and timing (4 min) */
  slide6(
    4,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Write the Words',
        subtitle: 'The exact message for each state, and its timing',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 4 min' },
      },
      label: 'Practice · Act 4',
      chip: 'TEAM OF TWO · 4 MINUTES',
      title: 'Write the exact words of each state and check the timing',
      steps: [
        { text: 'In the last column of your table, write the **exact message** for each state, in the **words your users use**. Short, with numbers (“3 of 4”), no codes.' },
        { text: 'Beside each message write **when** it appears: **at once (0.1 s)**, **within 1 s**, or **after a long wait (10 s) with progress**. Use the three limits.' },
        { text: 'Read each message as if you were your user, from their place, with their hands. Cut every word that is not needed.' },
      ],
      timerSeconds: 240,
      timerLabel: 'Practice Clock',
      goal: 'Give every state a message the user can read and trust, at the right moment.',
      output: 'Exact words and a timing next to every state of your table.',
    },
    {
      t: 4,
      points: [
        'Each team uses its own state table from practice 35. The words come from the users’ language, as in the label test of Session 5, not from the team’s vocabulary.',
        'Bakery example: working = “Sending…” within 1 s; slow = “Still sending, 3 of 4 reached” at about 10 s; failed = “Not sent. Will try again”; offline = “Offline: showing the plan from 03:12”.',
        'These words and timings go into the Interaction Pack as the feedback rules: instant, sending, done.',
      ],
      script:
        'Four minutes. Take your table and write the exact words for each state, the way a baker or your own user would say them. Short, with numbers, no codes. Beside each message write when it appears: at once, within a second, or after ten seconds with progress. Then read it as your user, standing at their place with their hands busy. Cut every word you do not need.',
      tip: 'Walk the room and read over shoulders. Help quietly: “how would your user say this?”, “is there a number you can show?”. Never ask a team to read aloud. Say when 1 minute remains.',
    },
  ),

  /* 37 · checklist: feedback check (3 min) */
  slide6(
    4,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'Feedback Check',
        subtitle: 'Four questions to ask of your table',
        badge: { icon: 'check', label: 'Toolbox', value: '4 checks' },
      },
      items: [
        {
          icon: 'check',
          title: 'Every action answers',
          text: 'No tap, press or send leaves the user without a visible answer.',
        },
        {
          icon: 'timer',
          title: 'The timing fits',
          text: 'Instant is instant, about 1 s says “Sending…”, 10 s shows progress.',
        },
        {
          icon: 'layers',
          title: 'All six states written',
          text: 'Ready, working, done, failed, offline and empty each have a row and no blank.',
        },
        {
          icon: 'book',
          title: 'Words the user knows',
          text: 'Plain words and numbers, no codes, readable from the user’s place.',
        },
      ],
      footer: 'Bakery: “I saw it” answers at once, tells “3 of 4”, and keeps the plan offline.',
    },
    {
      t: 3,
      points: [
        'Four checks to apply to the state table and words on paper: every action answers, the timing matches the three limits, all six states are written, the words are the users’ words.',
        'The checks are fast and catch obvious gaps; they do not replace trying it with two real people, which is the walk-through of Act 6.',
        'The state table and the feedback words are two parts of the Interaction Pack. Act 5 now adds the error plan, which builds on the failed state.',
      ],
      script:
        'Four checks. One: every action gets an answer. Two: the timing fits the three limits. Three: all six states are written, with no blank. Four: the words are the user’s words, with numbers, no codes. In our bakery, “I saw it” answers at once, says how many stations have seen the change, and keeps the plan when the Wi-Fi drops. Hold your own table next to this list and check it silently.',
      tip: 'Click the items one at a time. After each, give 10 seconds of silent checking: students look at their own table and tick or mark it. Nobody answers aloud and nobody shows anything. Say that failed states return in Act 5.',
    },
  ),
];
