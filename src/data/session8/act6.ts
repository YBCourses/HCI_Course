import { slide8 } from '../session8Helpers';
import type { Slide8 } from '../session8Types';

/**
 * Session 8, act 6: studio, build your prototype (see course/teacher/session8-plan.md).
 * Minutes: 1 + 4 + 20 + 20 + 25 + 25 + 3 + 1 + 1 = 100.
 */
export const ACT_6_SLIDES: Slide8[] = [
  // 36 · divider (1)
  slide8(
    6,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 6,
      title: 'Studio: Build Your Prototype',
      question: 'Can you build one task flow that people can try, from paper to polish?',
      learn: [
        'IN: Structure Pack (which screens exist), Interaction Pack (what happens when people act), Interface Pack (how it looks and reads)',
        'Build ONE task flow of 3 to 5 screens: paper, then low, mid and high fidelity in the Lab',
        'OUT: the Prototype Pack (Milestone 8), the input of Session 9, Evaluation',
      ],
    },
    {
      t: 1,
      points: [
        'This is the only hands-on act of the session: 100 minutes, in teams of two, at their own tables. Nobody presents.',
        'IN: all three packs. The Structure Pack says which screens exist, the Interaction Pack says what happens when people act, the Interface Pack says how it looks and reads. OUT: the Prototype Pack.',
        'One prototype goes through four fidelities: paper, low, mid, high. A clickable prototype tests flow and behaviour; the look comes last.',
      ],
      script:
        'Now it is your turn. For the next hundred minutes you build a prototype of your own project, with your partner, at your table. You bring three packs: the Structure Pack tells you which screens exist, the Interaction Pack tells you what happens when people act, and the Interface Pack tells you how it looks and reads. You start on paper, then you move to the Lab and build the same prototype at three more levels of detail. Nobody presents.',
      tip: 'Say that the studio is in teams of two, at their own tables, and that nobody presents. Pause 3 seconds, then click to the next slide.',
    },
  ),

  // 37 · activity: rules (4)
  slide8(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio: Your Prototype Pack',
        subtitle: 'Four steps, all inside your team of two',
        badge: { icon: 'clock', label: 'Studio', value: '4 steps · 90 min' },
      },
      label: 'Studio · Rules',
      chip: 'TEAMS OF TWO · FOUR STEPS',
      title: 'One task flow, four fidelities',
      steps: [
        { text: '**Step 1 (20 min):** **paper** screens from your **Structure Pack**, with a classmate as the computer.' },
        { text: '**Steps 2 and 3 (20 + 25 min):** open the **Lab** (button **LAB** at the top of Session 8). Build **low**, then **mid** fidelity from your **Interaction Pack**.' },
        { text: '**Step 4 (25 min):** switch to **high**: apply your **Interface Pack**, add **one micro-animation**, check the contrast.' },
      ],
      timerSeconds: 240,
      timerLabel: 'Read the rules',
      goal: 'Turn your three packs into something a person can try, using the lowest fidelity that answers each question.',
      output: 'Your Prototype Pack: paper photos, screens exported from the Lab, task script, quick-test notes, decision list.',
    },
    {
      t: 4,
      points: [
        'Four steps: paper (20), low in the Lab (20), mid (25, with a quick test), high (25). One task flow, 3 to 5 screens, taken from the team\'s own project. Fresh Batch is only a model.',
        'The Lab: button LAB at the top of Session 8. It autosaves in the browser, one prototype per team; put both names in the prototype name. Open the panel "My three packs" and paste your hints: it is your source on every step. Rectangles and words only: nobody draws.',
        'Keep everything for the Prototype Pack: photograph the paper screens, export the Lab frames as PNG, and write the task script, test notes and the decision list (kept, changed, dropped) as you go.',
      ],
      script:
        'Here are the rules for the studio. You choose one task flow from your own project, three to five screens. Step one, twenty minutes: paper screens, and a classmate who plays the computer. Step two, twenty minutes: open the Lab, with the button at the top of this session, and build the same flow in low fidelity: grey rectangles, words, and hotspots. Step three, twenty-five minutes: mid fidelity, real words, sizes and states, and a quick test. Step four, twenty-five minutes: high fidelity, where you apply your Interface Pack. Keep everything: photos, exports and notes. Read these rules silently now.',
      tip: 'Stay silent for 4 minutes while teams read. Make sure every team has the Lab open in the browser and has named its prototype with both names. Then start the clock for step 1. Nobody presents; answer quietly at tables.',
    },
  ),

  // 38 · step 1: paper (20)
  slide8(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 1: Paper',
        subtitle: 'Paper screens and a classmate as the computer',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 1 · 20 min' },
      },
      label: 'Studio · Step 1 of 4',
      chip: 'TEAMS OF TWO · 20 MINUTES',
      title: 'Paper screens, a computer and a task',
      steps: [
        { text: 'From your **Structure Pack**, draw each screen on a **card** (3 to 5), with its **name**. Add **sticky notes** for the states of your **Interaction Pack**.' },
        { text: 'Write a **task script** in plain words, no hints. One of you is the **user**, the other the **computer**: swap the cards when the user taps.' },
        { text: 'Run it, **swap roles**, run it again. **Note every hesitation**, not opinions. Stop at 5 minutes. **Photograph** the cards.' },
      ],
      timerSeconds: 1200,
      timerLabel: 'Step 1 Clock',
      goal: 'Find out, for free, whether the screens are in the right order and the words are understood.',
      output: 'Paper screens (photographed), a task script, and a list of hesitations with what you will change.',
    },
    {
      t: 20,
      points: [
        'Draws from the Structure Pack (which screens exist, with their names) and from the Interaction Pack (the task flow and its states). Paper stays on paper: index cards or A5, marker, sticky notes.',
        'Fresh Batch model: 4 cards (ORDERS, NOW with banner, NOW after tap, NOW at Hassan) and the task "A change just arrived. Find out what it is and tell the board you saw it." In our case, 2 of 6 testers were confused by the order of the cards: a flow problem found for free.',
        'Roles: user does the task, computer swaps the cards, nobody says anything that helps. One question allowed: "What would you do next?" A third person is not needed: partners swap roles, the neighbour team can lend a tester.',
        'Suggested timing: 8 min draw, 4 min script, 8 min runs and notes. Do not polish: a crossed-out word is fine.',
      ],
      script:
        'Step one: paper. From your Structure Pack, draw each screen on a card and write its name. Three to five screens. Add sticky notes for the states you listed in your Interaction Pack. Then write your task script in plain words, with no hints. One of you is the user, the other is the computer: when the user taps something, the computer puts the next card in front of them. Run it, swap roles, run it again. Write down every moment the user hesitates, not what they think of it. Photograph your cards at the end. Twenty minutes.',
      tip: 'Start the clock. Look for cards with no name, scripts that give hints ("tap the big button"), and computers who help the user. At 8 minutes remind teams to start running; at 15 minutes ask them to swap roles; in the last minute, photos.',
    },
  ),

  // 39 · step 2: low fidelity in the Lab (20)
  slide8(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 2: Low Fidelity',
        subtitle: 'Grey rectangles, words and hotspots, then Play',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 2 · 20 min' },
      },
      label: 'Studio · Step 2 of 4',
      chip: 'TEAMS OF TWO · 20 MINUTES',
      title: 'Build your flow in the Lab and play it',
      steps: [
        { text: 'In the **Lab**, add one **frame** per paper card (**Structure Pack**) and name it. Add **parts** (button, text, box) with **words only**. Keep **LOW** on.' },
        { text: 'Mark the parts people tap as **hotspots** and pick the **target frame** (the flow of your **Interaction Pack**). Check the **flow map**.' },
        { text: 'Press **Play** and do your task. Count the **wrong clicks**. Fix **dead ends** and **unreachable frames** from the checks panel.' },
      ],
      timerSeconds: 1200,
      timerLabel: 'Step 2 Clock',
      goal: 'Make the flow clickable and find out whether people can find and press the right thing.',
      output: 'A low-fidelity prototype in the Lab: your frames, hotspots and links, played once with the wrong clicks counted.',
    },
    {
      t: 20,
      points: [
        'Draws from the Structure Pack (the frames) and the Interaction Pack (the links between them). Same flow as the paper version: one task, 3 to 5 frames, phone or wall format as in the project.',
        'Low fidelity: every part is a grey rectangle with its words, one font, one size, no colour, no icons. Do not choose sizes or colours yet: that is steps 3 and 4. The Fidelity checks panel shows counts of frames, hotspots, dead ends and unreachable frames: facts, not a score.',
        'Fresh Batch model: 4 frames, hotspots "Send change" and "I saw it". In our case, 3 wrong taps on the banner because it looked pressable: a banner that is not a button should not look like one.',
        'Play counts clicks outside any hotspot as wrong clicks. A team that plays its own prototype always finds a missing link in the first run.',
      ],
      script:
        'Step two: the Lab. For each paper card, add a frame with the same name. Add parts with words only: buttons, text, boxes. Keep the fidelity switch on low, so everything is grey: we do not care about size or colour yet. Then mark the parts people tap as hotspots, and choose the frame they lead to. That is the flow of your Interaction Pack. Press Play and do your task, as the user would. Count the wrong clicks. Then open the checks panel and fix dead ends and frames that cannot be reached. Twenty minutes.',
      tip: 'Start the clock. Walk the room and look for teams that style parts (stop them: the look comes last), frames with no hotspot, and hotspots that go to the wrong frame. Remind teams to put both names in the prototype name. At 15 minutes: everyone presses Play.',
    },
  ),

  // 40 · step 3: mid fidelity + quick test (25)
  slide8(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 3: Mid Fidelity',
        subtitle: 'Real words, sizes, reading order, states, a quick test',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 3 · 25 min' },
      },
      label: 'Studio · Step 3 of 4',
      chip: 'TEAMS OF TWO · 25 MINUTES',
      title: 'Real words and sizes, then test with a classmate',
      steps: [
        { text: 'Switch to **MID**. Write the **real words**. Give each part its **text size** and **weight**, and put the **first thing** in the **top-left** or biggest place (**Interface Pack**).' },
        { text: 'Add **state variants** from your **Interaction Pack** (ready, working, done, failed, offline, empty) and a **hotspot** that switches state.' },
        { text: 'Open **Test mode**: type your **task script**, **Start**, let a classmate do it, **Mark done**. Write **two problems** with a **severity** (0 to 4).' },
      ],
      timerSeconds: 1500,
      timerLabel: 'Step 3 Clock',
      goal: 'Make the words, sizes and states real, and measure the flow with one person who is not on your team.',
      output: 'A mid-fidelity prototype with states, plus one test run (time, wrong clicks) and two problems with a severity.',
    },
    {
      t: 25,
      points: [
        'Draws from the Interaction Pack (the states, the feedback) and from the Interface Pack (type scale and layout order). The Interface Pack tokens themselves are applied in step 4; here only sizes, weights and order.',
        'Fresh Batch model: "I saw it" in ready, working ("Sending..."), done ("Seen 03:41"), failed ("Not sent. Will try again"), offline and empty. In our case, one tester could not read the amount at mid fidelity: a size problem, found before any colour was applied.',
        'Quick test inside class: the tester is a classmate from a neighbour team (not a partner), the same task script, no help, only "What would you do next?" Success means done without help; read the time and the wrong clicks from the Test mode counters. Severity scale in our case: 0 none, 1 cosmetic, 2 minor, 3 major, 4 blocker.',
        'Write the first lines of the decision list (kept, changed, dropped): at least one change. Do not fix everything; log it.',
      ],
      script:
        'Step three: mid fidelity. Switch the Lab to mid. Replace every placeholder by the real words, and give each part its size and weight, so that the first thing people must see is the first thing they see. Then add state variants from your Interaction Pack: at least the ready, done and failed states of your key screen, with a hotspot that switches between them. Then test. Open Test mode, type your task script, press Start, and let a classmate from the next table do it. Say nothing that helps. Mark done, then write two problems with a severity. Twenty-five minutes.',
      tip: 'Start the clock. Look for placeholder words left in, sizes copied at random, and testers who get help. At 15 minutes tell teams to start the quick test and to borrow a tester from a neighbour table. At 5 minutes left, ask for the two problems and one entry in the decision list.',
    },
  ),

  // 41 · step 4: high fidelity (25)
  slide8(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 4: High Fidelity',
        subtitle: 'Your Interface Pack, one micro-animation, a check',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 4 · 25 min' },
      },
      label: 'Studio · Step 4 of 4',
      chip: 'TEAMS OF TWO · 25 MINUTES',
      title: 'Apply your Interface Pack and check it',
      steps: [
        { text: 'In the **Lab**, enter your **tokens** from your **Interface Pack**: **palette** (text, background, main, status colours), **type scale** and **spacing**. Give parts a **role**, then switch to **HIGH**.' },
        { text: 'Add **one micro-animation** for one state change from your **Interaction Pack** (for example **done**): about **200 ms**, **ease-out**, with a purpose.' },
        { text: 'Compare **before and after** with the fidelity switch. Read the **contrast ratios**, fix every **fail**, **export** your frames as **PNG**.' },
      ],
      timerSeconds: 1500,
      timerLabel: 'Step 4 Clock',
      goal: 'Give your tested flow the look of your product and prove with numbers that it can still be read.',
      output: 'A high-fidelity prototype: tokens applied, one purposeful micro-animation, contrast ratios checked, frames exported as PNG.',
    },
    {
      t: 25,
      points: [
        'Draws from the Interface Pack: palette with roles and contrast ratios, type scale, spacing scale. The flow is already tested in step 3: the look is applied last, and a prettier prototype can hide flow problems.',
        'Fresh Batch model: main #E5391C, text #222222, ready green, late amber (dark text), change red with white text; sizes 32, 40, 50; spacing 8 inside, 24 between; "I saw it" turns green with a short check, about 200 ms, ease-out. In our case, one baker thought the green "Seen" button was still pressable: a state problem that only appears at high fidelity.',
        'A micro-animation must have a purpose (feedback, show where something went, show a change of state); never decoration. Routine feedback never above 1 second. If the team has no time for motion, a simple state change counts as the fallback for reduced motion.',
        'Export: Export PNG makes a contact sheet of all frames at the current fidelity; "Export this frame" saves one. Save them in the team folder with the paper photos.',
      ],
      script:
        'Last step: high fidelity. Enter your tokens from your Interface Pack in the Lab: your palette, your type scale, your spacing. Give each part a role, a button gets the main colour, a banner gets the change colour, and then switch to high. Add one micro-animation, on one state change: about two hundred milliseconds, easing out, with a purpose. For the bakery, the I-saw-it button turns green with a short check. Then compare before and after, read the contrast ratios, fix every fail, and export your frames as images. Twenty-five minutes.',
      tip: 'Start the clock. Look for tokens typed from memory instead of from the pack, contrast fails left unfixed, and animations that last longer than a second. Remind teams that the flow stays as tested. At 5 minutes left, ask everyone to export the frames and save the file.',
    },
  ),

  // 42 · tiles: homework (3)
  slide8(
    6,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'Homework: Prototype Pack',
        subtitle: 'Milestone 8: what you keep, then test with 2 real people',
        badge: { icon: 'flag', label: 'Due', value: 'Before Session 9' },
      },
      tiles: [
        { icon: 'layers', name: 'Paper photos', tells: 'Photos of your paper screens, kept by the team.', when: 'From step 1.', tag: 'Part 1' },
        { icon: 'route', name: 'Four screens exported', tells: 'The frames from the Lab as PNG, at high fidelity.', when: 'Export PNG.', tag: 'Part 2' },
        { icon: 'eye', name: 'Task script', tells: 'The one task in plain words, with no hints.', when: 'Same wording for every tester.', tag: 'Part 3' },
        { icon: 'check', name: 'Quick-test notes', tells: 'Time, wrong clicks, hesitations, two problems with a severity.', when: 'From step 3.', tag: 'Part 4' },
        { icon: 'alert', name: 'Decision list', tells: 'What you kept, changed and dropped, and why.', when: 'One line each.', tag: 'Part 5' },
        { icon: 'users', name: 'Test with 2 real people', tells: 'Run your script with 2 people outside class and add their notes.', when: 'Anonymous, ask consent first.', tag: 'Also' },
      ],
      takeaway: 'One Prototype Pack per team of two, due before Session 9. Keep it: Session 9 evaluates it.',
    },
    {
      t: 3,
      points: [
        'Deliverable: Milestone 8, the Prototype Pack, one per team of two, due before Session 9. Five parts: paper photos, the four screens exported (3 to 5 if the flow needs it), task script, quick-test notes, decision list (kept, changed, dropped).',
        'Also: test with 2 real people outside class (not experts, not close friends), with the same task script and no help. Keep it anonymous and ask consent first; people may stop at any time. Add their times, wrong clicks and problems to the notes.',
        'Rule of thumb, attributed to Nielsen: about five people find most problems of a small prototype. Here the team has 2 classmates plus 2 real people, which is a first look, not a proof.',
        'The pack is the input of Session 9, where it is evaluated properly: task completion, SUS and SEQ scores, and statistics.',
      ],
      script:
        'Your homework is Milestone 8: the Prototype Pack. Keep your paper photos. Export your screens from the Lab. Add your task script, your quick-test notes, and a decision list: what you kept, what you changed and what you dropped. Then run your script with two real people outside class: ask permission, keep it anonymous, and give no help. Add their notes to the pack. It is due before session nine, where we will evaluate it properly.',
      tip: 'Click the six tiles one at a time, from Part 1 to the test with 2 real people, reading the short line of each. Pause 5 seconds after the last tile for silent note-taking. Confirm the template and the consent text are on the course portal. Take written questions at the lectern afterwards.',
    },
  ),

  // 43 · spotlight: three ideas (1)
  slide8(
    6,
    'summary_takeaway',
    {
      kind: 'spotlight',
      heading: { title: 'Three Ideas to Remember', subtitle: 'From three packs to something people can try' },
      statement: 'A prototype is a question: use the lowest fidelity that answers it.',
      points: [
        { icon: 'layers', lead: 'Paper first', text: 'Cheap to make, cheap to throw away, and it tests the flow.' },
        { icon: 'route', lead: 'Click, then read', text: 'Low fidelity tests where to press; mid tests words, sizes and states.' },
        { icon: 'eye', lead: 'Look last', text: 'High fidelity applies the Interface Pack after the flow works.' },
      ],
      takeaway: 'Your Prototype Pack is the hand-off to Session 9.',
    },
    {
      t: 1,
      points: [
        'Idea 1: a prototype is a question you can ask people; start on paper (Acts 1 and 2). Idea 2: clickable low and mid fidelity test flow, words, sizes and states (Act 3). Idea 3: the look is applied last, and a prettier prototype can hide flow problems (Act 4); test with a task, not an opinion (Act 5).',
        'Students can write each idea in their own notes.',
      ],
      script:
        'Three sentences to keep. A prototype is a question: use the lowest level of detail that can answer it. Start on paper, because it is cheap and it tests the flow. Make it clickable and readable before you make it pretty, because the look only matters after the flow works.',
      tip: 'Show the statement and pause 5 seconds. Then click to reveal the three points one at a time. Students copy each idea silently; no repeating aloud.',
    },
  ),

  // 44 · teaser (1)
  slide8(
    6,
    'preview_next',
    {
      kind: 'teaser',
      label: 'Conclusion & Next Class',
      icon: 'check',
      kicker: 'Previewing Session 9 · Next Class',
      title: 'Evaluation',
      subtitle: 'Tasks · Scores · Evidence',
      blurb:
        'Usability evaluation and lab testing: your prototype meets real tasks, with scores and evidence. The class opens with a short update of the Fresh Batch case.',
      thanks: 'Thank you for Session 8 · Questions & Discussion Open at Lectern',
    },
    {
      t: 1,
      points: [
        'Session 9: Evaluation (Usability Evaluation & Lab Testing; Tasks, Scores, Evidence).',
        'The Prototype Pack is the raw material: your prototype, task script and test notes. Session 9 evaluates it properly: task completion, SUS and SEQ scores, and statistics.',
        'Reminder: Milestone 8, the Prototype Pack with the test by 2 real people, is due before Session 9.',
      ],
      script:
        'Today you built something people can try, from paper to polish. Next time we evaluate it properly: real tasks, scores and evidence, so that we can say how well it works and not only how it feels. Bring your Prototype Pack. See you then.',
      tip: 'Stay for questions at the lectern; teams with doubts about their prototype should come to you now.',
    },
  ),
];
