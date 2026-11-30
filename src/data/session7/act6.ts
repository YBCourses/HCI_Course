import { slide7 } from '../session7Helpers';
import type { Slide7 } from '../session7Types';

/**
 * Session 7, act 6: studio and handoff (see course/teacher/session7-plan.md).
 * Minutes: 1 + 5 + 3 + 11 + 11 + 11 + 8 + 3 + 1 + 1 = 55.
 */
export const ACT_6_SLIDES: Slide7[] = [
  // 48 · divider (1)
  slide7(
    6,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 6,
      title: 'Studio and Handoff',
      question: 'Can you give your own project a look that people can read, and test it?',
      learn: [
        'IN: your Structure Pack and Interaction Pack, plus Acts 2 to 5: type, space, colour, grids',
        'Build your Interface Pack: type scale, spacing scale, palette with contrast ratios, one key-screen layout',
        'OUT: the Interface Pack (Milestone 7) that feeds Session 8, where it becomes a prototype',
      ],
    },
    {
      t: 1,
      points: [
        'Last part of Session 7: a long studio where each team builds its own Interface Pack, in words, numbers, tables and rectangles on a grid.',
        'IN: the Structure Pack (S5) and the Interaction Pack (S6), plus the four toolboxes of today. OUT: the Interface Pack, the input of Session 8.',
      ],
      script:
        'Last part of today. You have seen how letters, space, colour and grids make an interface readable. Now you do it for your own project, with your partner, at your table. Nobody presents. You do not draw anything pretty: you write numbers, fill in tables and place rectangles with words on a grid. At the end you hold an Interface Pack, and Session 8 will turn it into a prototype.',
      tip: 'Say that the studio is in teams of two at their own tables, that nobody presents and that nobody needs to draw. Pause 3 seconds, then click to the next slide.',
    },
  ),

  // 49 · custom ProcessMapInterface (5)
  slide7(
    6,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'You Are Here: End of Session 7',
        subtitle: 'What Session 8 takes from your Interface Pack',
        badge: { icon: 'route', label: 'Process map', value: 'Lecturer-run' },
      },
      component: 'ProcessMapInterface',
    },
    {
      t: 5,
      points: [
        'The map shows the whole chain: Requirements (S4) said what is needed, Structure (S5) said where things live, Interaction (S6) said what happens when people act, Interface (S7) says what it all looks like.',
        'Fresh Batch example, the Interface Pack in our case: a type scale (base 32 px, ratio 1.25: label 32, body 40, title 50, display 63, number 78); a spacing scale (4, 8, 16, 24, 32, 48); a palette with roles and contrast ratios (READY green, BAKING blue, LATE amber, CHANGE red, always with icon and word); and the NOW screen on a 12-column grid with the ranking of its elements (next batch first, NEW banner first when a change arrives).',
        'Session 8 takes the Structure Pack, the Interaction Pack and the Interface Pack and turns them into a prototype: paper first, then clickable. Without a look that has been checked, the prototype would test the wrong things.',
      ],
      script:
        'Let us look at the map one more time. We started with people, then needs, then requirements. Then you gave each requirement a place, then a behaviour. Today the behaviour got a look. For the bakery, that is a type scale starting at thirty-two pixels, a spacing scale built on multiples of eight, a palette where colour always comes with an icon and a word, and the main screen placed on twelve columns. This Interface Pack comes out of this stage and goes into the next one. In session eight we turn all three packs into a prototype you can click and test. So your pack matters. Now you build it.',
      tip: 'Click through the stages: first the ones already done, then the "you are here" marker on Interface, then the arrow toward Prototype (S8). Pause 5 seconds for silent thinking, then say the studio starts now. No questions to the room.',
    },
  ),

  // 50 · activity: studio rules (3)
  slide7(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio: Your Interface Pack',
        subtitle: 'Four steps, all inside your team of two',
        badge: { icon: 'clock', label: 'Studio', value: '4 steps · 41 min' },
      },
      label: 'Studio · Rules',
      chip: 'TEAMS OF TWO · FOUR STEPS',
      title: 'Your pack in four steps',
      steps: [
        { text: '**Step 1 (11 min):** write your **type scale** and your **spacing scale**: numbers in a table.' },
        { text: '**Step 2 (11 min):** write your **palette**: roles, colour values and the **contrast ratio** of every text pair.' },
        { text: '**Step 3 (11 min):** lay out your **key screen** on a **grid** (rectangles and words) and **rank** its elements.' },
        { text: '**Step 4 (8 min):** **check it** with your partner: **3 metres**, **squint**, **grey**, **one change** at a time.' },
      ],
      timerSeconds: 180,
      timerLabel: 'Read the rules',
      goal: 'Give your product a look that can be read in its real conditions, written so that someone else can build it.',
      output: 'Your Interface Pack: type scale, spacing scale, palette with contrast ratios, key-screen layout on a grid, test notes.',
    },
    {
      t: 3,
      points: [
        'The pack has five parts: type scale, spacing scale, palette with contrast ratios, key-screen layout on a grid with the ranking of elements, test notes. Steps of 11, 11, 11 and 8 minutes.',
        'Everything is numbers, tables and words, plus ONE layout made of rectangles with words inside, on a grid (paper, or a shared file). No icons, no illustrations, no polish, no drawing skill needed.',
        'Work on your own project: the Structure Pack and the Interaction Pack are the inputs, and the broken interface stays untouched. Use the Fresh Batch slides only as a model.',
      ],
      script:
        'Now you build your Interface Pack for your own project. Four steps. One: your type scale and your spacing scale. Two: your palette, with the contrast ratio of every text pair. Three: your key screen on a grid, rectangles and words only, and the ranking of what is seen first. Four: you check it with your partner. No drawing skills needed. Your Structure Pack and Interaction Pack are your sources. Read these rules silently now.',
      tip: 'Stay silent for 3 minutes while teams read. Then start the clock for step 1. Nobody presents; walk around and answer quietly at tables. Keep the Fresh Batch slides ready if a team needs a model.',
    },
  ),

  // 51 · step 1 (11)
  slide7(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 1: Type and Space',
        subtitle: 'Two scales: letters and gaps, in numbers',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 1 · 11 min' },
      },
      label: 'Studio · Step 1 of 4',
      chip: 'TEAMS OF TWO · 11 MINUTES',
      title: 'Write your type scale and your spacing scale',
      steps: [
        { text: 'Choose a **base size** and a **ratio**. Write the **five roles** (label, body, title, display, number) with **size**, **weight** and **reading distance**.' },
        { text: 'Write your **spacing scale** (for example 4, 8, 16, 24, 32, 48) and the rule **inside less than between**: which gap for which case.' },
        { text: 'Check it against your **real conditions**: distance, light, hands, languages. Make sure the **most important line** is big enough.' },
      ],
      timerSeconds: 660,
      timerLabel: 'Step 1 Clock',
      goal: 'Fix a small set of sizes and gaps, so that every choice later is a pick from a list, not a guess.',
      output: 'A type scale table (five roles) and a spacing scale with its usage rules.',
    },
    {
      t: 11,
      points: [
        'Fresh Batch model: base 32 px, ratio 1.25. Label 32, Body 40, Title 50, Display 63, Number 78 (the oven timers and quantities, read from 3 m). Spacing 4, 8, 16, 24, 32, 48: 8 inside an oven card, 24 between oven cards.',
        'Teams start from the constraints they wrote in Act 1 (reading distance, hands, light, languages) and from the scale they drafted in Act 2 and Act 3. This step finishes and tidies them; it is not new research. Line height 1.4 to 1.6 for paragraphs; two families at most.',
        'A role with no distance written next to it is a hole to fix: size depends on where the reader stands. Arabic and French both need to look right at the chosen sizes.',
      ],
      script:
        'Step one. Choose a base size and a ratio, and write the five roles: label, body, title, display and number. For each, write the size, the weight, and from how far it is read. For the bakery, base thirty-two pixels, ratio one point two five, so the numbers on the board are seventy-eight. Then write your spacing scale, and the rule that the gap inside a group is smaller than the gap between groups. Check the most important line against your real conditions. You have eleven minutes.',
      tip: 'Start the clock. Walk the room quietly. Look for sizes that do not follow the ratio, roles with no distance, and spacing values typed at random (13, 17, 22). Announce 3 minutes left, then 1 minute.',
    },
  ),

  // 52 · step 2 (11)
  slide7(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 2: Palette',
        subtitle: 'Colour roles, values and contrast ratios',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 2 · 11 min' },
      },
      label: 'Studio · Step 2 of 4',
      chip: 'TEAMS OF TWO · 11 MINUTES',
      title: 'Write your palette with its contrast checks',
      steps: [
        { text: 'List your **roles**: neutral, **one main colour**, success, warning, error. Write a **colour value** for each (for example #1F2937).' },
        { text: 'List every **text on background pair** you will use. Compute or look up its **contrast ratio** and write **pass** or **fail** (4.5:1, 3:1 for large text, 7:1 for key lines).' },
        { text: 'For every status, write the **icon** and the **word** that go with the colour: **colour is never alone**. Fix every fail.' },
      ],
      timerSeconds: 660,
      timerLabel: 'Step 2 Clock',
      goal: 'Use colour as information, and prove with numbers that every text can be read.',
      output: 'A palette table: role, value, use, text pair, contrast ratio, verdict, plus the icon and word of each status.',
    },
    {
      t: 11,
      points: [
        'Fresh Batch model: READY green, BAKING blue, LATE amber, CHANGE red, always with an icon and a word. Dark text on amber passes well; white on the main orange or red can fail for small text; the classic grey #767676 on white is just at 4.5:1; light grey on white fails.',
        'Contrast ratio = (L1 + 0.05) / (L2 + 0.05), from 1:1 to 21:1. Teams use the contrast demo logic or a free checker to get the number; never guess it. Remind: normal text 4.5:1, large text and controls 3:1, strict level 7:1; aim for 7:1 or more for the lines that matter in glare, flour haze or heat.',
        'Colour-vision deficiency affects about 1 in 12 men, so in a team of 8 one person may be affected: that is why every status has an icon and a word. Teams reuse the roles drafted in Act 4; this step finishes them.',
      ],
      script:
        'Step two, the palette. List your roles: neutral, one main colour, success, warning and error. Give each a colour value. Then list every pair of text and background you will actually use, and write its contrast ratio and a verdict: pass or fail. Fix the fails. Finally, for every status, write the icon and the word that go with the colour, because colour is never alone. In the bakery, ready, baking, late and change each have a colour, an icon and a word. Eleven minutes.',
      tip: 'Start the clock. Look for pairs with no ratio written, light grey text on white, white text on a bright main colour, and statuses shown by colour only. Remind teams that a pass needs a number. At 3 minutes left, ask them to check the key lines against 7:1.',
    },
  ),

  // 53 · step 3 (11)
  slide7(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 3: Key Screen',
        subtitle: 'Rectangles and words on a grid, then a ranking',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 3 · 11 min' },
      },
      label: 'Studio · Step 3 of 4',
      chip: 'TEAMS OF TWO · 11 MINUTES',
      title: 'Lay out your key screen on a grid',
      steps: [
        { text: 'Write your **grid**: **columns**, **gutter**, **margin**. Draw the **grid lines** and place each **region** as a **rectangle with a word** inside. No icons, no drawing.' },
        { text: 'Write the **reading order** (left to right, or right to left for Arabic) and the **alignment**: which edges share a column line.' },
        { text: '**Rank** every element: **1st, 2nd, 3rd**. For each rank, write how it is shown: **size**, **contrast**, **position**, **space**, **weight**.' },
      ],
      timerSeconds: 660,
      timerLabel: 'Step 3 Clock',
      goal: 'Place everything on a grid, in an order that sends the eye to the right thing first.',
      output: 'One key-screen layout on a grid (rectangles and words), with columns, reading order and a ranking table.',
    },
    {
      t: 11,
      points: [
        'Fresh Batch model: the NOW screen on a 12-column grid, 1920 x 1080, gutter 24, margin 32. Header across 12 columns, three oven cards of 4 columns each, the change banner across 12, a footer with the packing cue across 12. Low density: few, large things.',
        'Ranking in our case: normally 1st the next batch of each oven, 2nd the oven timer, 3rd the oven status and header; when a change arrives the NEW banner becomes 1st. Each rank says how it is shown: the next batch is the biggest and darkest, the banner is full width, in the change colour, with an icon and a word.',
        'Rectangles and words only: a rectangle labelled "Oven 2 card, 4 columns" is a complete answer. Arabic: the layout mirrors, so the first oven card sits at the right; numbers stay left to right. Teams reuse the key screen from Act 3 and Act 5.',
      ],
      script:
        'Step three. Write your grid: how many columns, the gutter and the margin. Then place each region as a rectangle with a word inside, on the grid. No icons, no drawing, only rectangles and words. Write the reading order, and say which edges share a column line. Then rank every element, first, second, third, and for each rank write how it is shown: size, contrast, position, space or weight. For the bakery, the next batch of each oven is first, and when a change arrives the new banner becomes first. Eleven minutes.',
      tip: 'Start the clock. Look for rectangles placed off the grid, no reading order, and a ranking where everything is first. Reassure teams who think they cannot draw: rectangles and words are enough. At 3 minutes left, ask them to check right to left if their users read Arabic.',
    },
  ),

  // 54 · step 4 (8)
  slide7(
    6,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Studio Step 4: Check It',
        subtitle: 'Three metres, squint, grey, one change at a time',
        badge: { icon: 'clock', label: 'Studio', value: 'Step 4 · 8 min' },
      },
      label: 'Studio · Step 4 of 4',
      chip: 'TEAMS OF TWO · 8 MINUTES',
      title: 'Check your pack with your partner',
      steps: [
        { text: '**Distance:** hold your layout and read the **three most important lines** from **3 metres** (or your real distance). **Squint:** is the **first** thing the right thing?' },
        { text: '**Grey and colour:** look at your palette **in grey**. Can you still tell every status? Check that **colour is never alone**.' },
        { text: '**Change one thing at a time**, and test again. **Swap roles**, write the **test notes**, and **save** all five parts in one file.' },
      ],
      timerSeconds: 480,
      timerLabel: 'Step 4 Clock',
      goal: 'Find what cannot be read or seen first, before a real person does.',
      output: 'Test notes: what failed (distance, squint, grey), the one change you made each time, and the result.',
    },
    {
      t: 8,
      points: [
        'Fresh Batch model: the "next batch" line of Oven 2 read from 3 m: size 78 px, very dark on white, passes; the same line in pale grey on white with flour haze fails even though it is large (in our case 4 of 12 read it). Squint: the NEW banner stays visible, the section header fades. Grey: READY and LATE are still told apart by icon and word.',
        'Change one thing at a time (a tree-test lesson from Session 5): if you change size, colour and position together, you will not know which one helped. Write each change and its result in the test notes.',
        'This stays inside the team: whispers, own table, nobody performs for the room. The pack is finished as homework (Milestone 7) with a check by 2 real people. Save the five parts in one shared file with both names.',
      ],
      script:
        'Last step. Check your work as the real conditions would. Hold your layout, step back, and read the three most important lines from three metres. Squint, until it blurs: is the first thing still the right thing? Look at your palette in grey: can you still tell every status? Change one thing at a time and test again, otherwise you will not know what helped. Then swap roles, write your test notes, and save your pack in one file. Eight minutes.',
      tip: 'Start the clock. Keep it moving: only 8 minutes. Remind teams to whisper and to stay at their own table. At 4 minutes, say it is time to swap. In the last minute, remind them to save the pack in one file with both names.',
    },
  ),

  // 55 · tiles: homework (3)
  slide7(
    6,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'Homework: Interface Pack',
        subtitle: 'Milestone 7: five parts, numbers, tables and rectangles',
        badge: { icon: 'flag', label: 'Due', value: 'Before Session 8' },
      },
      tiles: [
        { icon: 'layers', name: 'Type scale', tells: 'Base size, ratio, five roles with size, weight and distance.', when: 'Checked from 3 metres.', tag: 'Part 1' },
        { icon: 'route', name: 'Spacing scale', tells: 'Your steps (4, 8, 16, 24, 32, 48) and the rule inside less than between.', when: 'Values from one list.', tag: 'Part 2' },
        { icon: 'eye', name: 'Palette with ratios', tells: 'Roles, values, every text pair with its contrast ratio.', when: 'Icon and word with every status.', tag: 'Part 3' },
        { icon: 'check', name: 'Key-screen layout', tells: 'Columns, regions as rectangles with words, reading order, ranking.', when: 'On a grid. No drawing needed.', tag: 'Part 4' },
        { icon: 'alert', name: 'Test notes', tells: 'What failed at 3 m, in squint and in grey, and what you changed.', when: 'One change at a time.', tag: 'Part 5' },
        { icon: 'users', name: 'Check with 2 people', tells: 'Show the pack to 2 real people and note what they could not read.', when: 'Outside class: anonymous, ask consent first.', tag: 'Also' },
      ],
      takeaway: 'One pack per team of two, due before Session 8. Numbers, tables and rectangles: no polish.',
    },
    {
      t: 3,
      points: [
        'Deliverable: Milestone 7, the Interface Pack, one per team of two, due before Session 8. Five parts: type scale, spacing scale, palette with contrast ratios, key-screen layout on a grid with ranking, test notes.',
        'Also: check the pack with 2 real people outside class (not experts, not close friends): read the key lines from the real distance, say what they see first. Keep it anonymous and ask consent first; people may stop at any time.',
        'Rectangles and words only: no icons, illustrations or polished screens. Sizes are numbers, colours are values with ratios, the layout is a grid with labelled rectangles.',
        'The pack is the input of Session 8, where it joins the Structure and Interaction Packs and becomes a prototype.',
      ],
      script:
        'Your homework is Milestone 7: the Interface Pack, in five parts. Your type scale, your spacing scale, your palette with contrast ratios, your key-screen layout on a grid, and your test notes. Also, check it with two real people outside class: ask permission, keep it anonymous, and note what they could not read. Numbers, tables and rectangles, no polish. It is due before session eight.',
      tip: 'Click the six tiles one at a time, from Part 1 to the check with people, reading the short line of each. Pause 5 seconds after the last tile for silent note-taking. Confirm the template and the consent text are on the course portal. Take written questions at the lectern afterwards, not in front of the room.',
    },
  ),

  // 56 · spotlight: three ideas (1)
  slide7(
    6,
    'summary_takeaway',
    {
      kind: 'spotlight',
      heading: { title: 'Three Ideas to Remember', subtitle: 'From a behaviour to a look people can read' },
      statement: 'Make it readable, make it clear what comes first, never use colour alone.',
      points: [
        { icon: 'eye', lead: 'Readable first', text: 'Size, space and contrast are chosen for the real distance, light and hands.' },
        { icon: 'layers', lead: 'One thing first', text: 'A scale, a grid and a ranking send the eye to the right place.' },
        { icon: 'check', lead: 'Colour never alone', text: 'Pair it with an icon and a word, and check the ratio with a number.' },
      ],
      takeaway: 'Your Interface Pack is the hand-off to Session 8.',
    },
    {
      t: 1,
      points: [
        'Idea 1: type, spacing and contrast chosen for the real conditions (Acts 2, 3 and 4). Idea 2: scales, hierarchy and grids so the eye goes to the right place first (Acts 3 and 5). Idea 3: colour is never alone, and contrast is measured, not guessed (Act 4).',
        'Students can write each idea in their own notes.',
      ],
      script:
        'Three sentences to keep. Choose letters, space and contrast for where people really stand and what the light is like. Decide what comes first, and let a scale, a grid and a ranking carry it. And never use colour alone: add an icon and a word, and measure the contrast with a number.',
      tip: 'Show the statement and pause 5 seconds. Then click to reveal the three points one at a time. Students copy each idea silently; no repeating aloud.',
    },
  ),

  // 57 · teaser (1)
  slide7(
    6,
    'preview_next',
    {
      kind: 'teaser',
      label: 'Conclusion & Next Class',
      icon: 'layers',
      kicker: 'Previewing Session 8 · Next Class',
      title: 'Prototype',
      subtitle: 'Paper · Clicks · Fidelity',
      blurb:
        'Rapid prototyping and wireframing: your three packs become something people can try, first on paper, then with clicks. The class opens with a short update of the Fresh Batch case.',
      thanks: 'Thank you for Session 7 · Questions & Discussion Open at Lectern',
    },
    {
      t: 1,
      points: [
        'Session 8: Prototype (Rapid Prototyping & Wireframing; Paper, Clicks, Fidelity).',
        'The Structure Pack, the Interaction Pack and the Interface Pack are the raw material: where things live, how they behave, how they look. Session 8 makes something people can try.',
        'The class opens with a short update of the Fresh Batch case. Reminder: Milestone 7, the Interface Pack with the check by 2 real people, is due before Session 8.',
      ],
      script:
        'Today you gave your product a look: letters, space, colour and a grid, all checked with numbers. Next time we turn your three packs into a prototype: first on paper, then with clicks, and we choose how much detail is enough. We start with a short update of the bakery case. See you then.',
      tip: 'Stay for questions at the lectern; teams with doubts about their pack should come to you now.',
    },
  ),
];
