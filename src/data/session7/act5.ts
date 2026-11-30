import { slide7 } from '../session7Helpers';
import type { Slide7 } from '../session7Types';

/**
 * SESSION 7 · ACT 5 · GRIDS, LAYOUT AND SYSTEMS (39 min), slides 39-48 of the plan.
 * Minutes per slide: 1 + 3 + 7 + 3 + 3 + 7 + 3 + 6 + 2 + 4 = 39 (the last one briefs the Workshop).
 * Case numbers (1920 x 1080, 12 columns, gutter 24, margin 32) are "in our case".
 */
export const ACT_5_SLIDES: Slide7[] = [
  // 39 · divider (1 min)
  slide7(
    5,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 5,
      title: 'Grids, Layout and Systems',
      question: 'Where does each thing go, and how do we keep it consistent?',
      learn: [
        'IN: type, space and colour choices from Acts 2 to 4',
        'Grid, alignment, reading order, named choices (tokens)',
        'OUT: a key-screen layout and six tokens',
      ],
    },
    {
      t: 1,
      points: [
        'Acts 2, 3 and 4 gave every team a type scale, a spacing scale and a palette. Act 5 decides where things go on the screen and how to keep every choice consistent.',
        'Two ideas: a grid (an invisible structure) and tokens (names for the choices made once).',
        'Fresh Batch example first (lecturer-run), then each team writes its own key-screen layout and six tokens, in words, numbers and rectangles.',
      ],
      script:
        'So far we chose how big the letters are, how much space sits between things, and which colours carry which meaning. Now a question: where does each thing go? And a second one: how do we make sure the same choice is used everywhere? The answers are a grid and a small set of named choices called tokens. We do the bakery board first, then you do it for your own key screen. Nothing to draw: rectangles and words only.',
      tip: 'Short slide. Read the three bullets. Nobody answers anything here.',
    },
  ),

  // 40 · spotlight: the grid (3 min)
  slide7(
    5,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'A Grid Is an Invisible Structure',
        subtitle: 'Columns, gutters, margins and shared edges',
        badge: { icon: 'grid', label: 'Key idea', value: 'Grid' },
      },
      statement:
        'A grid is a set of equal columns that every block lines up with. People never see it, but they feel the order it gives.',
      points: [
        { icon: 'grid', lead: 'Columns and gutters', text: 'A column holds content. A gutter is the empty gap between two columns.' },
        { icon: 'layers', lead: 'Margins', text: 'The empty border around the screen, so nothing touches the edge.' },
        { icon: 'target', lead: 'Alignment', text: 'Blocks of different sizes still share edges on the column lines.' },
      ],
      takeaway: 'In our case: the station screen, 1920 x 1080 px, 12 columns, gutter 24, margin 32.',
    },
    {
      t: 3,
      points: [
        'Plain words first. A column is a vertical strip where content may sit. A gutter is the gap between two columns. A margin is the empty border around the whole screen. Together they form the grid, usually drawn as faint lines while designing and never shown to users.',
        'Why 12 columns: 12 divides evenly by 2, 3, 4 and 6, so the same grid gives a full-width header (12), two halves (6+6), three equal cards (4+4+4) or four (3+3+3+3). This is a commonly used convention, not a law.',
        'Alignment is the real gain: left edges fall on column lines, so unequal things still look related (Gestalt, Session 2). When edges wander by a few pixels the eye notices, even if nobody can say why.',
        'Fresh Batch, in our case: station screen 1920 x 1080 px, 12 columns, gutter 24 px, margin 32 px. Header 12 columns, three oven cards 4 columns each, change banner 12, footer cue 12. The gutter of 24 is the same number as the space between cards in Act 3.',
        'Density: a screen read at 3 m has few, large things (low density); an office screen can hold more. The grid does not decide density; the team does.',
      ],
      script:
        'A grid is an invisible structure. Imagine the screen cut into twelve equal strips, called columns, with a small empty gap between strips, called a gutter, and an empty border around everything, called the margin. Every block starts and ends on a strip line. Nobody sees the strips, but everybody feels the order. In the bakery, the screen is 1920 by 1080, twelve columns, gutter 24, margin 32. The header takes all twelve columns. Each oven card takes four. Twelve is a good number because it splits into two, three, four or six equal parts. Next, we see what this looks like.',
      tip: 'Read the statement. Click the three points one at a time; before each, give 5 seconds of silent thinking (“where do I see this on a screen I use?”). Nobody answers aloud. Say clearly: our example is the bakery board, then you do your own key screen.',
    },
  ),

  // 41 · custom GridDemo (7 min)
  slide7(
    5,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Placed by Eye or on the Grid',
        subtitle: 'The station screen, then a phone, then Arabic',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer-run' },
      },
      component: 'GridDemo',
    },
    {
      t: 7,
      points: [
        'The scene: the NOW screen of the Fresh Batch Board (illustration, not the design students must produce): header, three oven cards, change banner, footer cue, over a 12-column grid with columns, gutter and margin labelled.',
        'Placed by eye: blocks are slightly misaligned and uneven in width. Nothing is wrong enough to spot at once, yet the screen looks careless. Snap to the grid: widths 12, 4+4+4, 12, and every left edge falls on a column line.',
        'Phone width (Nadia, office, 390 px): same blocks on 4 columns, gutter 16, margin 16, stacked in the same order. The grid changes; the idea does not.',
        'Arabic (right to left): the whole layout mirrors: header at the right, the first oven card at the right. Numbers stay left to right. A direction arrow mirrors; a check mark does not. The bakery mixes Arabic and French: labels are short, numbers and icons lead.',
        'Aha: a grid makes alignment and reuse easy, and in right-to-left languages the whole layout mirrors.',
        'Teams will write the regions, columns and reading order of their own key screen in the activity.',
      ],
      script:
        'Here is the bakery board with its grid drawn on top. First, blocks placed by eye. Think for a moment: is something wrong here? Now snap to the grid. The header takes twelve columns, the three oven cards four each, the banner twelve. Every left edge now falls on a line. Same content, but it feels calm and ready. Now a phone, four columns: the same blocks stacked. Last, Arabic. Reading runs right to left, so the layout mirrors: the header at the right, the first oven card at the right. The numbers stay left to right. An arrow mirrors, a check mark does not.',
      tip: 'Show Placed by eye and give 5 seconds of silent thinking (“what feels off, and why?”). Click Snap to the grid, then Phone (4 columns), then Arabic (right to left), with 5 seconds of silent thinking before each. Say that this is an illustration. Nobody speaks to the room.',
    },
  ),

  // 42 · flipcards: four layout decisions (3 min)
  slide7(
    5,
    'comparison_think',
    {
      kind: 'flipcards',
      heading: {
        title: 'Four Layout Decisions',
        subtitle: 'Columns, alignment, density, reading order',
        badge: { icon: 'layers', label: 'Click a card', value: '4 decisions' },
      },
      cards: [
        {
          icon: 'grid',
          term: 'Columns',
          front: 'How many columns, and how wide is each block?',
          back: 'Choose a column count (12 for a station screen, 4 for a phone). Each block gets a whole number of columns, for example 12 or 4 + 4 + 4.',
          example: 'Header 12, three oven cards of 4.',
        },
        {
          icon: 'target',
          term: 'Alignment',
          front: 'Where do the edges of blocks fall?',
          back: 'Left edges (right edges in Arabic) share the same column lines. Blocks of different sizes still line up, so the eye finds order.',
          example: 'The banner and the header start at the same line.',
        },
        {
          icon: 'gauge',
          term: 'Density',
          front: 'How much goes on one screen?',
          back: 'Few large things when read from far away; more small things when read at a desk. The distance and the 3-second rule decide.',
          example: 'Station at 3 m: three oven cards. Office: a table.',
        },
        {
          icon: 'route',
          term: 'Reading order',
          front: 'In what order does the eye travel?',
          back: 'Left to right and top to bottom in French; right to left and top to bottom in Arabic, so the layout mirrors. Numbers stay left to right.',
          example: 'Arabic: the first oven card sits at the right.',
        },
      ],
      takeaway: 'Four decisions per screen, written down once: columns, alignment, density, reading order.',
    },
    {
      t: 3,
      points: [
        'Four decisions turn a grid into a layout: how many columns and how wide each block is; where edges align; how dense the screen is; in what order the eye travels.',
        'Density is tied to distance. In our case the station screen is read from 3 m in 3 s (R1), so it is low density: three oven cards, one banner, one cue. R6: numbers and icons, not long sentences.',
        'Reading order: the eye starts at the reading start (top left in French, top right in Arabic) and travels in the reading direction. Hierarchy from Act 3 still applies: the first-ranked element sits where the eye starts, or is made large enough to win anyway.',
        'Right-to-left mirroring: layout, order of cards and direction arrows mirror; numbers, a check mark, a clock and most logos do not. Test it with a native reader, not by flipping the screen blindly.',
        'Teams will write these four decisions for their own key screen in the next-but-one activity.',
      ],
      script:
        'Four cards, four decisions. Columns: how many, and how many does each block take? Alignment: do the edges fall on the same lines? Density: how much goes on this screen? In the bakery, three cards read from three metres, not twenty. Reading order: where does the eye start, and where does it go? In French it starts top left. In Arabic it starts top right, so the layout mirrors. Numbers stay as they are. Write these four decisions down once per screen and the design stops being a guess.',
      tip: 'Click one card at a time, read the back, then give 5 seconds of silent thinking before the next. Nobody answers aloud. At the end, ask silently: which of these four is the weakest on your own key screen?',
    },
  ),

  // 43 · versus: by eye vs on a grid (3 min)
  slide7(
    5,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'By Eye or on a Grid?',
        subtitle: 'The same board, placed two ways',
        badge: { icon: 'scale', label: 'Compare', value: 'Eye vs grid' },
      },
      leftLabel: 'PLACED BY EYE',
      rightLabel: 'ON A GRID',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'eye', left: 'Edges off by a few pixels: looks careless', right: 'Edges share column lines: looks calm and sure' },
        { icon: 'clock', left: 'Every new screen is placed again from zero', right: 'A new screen reuses the same 12 columns' },
        { icon: 'users', left: 'Two people on the team place things differently', right: 'Anyone places a block the same way: 4, 4, 4' },
        { icon: 'compass', left: 'Phone and Arabic need a second design from scratch', right: 'Phone: 4 columns. Arabic: the same grid, mirrored' },
      ],
      takeaway: 'A grid costs ten minutes once and saves arguments on every screen.',
    },
    {
      t: 3,
      points: [
        'The aim is not rigid screens: it is fewer decisions. With a grid, each block needs only “how many columns?” and “which column does it start on?”.',
        'Reuse: the NOW, ORDERS and PACKING screens of the Fresh Batch Board share the same 12 columns, so a user who learns one screen finds things on the others (consistency, Session 5 and 6).',
        'Teams: when two people design different screens, the grid keeps the result looking like one product.',
        'Breaking the grid on purpose is allowed when it carries meaning. In our case the change banner takes 12 columns so it cannot be missed (R2, R9). A rule broken with a reason is design; broken by accident is noise.',
        'Honest limit: a grid does not guarantee a good layout. Hierarchy, contrast and density from Acts 3 and 4 still have to be right.',
      ],
      script:
        'On the left, placed by eye. On the right, placed on a grid. Look at the rows. By eye, edges are off by a few pixels and the screen feels careless. On a grid they share lines and it feels calm. By eye, every new screen starts from zero. On a grid, the next screen reuses the same twelve columns. By eye, two teammates place things differently. On a grid, four, four, four, for everybody. And the phone or Arabic version: with a grid it is the same structure, adapted. A grid does not make a layout good by itself, but it removes a lot of small arguments.',
      tip: 'Show the left side of a row, give 5 seconds of silent thinking (“what would go wrong here?”), then click the switch to reveal the right side. Repeat per row. No question to the room.',
    },
  ),

  // 44 · custom TokensDemo (7 min)
  slide7(
    5,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Change One Token',
        subtitle: 'Named choices vs the same value typed everywhere',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer-run' },
      },
      component: 'TokensDemo',
    },
    {
      t: 7,
      points: [
        'The scene: three small screens of the Fresh Batch Board (NOW, ORDERS, PACKING). A token is a named choice made once, such as color-late, size-body or space-between. Every screen uses the name, not the raw value.',
        'Tokens on the left: color-main, color-late, color-change, size-body, space-between and others (session7-case.md). Each one holds one value in our case: size-body 40, space-between 24.',
        'View “Tokens”: click “color-late: amber to orange”, then “size-body 40 to 48”, then “space-between 24 to 32”. All three screens follow at once.',
        'View “Typed everywhere”: the same clicks, but the values are written separately in every place. Only some places change; the forgotten ones are outlined in red and a counter reads “7 of 9 changed, 2 forgotten” (illustrative).',
        'Why it matters: consistency. A forgotten place means one screen shows late in amber and another in orange, and the baker no longer trusts the meaning of the colour. Aha: name each design choice once, use it everywhere.',
        'Teams will name six tokens for their own project in the last activity of this act.',
      ],
      script:
        'Here are three screens of the bakery board. On the left, a list of named choices: color-late, size-body, space-between. We call each named choice a token. Think for a moment: if we decide that late should be orange instead of amber, how many places must we change? First view: the screens use the token. One click on color-late and all three follow. Second view: the same colour typed by hand in every place. Same click, and now seven places change and two are forgotten, outlined in red. On those two screens late is still amber, so the same word means two colours. The numbers are illustrative, but the lesson is real: name each choice once and use it everywhere.',
      tip: 'Start in the Typed everywhere view only if you want the problem first; otherwise start in Tokens. Before each change button give 5 seconds of silent thinking (“how many places will change?”); teams of two write the number on paper. Click it and read the counter aloud. Say that the numbers are illustrative. Nobody speaks to the room.',
    },
  ),

  // 45 · tiles: a mini design system (3 min)
  slide7(
    5,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'What a Mini Design System Holds',
        subtitle: 'Four parts, small enough for one page',
        badge: { icon: 'layers', label: 'Click a tile', value: '4 parts' },
      },
      tiles: [
        {
          icon: 'shapes',
          name: 'Tokens',
          tells: 'Named choices: colour, size, space.',
          when: 'color-main, size-body, space-between.',
          tag: 'Part 1',
        },
        {
          icon: 'grid',
          name: 'Components',
          tells: 'Reusable pieces built from tokens.',
          when: 'Oven card, status chip, banner, button.',
          tag: 'Part 2',
        },
        {
          icon: 'list',
          name: 'Rules',
          tells: 'When to use which token or component.',
          when: 'color-change only for action needed now.',
          tag: 'Part 3',
        },
        {
          icon: 'eye',
          name: 'Examples',
          tells: 'One real screen that follows all of it.',
          when: 'The NOW screen: the page people can copy.',
          tag: 'Part 4',
        },
      ],
      takeaway: 'A design system is a shared set of choices, not a big tool. Four parts on one page are enough.',
    },
    {
      t: 3,
      points: [
        'A design system sounds large, but a mini one is four parts on one page: tokens (named choices), components (reusable pieces made of tokens), rules (when to use what) and examples (a real screen that follows them).',
        'Fresh Batch, in our case: tokens color-text, color-background, color-main, color-ready, color-late, color-change, size-label, size-body, size-title, space-inside 8, space-between 24, radius. Components: button, oven card, status chip, banner. Rule: color-change is only for changes that need action now. Example: the NOW screen.',
        'Components are built from tokens: the status chip uses color-ready, color-late or color-change plus an icon and a word (Act 4: colour is never alone). Change the token and every chip follows.',
        'Rules prevent drift: without a rule someone will use color-change for a decoration and the baker will stop trusting it.',
        'For the Interface Pack (Act 6), the type scale, spacing scale and palette are the token values; the key-screen layout is the example. Students already have most of the mini system.',
      ],
      script:
        'A design system sounds like something for big companies, but a mini one fits on a page. Four parts. Tokens: the named choices, such as color-main and space-between. Components: reusable pieces built from the tokens, such as the oven card or the status chip. Rules: when to use which. For example, color-change is only for a change that needs action now. And examples: one real screen that follows it all. In the bakery, you have already made most of this: the type scale, the spacing scale and the palette are your tokens. Next you place them on a grid and name them.',
      tip: 'Click the four tiles in order, giving 5 seconds of silent thinking before each (“what is one example in my project?”). Nobody answers aloud. Tell teams that they already own most of these parts.',
    },
  ),

  // 46 · activity: key-screen layout on a grid (6 min)
  slide7(
    5,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Lay Out Your Key Screen',
        subtitle: 'Columns, regions and reading order, in words',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 6 min' },
      },
      label: 'Practice · Grid layout',
      chip: 'TEAMS OF TWO · 6 MINUTES',
      title: 'Write the layout of your key screen on a grid',
      steps: [
        { text: 'Choose the **grid**: number of **columns** (12 for a large screen, 4 for a phone), **gutter** and **margin**. Say which **language direction** you start with.' },
        { text: 'List the **regions** of your key screen as **rectangles with words**. For each: the **columns it takes** (like 12 or 4 + 4 + 4) and **where it starts**. Sketch the **boxes** only.' },
        { text: 'Write the **reading order** (1, 2, 3) and your **density** choice. Check that the **first thing** is the one you ranked first in Act 3, and say what **mirrors** in the other language.' },
      ],
      timerSeconds: 360,
      timerLabel: 'Practice Clock',
      goal: 'Decide where every region of your key screen sits on a grid, and in what order it is read.',
      output: 'A layout on paper: grid choice, 3 to 6 regions with their columns, reading order, one note on density and mirroring.',
    },
    {
      t: 6,
      points: [
        'Fresh Batch model, to read aloud once: station screen 1920 x 1080, 12 columns, gutter 24, margin 32. Regions: header (12), oven 1, oven 2, oven 3 (4 each), change banner (12), footer cue (12). Reading order: banner when a change arrives, then next batch of each oven from the reading start, then timers. Low density: three cards, numbers and icons first (R6). Arabic: the first oven card at the right; numbers keep their direction.',
        'Each team uses its own key screen, its Structure Pack (where things live) and the ranking from Act 3; the broken interface is the starting point.',
        'Students do not draw screens: only rectangles and words, with column counts. A rough box layout on paper is enough.',
        'Common mistakes: widths that do not add up to the column count (4 + 4 + 3), a region with no ranking, too many regions for the reading distance, forgetting how the layout changes in the second language or on a phone.',
        'This layout goes into the Interface Pack (Act 6, step 3). Nobody presents; the check with the partner is next, in Act 6.',
      ],
      script:
        'Six minutes, with your partner. First, choose your grid: how many columns, how big the gutter and margin, and which language direction you start with. Second, list the regions of your key screen, as rectangles with words. For each, write how many columns it takes and where it starts. Make sure the widths add up: four plus four plus four makes twelve. Third, write the reading order, one, two, three, and your choice of density. Check that the first thing is the one you ranked first. In the bakery: header twelve, three oven cards of four each, banner twelve. Rectangles and words only. No drawing skills needed.',
      tip: 'Read the Fresh Batch model once, then start the timer. Walk the room quietly; read over shoulders only if invited. Privately hint at teams whose widths do not add up or who have no reading order. Say the time at 3 minutes and at 1 minute left. Nobody presents.',
    },
  ),

  // 47 · activity: name six tokens (2 min)
  slide7(
    5,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Name Six Tokens',
        subtitle: 'Choose once, write the name and the value',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 2 min' },
      },
      label: 'Practice · Tokens',
      chip: 'TEAMS OF TWO · 2 MINUTES',
      title: 'Name six tokens once for your project',
      steps: [
        { text: 'Write **six token names** with **values** from Acts 2 to 4: for example **color-main**, **color-text**, **size-body**, **space-inside**, **space-between**, **color-change**.' },
        { text: 'Next to each, write **one rule**: **when** it is used, and **where not**. Check that **no raw value** appears twice under two names.' },
      ],
      timerSeconds: 120,
      timerLabel: 'Practice Clock',
      goal: 'Give each key design choice of your project one name and one value, so every screen can reuse it.',
      output: 'A list of six tokens on paper: name, value, and a one-line rule for each.',
    },
    {
      t: 2,
      points: [
        'Fresh Batch model, to read aloud once, in our case: color-main #E5391C, color-text very dark grey, size-body 40, space-inside 8, space-between 24, color-change red (only for a change that needs action now).',
        'Short and fast: the values already exist from Acts 2, 3 and 4. The work is naming them and writing the rule. A team that has all six in two minutes may add a seventh.',
        'Good names say the role, not the value: color-late, not color-amber. Then changing amber to orange does not make the name a lie.',
        'Common mistakes: names that describe the value (blue-1), the same value under two names, tokens without a rule, inventing values that were never checked for contrast.',
        'This list goes into the Interface Pack (Act 6, steps 1 and 2).',
      ],
      script:
        'Two minutes, with your partner. Write six tokens for your project: a name and a value for each. For example color-main, color-text, size-body, space-inside, space-between and color-change. The values already exist from your type scale, spacing scale and palette. Next to each, write one short rule: when it is used and where it is not. Name the role, not the colour: color-late, not color-amber. In the bakery: size-body is forty, space-between is twenty-four, and color-change is only for a change that needs action now.',
      tip: 'Read the Fresh Batch model once, then start the timer. Walk the room quietly. Privately hint at teams that named a value instead of a role. Say the time at 1 minute left. Nobody presents; close the act with a silent look at the six names.',
    },
  ),
  // 48 · checklist: the workshop briefing (4 min), last slide before the studio
  slide7(
    5,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'The Workshop: Waiting Room',
        subtitle: 'One big practical, in your team of two',
        badge: { icon: 'clock', label: 'Practical', value: 'Team of two' },
      },
      items: [
        { icon: 'target', title: 'The brief', text: 'A wall screen for an emergency-room waiting area, read from 5 m in 3 seconds.' },
        { icon: 'layers', title: 'Build the screen', text: 'Place the parts on the grid: now called, queue, levels, wait, notice, footer.' },
        { icon: 'eye', title: 'Choose your look', text: 'Your own colours, sizes and spacing. There is no single right answer.' },
        { icon: 'check', title: 'Test it', text: 'Distance, glare, grey, colour-blind, squint, right-to-left, and an alert arriving.' },
        { icon: 'flag', title: 'Show it at the end', text: 'Nothing to hand in: you show me your screen. Export a PNG if you want to keep it.' },
      ],
      footer: 'Open the WORKSHOP button at the top of the course. Colours start empty: you choose them.',
    },
    {
      t: 4,
      points: [
        'The Workshop is the big practical of Session 7: every concept from Acts 2 to 5 (type, space, colour, grids) applied in one playground, in the course app, by each team of two.',
        'The brief: a wall screen in an emergency-room waiting area. People are anxious, of all ages, and read it from about 5 m in about 3 seconds, with glare. It shows who is called now, the estimated wait, the queue with triage levels, a notice, and a reassuring footer. When an alert arrives it must be seen first. Tickets only: no patient names.',
        'What they build: place the parts on a 12-column grid, set sizes, weights and spacing, and build their own palette from scratch with the colour picker (the palette starts empty). Triage levels are never colour alone: always a word too.',
        'What they use to test: distance (1, 3, 5 m), flash for 3 seconds, haze and glare, grey and colour-blind views, squint, right-to-left mirroring, the phone version, and the "Alert arrives" state. The Checks tab gives facts (contrast ratios, smallest text, what is seen first), never a score.',
        'No right answer and nothing to hand in: the lecturer walks round, and at the end of the session teams show their screen at their table. A PNG export is available. Work is saved in the browser.',
      ],
      script:
        'Before the studio, here is your workshop. One big practical, with your partner. The scenario: a wall screen in an emergency-room waiting area. People are anxious, of every age, and read it from five metres in three seconds, with glare. You place the parts on a grid: who is called now, the wait, the queue with its levels, a notice, a footer. You choose your own colours, your sizes, your spacing. Your palette starts empty. Then you test it: distance, glare, grey, colour-blind, squint, right to left, and an alert arriving, which must be seen first. There is no single right answer, and nothing to hand in: at the end you show me your screen. You find it under the Workshop button at the top.',
      tip: 'Click the five items one at a time, from the brief to showing it at the end. Pause 5 seconds for silent reading, then say the Workshop button is at the top of the course. Take written questions at the lectern afterwards, not in front of the room.',
    },
  ),
];
