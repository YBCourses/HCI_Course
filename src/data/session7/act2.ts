import { slide7 } from '../session7Helpers';
import type { Slide7 } from '../session7Types';

/**
 * Session 7, act 2: TYPE (slides 11-19, 35 minutes).
 * Minutes: 1 + 3 + 7 + 3 + 3 + 7 + 3 + 6 + 2 = 35.
 * See course/teacher/session7-plan.md, session7-case.md and session4-case.md (Fresh Batch).
 */
export const ACT_2_SLIDES: Slide7[] = [
  /* 11 · divider (1 min) */
  slide7(
    2,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 2,
      title: 'Type',
      question: 'Can your user read it, from where they stand, in the time they have?',
      learn: [
        'IN: your Structure Pack, Interaction Pack and the reading distance of your user',
        'Size, weight, line length and a type scale: letters set on purpose, not by feel',
        'OUT: a type scale of five roles, each with its size, weight and reading distance',
      ],
    },
    {
      t: 1,
      points: [
        'Act 1 ended with the chain in your head and the list of constraints that touch the look: reading distance, hands, languages, light.',
        'Act 2 is about the first thing the eye meets on any screen: the letters. Can they be read from where the person stands?',
        'Thread: your structure, behaviour and constraints in, a type scale for your project out. Act 3 will arrange these letters in space.',
      ],
      script:
        'This is the first session about how things look. We start with the smallest piece: the letters. In Act 1 you listed what the look must survive: distance, hands, light, two languages. Now the question is simple: can your user read this, from where they stand, in the time they have? You go out of this act with a type scale: five kinds of text, each with a size, a weight and the distance it is read from.',
      tip: 'Short slide. Announce the act. Ask teams to keep the constraints they wrote at the end of Act 1 on the table (reading distance first). Nobody answers anything.',
    },
  ),

  /* 12 · spotlight: legibility vs readability (3 min) */
  slide7(
    2,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Type Is the Voice of the Interface',
        subtitle: 'Legibility and readability are two different tests',
        badge: { icon: 'eye', label: 'Key idea', value: 'Type' },
      },
      statement:
        'Legibility asks: can I tell one letter from another? Readability asks: can I read the whole text easily and quickly?',
      points: [
        { icon: 'eye', lead: 'Legible = tell letters', text: 'Size, weight and contrast decide if a 5 and an S differ.' },
        { icon: 'book', lead: 'Readable = read text', text: 'Line length, line height and spacing decide the ease.' },
        { icon: 'target', lead: 'Distance sets the size', text: 'The further the reader stands, the larger the letters.' },
      ],
      takeaway: 'On the board, Hassan has 3 seconds from 3 metres: legible first, readable next.',
    },
    {
      t: 3,
      points: [
        'Legibility: can the letters (and digits) be told apart? It depends on size, weight, contrast, and the shapes of the letters. Readability: how comfortable is reading a whole line or paragraph? It depends on line length, line height, spacing and alignment.',
        'Distance rule of thumb, from sign design: about 25 mm of letter height per 10 m of distance is a bare minimum, so 3 m needs at least about 8 mm. Quick reading in glare needs several times that. In our case the target is far larger than the minimum.',
        'Fresh Batch example first: the whiteboard line at the end of a night is legible to its writer but not readable from 3 m (R1: next batch readable from 3 m in 3 s). Then each team thinks of its own user: how far, how long?',
      ],
      script:
        'Two words people mix up. Legibility: can I tell the letters apart? Is that a five or an S? Readability: can I read the whole text comfortably and fast? Legibility depends on size, weight and contrast. Readability adds line length, line height and spacing. And the reader’s distance sets the size: the further away, the larger the letters. Hassan stands three metres from the board and has three seconds. So first the letters must be legible from there, then the text readable.',
      tip: 'Read the statement, then click the three points one at a time. Before each click give 5 seconds of silent thinking (“how far does my own user stand?”). Nobody answers aloud. Say the 25 mm per 10 m figure is a bare minimum, not a target.',
    },
  ),

  /* 13 · custom ReadingDistanceDemo (7 min) */
  slide7(
    2,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: One Line, Read From 3 Metres',
        subtitle: 'Four versions of the Oven 2 line: who can read it?',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'ReadingDistanceDemo',
    },
    {
      t: 7,
      points: [
        'One line of the NOW screen, “Oven 2: Croissant 120, 14 min”, in four versions: A small light grey, B medium dark, C large bold very dark, D large bold but pale grey with flour haze.',
        'Three distance buttons (1 m, 3 m, 5 m) shrink the mock-up so the text visibly gets harder to read; “3 seconds” flashes the screen, then covers it. First the silent think: “which versions can a baker read from 3 m in 3 seconds?”. Then “Reveal”: a verdict and a bar per version.',
        'Illustrative results, 12 bakers, in our case: A 1 of 12, B 7, C 12, D 4. The aha: size, weight and contrast work together; D is large but pale, and only 4 read it. Size alone is not enough.',
      ],
      script:
        'One line from the board: Oven 2, croissant, one hundred and twenty, fourteen minutes. Four versions. A is small and light grey. B is medium and dark. C is large, bold and very dark. D is large and bold too, but pale grey, in flour haze. Think silently: which of these can a baker read from three metres in three seconds? Now I walk back from one metre to three. Reveal. In our case one baker of twelve reads A, seven read B, all twelve read C, and only four read D. D is big, but it is pale. Size is not enough.',
      tip: 'Show the four versions at 1 m first, then click 3 m and give 10 seconds of silent thinking on paper (“which letters, A to D?”). Click “3 seconds” once, then “Reveal”. Linger on D: big but pale. Numbers are illustrative: say “in our case”. No question to the room.',
    },
  ),

  /* 14 · flipcards: four type decisions (3 min) */
  slide7(
    2,
    'concept_model',
    {
      kind: 'flipcards',
      heading: {
        title: 'Four Type Decisions',
        subtitle: 'Size, weight, line length and height, family',
        badge: { icon: 'book', label: 'Type', value: '4 decisions' },
      },
      cards: [
        {
          icon: 'scale',
          term: 'Size',
          front: 'How tall must the letters be for this reader?',
          back: 'Size is how tall the letters are. Set it from the reading distance: 3 m needs far more than an office desk does.',
          example: 'Fresh Batch: the oven timer is the largest text.',
        },
        {
          icon: 'layers',
          term: 'Weight',
          front: 'How thick are the strokes?',
          back: 'Weight is the thickness of the strokes. Regular and bold are enough: bold for what matters, regular for the rest.',
          example: 'Fresh Batch: product and quantity bold, header regular.',
        },
        {
          icon: 'list',
          term: 'Line length and height',
          front: 'How long is a line, and how far apart are lines?',
          back: 'Paragraphs read best at 45 to 75 characters per line, with line height (leading) of 1.4 to 1.6 times the size.',
          example: 'Fresh Batch: labels of 2 to 3 words, no paragraphs.',
        },
        {
          icon: 'shapes',
          term: 'Family',
          front: 'Which letter shapes, and how many?',
          back: 'A family is one design of letters. Use at most two. Digits of equal width (tabular figures) keep timers from jumping.',
          example: 'Fresh Batch: one clear family with Arabic and Latin.',
        },
      ],
      takeaway: 'Decide each of the four on purpose, from the reader and the distance.',
    },
    {
      t: 3,
      points: [
        'Size: letter height; set it from the reading distance. Weight: stroke thickness; regular and bold are enough, avoid very thin weights in glare. Line length: characters per line (45 to 75 for paragraphs); line height or leading: the distance between lines, 1.4 to 1.6 times the size for body text.',
        'Family: one design of letters; at most two. Avoid all capitals for long text. For timers and quantities use digits of equal width so numbers do not jump when they change. The board has two languages: choose a family that has both Arabic and Latin letters.',
        'Fresh Batch example: the board is mostly short labels and numbers, so line length hardly matters there; size, weight and contrast carry the load. A paragraph (a help text, a report) is where line length and height matter. Teams will decide all four for their own text in the practice.',
      ],
      script:
        'Four decisions. Size: how tall the letters are, set from the distance. Weight: how thick the strokes are; regular and bold are enough. Line length and line height: for a paragraph, forty-five to seventy-five characters per line, and line height, the space between lines, about one point four to one point six times the size. Family: the design of the letters; use at most two. The board is mostly short labels and numbers, so size and weight carry the load. A long help text is where line length matters.',
      tip: 'Flip the four cards in order. Before each flip give 5 seconds of silent thinking (“what is my user’s text like: labels or paragraphs?”). Nobody answers aloud. Define every word in plain terms the first time: size, weight, leading, family.',
    },
  ),

  /* 15 · versus: one size vs a type scale (3 min) */
  slide7(
    2,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'One Size or a Type Scale?',
        subtitle: 'Sizes chosen by feel, or a few sizes chosen by rule',
        badge: { icon: 'scale', label: 'Compare', value: 'Scale' },
      },
      leftLabel: 'ONE SIZE, OR RANDOM SIZES',
      rightLabel: 'A TYPE SCALE',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'eye', left: 'Everything looks equally important', right: 'Steps in size show what comes first' },
        { icon: 'list', left: 'A new size for every new element', right: 'Five sizes in all, each with one job' },
        { icon: 'alert', left: 'Sizes 29, 33, 41 look like mistakes', right: 'Each step is the one before times the same ratio' },
        { icon: 'users', left: 'Two designers pick two different sizes', right: 'Everyone picks from the same short list' },
      ],
      takeaway: 'A type scale is a short list of sizes, each step the last one times a fixed ratio.',
    },
    {
      t: 3,
      points: [
        'A type scale is a short list of sizes where each step is the previous one multiplied by a ratio. Ratio: the number you multiply by, for example 1.25 (called a major third in music; type uses the same names).',
        'Common ratios: 1.125, 1.2, 1.25, 1.333, 1.5, 1.618. A small ratio gives gentle steps (dense screens); a large ratio gives bold steps (posters, boards read from far away).',
        'Fresh Batch example: base 32 px with ratio 1.25 gives 32, 40, 50, 63, 78. With random sizes (29, 33, 41, 47, 69) the steps look accidental. One scale, five roles: the next demo shows it.',
      ],
      script:
        'Left: one size for everything, or a new size for every element. Nothing stands out, or the steps look like accidents. Right: a type scale. A type scale is a short list of sizes. Each size is the previous one times the same ratio. For example, start at thirty-two and multiply by one point two five: thirty-two, forty, fifty, sixty-three, seventy-eight. Five sizes, five jobs. Everybody picks from the same list.',
      tip: 'Click the switch to move from the left column to the right. Before each switch give 5 seconds of silent thinking (“how many different sizes does my interface use?”). Do not ask anyone to answer aloud. Say “ratio” in plain words: the number you multiply by.',
    },
  ),

  /* 16 · custom TypeScaleDemo (7 min) */
  slide7(
    2,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Pick a Base and a Ratio',
        subtitle: 'The five sizes appear; the same screen is set in them',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'TypeScaleDemo',
    },
    {
      t: 7,
      points: [
        'Controls: Base size (24, 32, 40) and Ratio (1.125, 1.2, 1.25, 1.333, 1.5). The five rows appear (Label, Body, Title, Display, Number) with their numbers, and the NOW screen is set in them. Default: base 32, ratio 1.25 (in our case: 32, 40, 50, 63, 78).',
        'First the silent think: “what happens to the five sizes if the ratio goes from 1.25 to 1.5?”. Then click the ratio: the steps grow. Then click “Random sizes”: the same screen with uneven sizes (29, 33, 41, 47, 69) looks accidental.',
        'The aha: a scale gives a few sizes with clear steps, so the ranking looks deliberate. For a board read from 3 m, a larger ratio makes the first thing unmissable.',
      ],
      script:
        'Pick a base size and a ratio, and the whole scale appears. Base thirty-two, ratio one point two five: label thirty-two, body forty, title fifty, display sixty-three, number seventy-eight. The right side is the NOW screen set in those sizes. Think silently: what if I raise the ratio to one point five? The steps get bigger. Now random sizes: the screen is set in twenty-nine, thirty-three, forty-one. The steps look like mistakes. With the scale, the ranking is clear.',
      tip: 'Start on base 32, ratio 1.25 and give 10 seconds of silent thinking on paper. Click ratio 1.5, then back to 1.25. Click “Random sizes” last and point at the steps that look accidental; click it off. No question to the room. Numbers here are the case’s illustration.',
    },
  ),

  /* 17 · tiles: a minimal type scale (3 min) */
  slide7(
    2,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'A Minimal Type Scale',
        subtitle: 'Five roles, each with one job (in our case)',
        badge: { icon: 'flag', label: 'Type scale', value: '5 roles' },
      },
      tiles: [
        {
          icon: 'list',
          name: 'Label',
          tells: 'Small words that name a thing',
          when: 'Oven names, section headers. 32 px, regular.',
          tag: '32 px',
        },
        {
          icon: 'book',
          name: 'Body',
          tells: 'Normal words that explain',
          when: 'Product names, change notes. 40 px, regular.',
          tag: '40 px',
        },
        {
          icon: 'flag',
          name: 'Title',
          tells: 'A name for a whole region',
          when: 'Screen name, banner words. 50 px, bold.',
          tag: '50 px',
        },
        {
          icon: 'eye',
          name: 'Display',
          tells: 'The line to be read first',
          when: 'Next product, the NEW banner. 63 px, bold.',
          tag: '63 px',
        },
        {
          icon: 'timer',
          name: 'Number',
          tells: 'Digits read from far away',
          when: 'Oven timers, quantities. 78 px, bold, equal-width.',
          tag: '78 px',
        },
      ],
      takeaway: 'Five roles are enough: if a sixth size seems needed, reuse a role first.',
    },
    {
      t: 3,
      points: [
        'The scale in our case: base 32 px, ratio 1.25, five roles. Label 32, Body 40, Title 50, Display 63, Number 78. A role is a job: the same job always gets the same size and weight. Pixel values are for a 1920 by 1080 station screen read at 3 m (illustrative).',
        'Each role also carries a weight, and a reading distance: Number and Display are read from 3 m or more, Label from 1 m. Weight: regular for Label and Body, bold for Title, Display and Number. Numbers use digits of equal width so a timer does not jump.',
        'Fresh Batch example first. Then the teams write their own: the roles may differ (a phone app for Nadia in the office reads at 40 cm and needs far smaller sizes). Preview the practice: five roles, size, weight, distance.',
      ],
      script:
        'Here is a minimal type scale, five roles. Label, for naming things: thirty-two. Body, for normal words: forty. Title, for naming a region: fifty. Display, for the line to read first: sixty-three. Number, for oven timers and quantities: seventy-eight, bold, with digits of equal width. A role is a job. The same job always gets the same size. In your own project the sizes will differ, because your user stands somewhere else. But the five jobs are probably the same.',
      tip: 'Click the five tiles in order. Before each click give 5 seconds of silent thinking (“where is this role on my own screen?”). Nobody answers aloud. Say clearly the pixel values are for the bakery station screen: a team on a phone will pick smaller ones.',
    },
  ),

  /* 18 · activity: write your type scale (6 min) */
  slide7(
    2,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Write Your Type Scale',
        subtitle: 'Five roles, with size, weight and reading distance',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 6 min' },
      },
      label: 'Practice · Act 2',
      chip: 'TEAM OF TWO · 6 MINUTES',
      title: 'Write your type scale: five roles, as a small table',
      steps: [
        { text: 'First the **distance**: how far does your user stand from the screen, and how many **seconds** do they have? Pick a **base size** and a **ratio** and compute five sizes. About **2 minutes**.' },
        { text: 'Make a table of **five roles** (Label, Body, Title, Display, Number or your own names): for each write **size, weight** (regular or bold) and the **distance it is read from**. About **3 minutes**. **Words and numbers only, no drawing**.' },
        { text: 'Check the table against your **Must requirements**: is the line your user needs first set in the **largest** role? Fix one row. About **1 minute**.' },
      ],
      timerSeconds: 360,
      timerLabel: 'Practice Clock',
      goal: 'Decide which letter sizes your interface uses, and why, from how far your user stands and how little time they have.',
      output: 'A table of five roles on paper: role, size, weight, distance, plus the base size and the ratio you chose.',
    },
    {
      t: 6,
      points: [
        'Input: each team’s Structure Pack and Interaction Pack (the elements and states they decided) and the constraints from Act 1 (distance, hands, languages, light). The broken interface they started from is never changed.',
        'Model first (done on slides 16 and 17): base 32 px, ratio 1.25, five roles; Number at 78 px bold is the oven timer, read from 3 m. For a team on a phone: base about 16 px at 40 cm, ratio 1.2 for example, and the sizes follow. The distance is the key input.',
        'Numbers must come from the base and the ratio, not from taste: size of a role = size of the previous role times the ratio (round to whole pixels). Pair every size with a weight and a distance. Teams without a screen size use phone or desktop defaults and write them down.',
      ],
      script:
        'Six minutes, at your table. First, the distance: how far does your user stand, and how many seconds do they have? Choose a base size and a ratio, and compute five sizes: each one is the last times the ratio. Then a table of five roles: size, weight, and the distance each is read from. For the bakery: Number, seventy-eight, bold, read from three metres. Last minute: is the line your user needs first set in the largest role? Words and numbers only. No drawing.',
      tip: 'Start the timer. Say at minute 2: table started. At minute 5: check the first-read line. Walk the room; if a team writes “big” or “medium”, ask quietly “how many pixels, read from how far?”. Never ask a team to read its table aloud.',
    },
  ),

  /* 19 · activity: partner check from 3 metres (2 min) */
  slide7(
    2,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Read It From 3 Metres',
        subtitle: 'A silent check of your three key lines',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 2 min' },
      },
      label: 'Practice · Act 2',
      chip: 'TEAM OF TWO · 2 MINUTES',
      title: 'Check: can the three key lines be read from afar?',
      steps: [
        { text: 'Write your **three most important lines** (for example the next product, a timer, a warning) in your **planned sizes** on a sheet. **Held at arm’s length or on the wall**, step back **3 metres** (or your user’s distance).' },
        { text: 'Your partner reads them **in silence**, in **3 seconds**, and writes what they read. Swap roles. A line that was **misread** gets one size up.' },
      ],
      timerSeconds: 120,
      timerLabel: 'Practice Clock',
      goal: 'See with your own eyes whether the key lines of your type scale survive the real reading distance.',
      output: 'Three lines tested, each marked readable or one size up, and the changed size written in your table.',
    },
    {
      t: 2,
      points: [
        'Input: the type scale table from the previous practice. The test is physical and silent: no explanation, nobody speaks in front of the room. Everything happens between the two partners.',
        'The test is a fast cousin of the reading-distance demo: same distance, same 3 seconds. If the real distance of the project is not 3 m (a phone, a desk screen), use that distance, scaled: tape a sheet to the wall, or hold the phone at the user’s distance.',
        'Fresh Batch example: the three key lines are the next batch of Oven 2, its timer and the NEW banner. If the timer is misread at 3 m, it moves from Display to Number. Teams may only change one size per check.',
      ],
      script:
        'Two minutes. Write your three most important lines at the planned size. Step back to your user’s distance, three metres for the bakery. Your partner reads them silently, in three seconds, and writes what they read. Swap. If a line was misread, make it one size bigger. Do not explain. If a line is not read at the distance, the size is wrong, whatever the table says.',
      tip: 'Start the timer. Say at minute 1: swap roles. Walk the room; remind teams to step back to their user’s real distance. Stop early if they finish. Never ask a team to share its results aloud. Act 3 starts with space: where these lines sit.',
    },
  ),
];
