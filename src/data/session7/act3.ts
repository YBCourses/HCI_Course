import { slide7 } from '../session7Helpers';
import type { Slide7 } from '../session7Types';

/**
 * Session 7, act 3: SPACE AND HIERARCHY (slides 20-28, 35 minutes).
 * Minutes: 1 + 3 + 7 + 3 + 3 + 7 + 2 + 5 + 4 = 35.
 * See course/teacher/session7-plan.md. Case: course/teacher/session4-case.md ... session7-case.md (Fresh Batch).
 */
export const ACT_3_SLIDES: Slide7[] = [
  /* 20 · divider (1 min) */
  slide7(
    3,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 3,
      title: 'Space and Hierarchy',
      question: 'What belongs together, and what is seen first?',
      learn: [
        'IN: your type scale (Act 2) and the key screen of your project',
        'Space groups things; five tools decide what is seen first',
        'OUT: a spacing scale and a ranking of the elements of your key screen',
      ],
    },
    {
      t: 1,
      points: [
        'Act 2 chose the size of the letters. Now we decide the gaps between things and what the eye sees first, second and third.',
        'Thread: Structure told us what is on the screen, Interaction told us what happens, Type gave us letters. Space and hierarchy arrange them so that a glance finds the right thing.',
        'Fresh Batch first (lecturer-run), then each team of two works on the key screen of its own project. Nothing is drawn: numbers, words and a ranking.',
      ],
      script:
        'You have your letters. Now we place things. Two questions. What belongs together? That is space. And what is seen first? That is hierarchy. First the bakery board, then the key screen of your own project, in words and numbers only.',
      tip: 'Short slide. Announce the act and move on. Nobody answers anything. Teams keep their type scale from Act 2 and the list of elements of their key screen in front of them.',
    },
  ),

  /* 21 · spotlight: space groups, five tools (3 min) */
  slide7(
    3,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Space Groups Before Lines Do',
        subtitle: 'Five tools decide what is seen first',
        badge: { icon: 'layers', label: 'Key idea', value: 'Hierarchy' },
      },
      statement:
        'Hierarchy is the order in which the eye reads a screen. Five tools set it: size, contrast, position, space and weight.',
      points: [
        { icon: 'grid', lead: 'Space', text: 'Things close together look related; gaps separate groups.' },
        { icon: 'eye', lead: 'Size and weight', text: 'Bigger and bolder is seen sooner.' },
        { icon: 'target', lead: 'Contrast, position', text: 'Strong contrast and the top left pull the eye first.' },
      ],
      takeaway: 'No ranking, no hierarchy: the eye wanders. Choose ONE first thing per screen.',
    },
    {
      t: 3,
      points: [
        'This is Session 2 applied. Closeness (Gestalt): things near each other are seen as one group, so a gap works as an invisible line, often better than a drawn line. Visual weight: the eye goes first to what is big, bold, high in contrast, high on the screen and surrounded by space.',
        'Hierarchy means ranking: first, second, third. A screen where everything has the same weight has no first thing, so a tired baker at 3 m does not know where to look. This links to the Musts: R1 the next batch readable in 3 s, R2 and R9 a change impossible to miss without sound.',
        'Fresh Batch, in our case: in the normal state the next batch of each oven is first, the oven timer second, the status and the header third. When a change arrives, the NEW banner becomes first.',
      ],
      script:
        'Two ideas you already know from Session 2. First, closeness: things that are near each other look like one group. A gap is an invisible line. Second, visual weight: the eye goes first to what is big, bold, high in contrast, high on the screen, and surrounded by space. That is five tools: size, contrast, position, space, weight. Using them in a chosen order is hierarchy. On the bakery board the next batch of each oven comes first, then the timer, then the status. And when a change arrives, the NEW banner takes first place.',
      tip: 'Click the three points one at a time. Before each click give 5 seconds of silent thinking: "which of my screens has no clear first thing?". Nobody answers aloud. Read the takeaway last and leave it on screen.',
    },
  ),

  /* 22 · custom SpacingDemo (7 min) */
  slide7(
    3,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: The Same Cards, Three Gaps',
        subtitle: 'Random gaps, one gap everywhere, a spacing scale',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'SpacingDemo',
    },
    {
      t: 7,
      points: [
        'Start with the three oven cards (oven name, product, quantity, timer) and the question: "Which timer belongs to which oven?" Give 5 seconds of silent thinking before each view.',
        'Click "Random gaps": the gaps between lines and cards are uneven, so one card\'s timer sits closer to the next card\'s name and looks like it belongs there (illustrative: 5 of 12 readers mismatch). Then "Same gap everywhere" (16 px): nothing is grouped, still some mismatches (3 of 12).',
        'Click "Spacing scale": 8 px inside a card, 24 px between cards, 48 px between sections. Zero mismatches (illustrative). The rule: space INSIDE a group is smaller than space BETWEEN groups. Ghost bars show the px of each gap.',
      ],
      script:
        'Same three oven cards, three ways of spacing. First random gaps. Look at the timer of Oven 1: it is closer to the name of Oven 2 than to its own oven. Readers mismatch. Now the same gap everywhere, 16 pixels: better, but nothing says what goes together. Now the scale. Eight pixels inside a card, 24 between cards, 48 between sections. Now each timer belongs to its oven. The rule is simple: inside a group, less space than between groups. The numbers are illustrative.',
      tip: 'Click "Random gaps", then pause 5 seconds of silent thinking on the question "which timer belongs to which oven?". Then "Same gap everywhere", pause, then "Spacing scale". Point at the coloured gap bars and their px labels. Nobody is asked to answer aloud. Say clearly: the demo is a bakery illustration, not the design they must produce.',
    },
  ),

  /* 23 · tiles: a spacing scale (3 min) */
  slide7(
    3,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'A Spacing Scale',
        subtitle: 'Six sizes, and three rules to use them',
        badge: { icon: 'grid', label: 'Toolbox', value: '8-point spacing' },
      },
      tiles: [
        { icon: 'grid', name: '4 px', tells: 'Fine gap, such as icon next to a word', when: 'Half a step; use rarely', tag: 'Fine' },
        { icon: 'grid', name: '8 px', tells: 'Inside one group', when: 'Oven name to product, in our case', tag: 'Inside' },
        { icon: 'grid', name: '16 px', tells: 'Between related items', when: 'Product line to timer line', tag: 'Related' },
        { icon: 'grid', name: '24 px', tells: 'Between cards or groups', when: 'Oven 1 card to Oven 2 card', tag: 'Between' },
        { icon: 'grid', name: '32 px', tells: 'Screen margin, bigger groups', when: 'Station screen edge, in our case', tag: 'Margin' },
        { icon: 'grid', name: '48 px', tells: 'Between sections', when: 'Header to cards, cards to footer', tag: 'Section' },
      ],
      takeaway: 'Rules: 1 only scale values. 2 inside less than between. 3 same job, same gap.',
    },
    {
      t: 3,
      points: [
        'The 8-point system: all gaps are multiples of 8 (8, 16, 24, 32, 48), with 4 for fine gaps. A short list means no endless choosing and every screen looks consistent. These are common, widely used values; teams may pick their own if they stay in a list.',
        'Rule 1: only use values from the list. Rule 2: inside a group less than between groups (in our case 8 inside a card, 24 between cards). Rule 3: the same job always gets the same gap, so a reader learns the pattern.',
        'Bakery note: the station screen is read at 3 m, so margins and gaps are generous (32 and 48). An office screen can use smaller gaps. Units: px on the screen; write the unit in the style sheet.',
      ],
      script:
        'A spacing scale is a short list of gaps. Multiples of 8, with 4 for the finest. Four, eight, sixteen, twenty-four, thirty-two, forty-eight. Three rules. One: only use these values. Two: inside a group, less than between groups. Three: the same job always gets the same gap. In the bakery: 8 inside a card, 24 between cards, 48 between sections. You will write your own list in a moment.',
      tip: 'Click the tiles one at a time from 4 to 48. Before each click give 3 seconds of silent thinking: "what is this gap for?". Nobody answers aloud. Read the three rules from the takeaway and stay on it for a moment. Tell teams that their own list may differ if every value is a number from a short list.',
    },
  ),

  /* 24 · versus: cramped vs breathing (3 min) */
  slide7(
    3,
    'concept_model',
    {
      kind: 'versus',
      heading: {
        title: 'Cramped or Breathing?',
        subtitle: 'Space is not wasted screen',
        badge: { icon: 'scale', label: 'Compare', value: 'Cramped vs breathing' },
      },
      leftLabel: 'CRAMPED',
      rightLabel: 'BREATHING',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'eye', left: 'Everything packed, nothing stands out', right: 'The next batch has room around it' },
        { icon: 'users', left: 'Timer looks like part of the next card', right: 'Gaps show which timer belongs to which oven' },
        { icon: 'hand', left: 'Small targets, a floury thumb misses', right: 'Big targets with room around them' },
        { icon: 'clock', left: 'Reader needs more than 3 seconds', right: 'A glance at 3 m is enough' },
      ],
      takeaway: 'Empty space is part of the design: it makes the important things easy to find.',
    },
    {
      t: 3,
      points: [
        'The temptation is to fill the screen: "we have the room, so let us show everything". But every added item takes attention from the others, so the important thing is lost among the rest.',
        'Space around an element makes it stand out (the fifth tool). It also gives larger tap targets and fewer errors with gloves or floury hands (R5). In our case the board shows only three oven cards and one banner, not nineteen things.',
        'Careful: breathing does not mean wasting. Group first, then space the groups. A station screen read at 3 m is low density (few, large things). An office screen can be denser.',
      ],
      script:
        'Two versions of the same board. On the left everything is packed in. The next batch does not stand out, the timer looks like part of the next card, and a floury thumb misses the button. On the right there is space. The next batch has room around it, each timer sits with its oven, and one glance at 3 metres is enough. Space is not wasted screen. It is what makes the important things easy to find.',
      tip: 'Use the switch to show the left side first, then the right. Give 5 seconds of silent thinking on each row: "which of my screens is cramped?". Nobody answers aloud. Tell teams that the spacing scale they write soon will fix most cramped spots.',
    },
  ),

  /* 25 · custom VisualWeightDemo (7 min) */
  slide7(
    3,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: What Does the Eye See First?',
        subtitle: 'Five dials and a squint test on the station board',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'VisualWeightDemo',
    },
    {
      t: 7,
      points: [
        'Start flat: every element has the same weight. Click "Squint": the screen blurs into a grey mush, and no number 1, 2, 3 appears. This is a screen with no hierarchy.',
        'Turn on the dials one by one for the next batch of each oven: Size, Contrast, Position, Space, Weight. After each, click "Squint" again: the numbered overlay (1, 2, 3) shows what is seen first, second, third. Give 5 seconds of silent thinking before each squint.',
        'Then set "A change arrived": the NEW banner takes weight and becomes 1st (R2 and R9: no sound, so it must be impossible to miss), while the rest keep their order (next batch, timer, then status and header).',
      ],
      script:
        'Here is the station board with everything the same weight. Now I squint, which means I blur the screen. Grey mush. Nothing is first. Now I raise the weight of the next batch of each oven, one tool at a time: size, contrast, position, space, weight. After each I squint again, and the numbers show what the eye finds first, second, third. Now a change arrives. The NEW banner takes first place. No sound, but impossible to miss. The eye goes where the five tools point.',
      tip: 'Click "Squint" first on the flat screen and pause 5 seconds of silent thinking: "where did your eye go?". Then turn on one dial, squint, pause, and repeat. End with "A change arrived". Nobody is asked to answer aloud. Remind teams the squint test is what they do with their partner in the last practice.',
    },
  ),

  /* 26 · checklist: hierarchy check (2 min) */
  slide7(
    3,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'The Hierarchy Check',
        subtitle: 'Five questions for every screen',
        badge: { icon: 'check', label: 'Toolbox', value: '5 checks' },
      },
      items: [
        {
          icon: 'target',
          title: 'One first thing',
          text: 'Squint: exactly one element is still the strongest.',
        },
        {
          icon: 'layers',
          title: 'A clear order',
          text: 'Second and third come after, and match the user\'s task.',
        },
        {
          icon: 'grid',
          title: 'Groups by space',
          text: 'Inside gaps are smaller than between gaps, from the scale.',
        },
        {
          icon: 'scale',
          title: 'Few levels',
          text: 'Three levels at most; if all are strong, none is.',
        },
        {
          icon: 'alert',
          title: 'Urgent wins',
          text: 'A change or an error can take first place when it happens.',
        },
      ],
      footer: 'The first thing must be what the user needs first, not what the designer likes.',
    },
    {
      t: 2,
      points: [
        'One first thing: when you squint, a single element remains clearly strongest. A clear order: what is second and third follows the task of the user, not the order of the code.',
        'Groups by space: inside less than between, using values from your scale. Few levels: three is enough; with five levels the eye cannot rank them any more.',
        'Urgent wins: an alert, a change or an error may take first place for a while, then give it back. In our case the NEW banner is first until "I saw it" is tapped, then the next batch is first again.',
      ],
      script:
        'Five checks for the ranking. One first thing: squint, and one element stays strongest. A clear order for the second and third. Groups made by space, inside less than between. Few levels, three at most. And urgent things can win: a change takes first place, then gives it back. The first thing must be what the user needs first, not what the designer likes.',
      tip: 'Click to tick the five checks one by one. Do not stop for long: give 3 seconds of silent thinking each. Nobody answers aloud. Tell teams the checks are the test for the two practices that follow.',
    },
  ),

  /* 27 · activity: rank elements (5 min) */
  slide7(
    3,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Rank Your Key Screen',
        subtitle: 'First, second, third, and how each rank is shown',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 5 min' },
      },
      label: 'Practice · Act 3',
      chip: 'TEAM OF TWO · 5 MINUTES',
      title: 'Rank the elements of your key screen and show the ranks',
      steps: [
        {
          text: 'Take the **key screen** of your project (from your Structure Pack and Interaction Pack). List its **6 to 8 elements** in words. In a table, give each a **rank 1, 2 or 3**: **one only** in rank 1.',
        },
        {
          text: 'For each rank, write **how it is shown** using the five tools, with numbers: **size** (from your type scale), **weight**, **contrast**, **position** and **space** (from your spacing scale).',
        },
        {
          text: 'Add one line: **when does the ranking change?** (an alert, an error, a new state from Session 6) and which element takes first place then.',
        },
      ],
      timerSeconds: 300,
      timerLabel: 'Practice Clock',
      goal: 'Decide what the eye must see first, second and third on your key screen, and show how.',
      output: 'A table: element, rank, tools and values used (size, weight, contrast, position, space), plus the change rule.',
    },
    {
      t: 5,
      points: [
        'Each team uses the key screen of its own project: the screen of its most important task from the Interaction Pack, with the elements from the Structure Pack. The broken interface is the starting point: list what is there today, then rank what you propose.',
        'Format from the bakery: "NEXT BATCH: rank 1: size Number 78 (from the type scale), bold, dark on white, top left, 48 px around it. TIMER: rank 2: Display 63, regular. STATUS and HEADER: rank 3: Label 32, 8 px inside the card." Change rule: "NEW banner is rank 1 until I saw it."',
        'Quiet check: only one rank 1; sizes come from the Act 2 scale and gaps from the scale in this act; three levels at most. No drawing: the table is the ranking.',
      ],
      script:
        'Five minutes at your table. Take the key screen of your project. List six to eight elements in words. Give each a rank: one, two or three, and only one element in rank one. Then, for each rank, write how it is shown, with numbers: the size from your type scale, bold or regular, contrast, position, and the space around it from your spacing scale. And one line: when does the ranking change? In the bakery, the next batch is first, then the timer, then the status. When a change arrives, the NEW banner is first. A table, no drawing.',
      tip: 'Walk the room and read over shoulders. Quiet prompts: "which one is rank 1?", "which size from your scale?", "what happens when an error arrives?". Never ask a team to read aloud. Announce the time at 3 minutes (the ranks should be in) and at 1 minute. Teams without a spacing scale yet may write "small", "medium", "large" and fix numbers in the studio.',
    },
  ),

  /* 28 · activity: squint check (4 min) */
  slide7(
    3,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: The Squint Check',
        subtitle: 'Is the first thing the right thing?',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 4 min' },
      },
      label: 'Practice · Act 3',
      chip: 'TEAM OF TWO · 4 MINUTES',
      title: 'Squint at your partner\'s screen and say what you see first',
      steps: [
        {
          text: 'Your partner shows the **ranking table** and a **rough layout**: boxes with words, any size. **Squint** (half-close your eyes) for 3 seconds. **Write** what you see **first, second, third**.',
        },
        {
          text: 'Compare **your list** with **their table**. Where they differ, **change one tool** (size, weight, contrast, position or space) in the table. **One change at a time.**',
        },
        {
          text: 'Run the **five checks** of the hierarchy slide on the table. **Swap roles**, then **mark the two lines** you will test again in the studio.',
        },
      ],
      timerSeconds: 240,
      timerLabel: 'Practice Clock',
      goal: 'Make sure the first thing seen is the right thing, with one tool changed at a time.',
      output: 'The ranking table corrected, and a note of what the squint showed, for each of you.',
    },
    {
      t: 4,
      points: [
        'The test is simple: a partner squints at the rough layout (boxes and words on paper are enough) and writes the first, second and third thing they notice, before seeing the ranking. If their order differs from the table, the design is not saying what the table says.',
        'Change one tool at a time: if the timer is not noticed, make it larger OR bolder OR add space around it, then test again. This links to the Session 6 rule of one change at a time. In the bakery demo the dials worked in the same way.',
        'The squint note goes into the test notes of the Interface Pack. It returns in Act 6 step 4. Shy audience: the whole exchange happens inside the team of two; nobody reports to the room.',
      ],
      script:
        'Four minutes. Swap with your partner. Your partner shows the ranking table and a rough layout, boxes and words. You squint, half-close your eyes, for three seconds, and write what you see first, second and third. Then compare with their table. Where it differs, change one tool, only one: size, weight, contrast, position or space. Then run the five checks from the previous slide, and swap. In the bakery, the squint showed the header first by mistake, because it was bigger than the next batch. We made the header smaller and the problem went.',
      tip: 'Walk the room. Do not help: the aim is that the partner\'s first impression is honest. Quiet prompts: "what did your eye go to?", "which one tool will you change?". Say when 1 minute remains. Tell teams to keep this page for the studio in Act 6.',
    },
  ),
];
