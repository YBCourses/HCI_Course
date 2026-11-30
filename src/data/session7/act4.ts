import { slide7 } from '../session7Helpers';
import type { Slide7 } from '../session7Types';

/**
 * Session 7, act 4: COLOUR AND CONTRAST (slides 29-38, 40 minutes).
 * Minutes: 1 + 3 + 7 + 3 + 7 + 3 + 2 + 8 + 3 + 3 = 40.
 * See course/teacher/session7-plan.md and session7-case.md (Fresh Batch: contrast, colour roles, colour-vision).
 * Numbers are illustrative ("in our case"). Contrast ratios are computed live in the demos, never quoted for a named colour here.
 * Students write a palette in words, hex values and numbers: no drawing.
 */
export const ACT_4_SLIDES: Slide7[] = [
  /* 29 · divider (1 min) */
  slide7(
    4,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 4,
      title: 'Colour and Contrast',
      question: 'What does each colour tell, and can it be read?',
      learn: [
        'IN: your type scale, spacing scale and ranking of elements from Acts 2 and 3',
        'Colour roles, the contrast ratio and the rule “colour is never alone”',
        'OUT: a palette with roles and a contrast ratio for every text pair',
      ],
    },
    {
      t: 1,
      points: [
        'Acts 2 and 3 fixed the size of letters and the space between things. Act 4 adds colour: which colours, for what job, and whether the text stays readable on them.',
        'Thread: your type and spacing scales in, a palette with roles and checked contrast out. Act 5 then places everything on a grid.',
        'Still no drawing: a palette is a table of roles, colour values and numbers.',
      ],
      script:
        'You now know how big the letters are and how far apart things sit. Now we add colour. Colour has a job before it has a beauty. Your type and spacing scales go in. A palette with roles and a checked contrast for every text pair comes out.',
      tip: 'Short slide. Ask teams to put their type scale and their ranking of elements on the table. Nobody answers anything.',
    },
  ),

  /* 30 · spotlight: colour is information (3 min) */
  slide7(
    4,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Colour Is Information First',
        subtitle: 'Give every colour a job, then limit the colours',
        badge: { icon: 'shapes', label: 'Key idea', value: 'Colour roles' },
      },
      statement:
        'A colour role is the job a colour does: text, background, main action, success, warning, error. Pick the roles first, then the colour for each role.',
      points: [
        { icon: 'target', lead: 'One job each', text: 'The same colour always means the same thing on every screen.' },
        { icon: 'layers', lead: 'Few colours', text: 'A neutral, one main colour and three status colours are enough.' },
        { icon: 'eye', lead: 'Read first', text: 'Text must be readable on its background before it is pretty.' },
      ],
      takeaway: 'In our case: red is only for a change that needs action now. If red is also decoration, nobody trusts it.',
    },
    {
      t: 3,
      points: [
        'Concept in plain words: a role is a job. “Danger” is a job; “red” is just a value we choose for it. Choosing roles first keeps the palette short and consistent.',
        'Fresh Batch example: neutral for text and background, a main colour for actions, green for ready, amber for late soon, red for a change that needs action. The status words READY, BAKING, LATE, CHANGE come from the case.',
        'The reasoning links back to Session 2 (colour as one of the five tools of hierarchy) and Session 4 (R2 and R9: a change must be impossible to miss, without sound). The next demo is about the other half: can the text be read on the colour.',
      ],
      script:
        'Before we pick any colour, ask what job it does. In our bakery, red means one thing: a change that needs action now. Green means an oven is ready. Amber means late soon. Everything else is neutral. If red also decorates a title, then the baker at three in the morning cannot trust red when it matters. So: roles first, colours second. Then check that the text can actually be read on those colours. That is the next step.',
      tip: 'Read the statement, then click the three points one at a time. Before each click give 5 seconds of silent thinking: “which colour in my own interface does this job?”. Nobody answers aloud. Say clearly: the bakery is the example; then each team does its own project.',
    },
  ),

  /* 31 · custom ContrastDemo (7 min) */
  slide7(
    4,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Contrast Is a Number',
        subtitle: 'Six text and background pairs, checked live',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'ContrastDemo',
    },
    {
      t: 7,
      points: [
        'Contrast ratio = how different the light of the text and the light of the background are, from 1:1 (same colour) to 21:1 (black on white). The demo computes it live with the WCAG formula: (L1 + 0.05) / (L2 + 0.05), L1 the lighter colour’s luminance.',
        'Six pairs of the line “Oven 2: Croissant 120” on different backgrounds; each shows its computed ratio and three verdict chips: 4.5:1 normal text, 3:1 large text, 7:1 strict. Read the numbers on screen; do not quote them from memory.',
        'The “Flour haze / glare” toggle blends both colours toward light grey: the ratios drop and verdicts flip. “Fix it” darkens a failing text until it passes. The aha: contrast is a number you can check, not a feeling, and the hall lowers it, so aim above the minimum.',
      ],
      script:
        'Contrast is how different two colours are in brightness. We can measure it, from one to one, the same colour, up to twenty-one to one, black on white. Here are six pairs for the same bakery line. Next to each pair, the computer shows the number and three verdicts: is it enough for normal text, for large text, for the strict level. Some pairs that look fine on my screen fail. Now I switch on flour haze and glare, as in our hall at three in the morning: every number drops. So when a line matters, like the next batch, do not aim for the minimum. Aim well above.',
      tip: 'Click one pair at a time. Before reading the verdict, give 5 seconds of silent thinking: “does this pass, yes or no?”. Then read the ratio and the chips aloud yourself. Click “Flour haze / glare” and then “Fix it” on a failing pair. Say “illustrative bakery effect” for the haze. Nobody answers aloud.',
    },
  ),

  /* 32 · flipcards: the contrast levels (3 min) */
  slide7(
    4,
    'concept_model',
    {
      kind: 'flipcards',
      heading: {
        title: 'The Contrast Levels',
        subtitle: 'WCAG 2: three numbers to remember',
        badge: { icon: 'scale', label: 'Rule', value: '4.5 · 3 · 7' },
      },
      cards: [
        {
          icon: 'book',
          term: '4.5 : 1',
          front: 'Normal text: the minimum (level AA)',
          back: 'Body text and labels need a contrast ratio of at least 4.5 to 1 against their background.',
          example: 'Every label and number on the board.',
        },
        {
          icon: 'pointer',
          term: '3 : 1',
          front: 'Large text, and parts of the interface',
          back: 'Large text, and parts like button borders and icons, need at least 3 to 1.',
          example: 'The outline of “I saw it” against the card.',
        },
        {
          icon: 'target',
          term: '7 : 1',
          front: 'The stricter level (AAA) for normal text',
          back: 'A higher bar for text that matters most. Our hall has glare and flour haze, so aim here for key lines.',
          example: 'The next batch and a NEW change banner.',
        },
        {
          icon: 'eye',
          term: 'What is large?',
          front: 'Size and weight decide',
          back: 'Large means about 24 px regular, or about 19 px bold, and above. Everything smaller is normal text.',
          example: 'Our 32 px board label counts as large.',
        },
      ],
      takeaway: 'Minimums, not goals: the hall lowers contrast, so key lines should beat 4.5:1.',
    },
    {
      t: 3,
      points: [
        'The levels are from WCAG 2, the commonly used web accessibility guidelines: normal text 4.5:1, large text and interface parts such as icons and borders 3:1, the stricter AAA level 7:1 for normal text.',
        'Large text is roughly 24 px regular or 19 px bold and above (the guideline says 18 pt and 14 pt bold). This is why a size chosen in Act 2 changes which number applies.',
        'Link to the demo: those were the three chips. Bakery decision, in our case: key lines (next batch, change banner) aim for 7:1 or more; other text must pass 4.5:1. These are minimums, not goals.',
      ],
      script:
        'Three numbers. Four and a half to one: the minimum for normal text. Three to one: for large text, and for parts of the interface like icons and button borders. Seven to one: the stricter level. And what is large? About twenty-four pixels regular, or nineteen pixels bold, and up. In our bakery, the label size from your type scale is already large, so three to one applies. But the next batch and a change banner are what the baker cannot miss, so we aim at seven or more. The hall is bright and dusty, and every minimum gets eaten by the hall.',
      tip: 'Flip the four cards in order. Before each flip give 5 seconds of silent thinking: “what number would you guess?”. Nobody answers aloud. Say “minimum” each time so nobody treats 4.5 as a target.',
    },
  ),

  /* 33 · custom ColourRolesDemo (7 min) */
  slide7(
    4,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Colour Is Never Alone',
        subtitle: 'READY, BAKING, LATE and CHANGE on the board',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'ColourRolesDemo',
    },
    {
      t: 7,
      points: [
        'The three ovens and the CHANGE banner, shown first with colour only, then with colour plus an icon plus a word (READY, BAKING, LATE, CHANGE).',
        'Two toggles re-render the screen: a red-green colour-vision simulation (an approximation, labelled as such) and a grey view with no colour at all. With colour only, READY and LATE look alike; with icon and word they stay different.',
        'Colour-vision deficiency affects about 1 in 12 men and about 1 in 200 women (commonly quoted: about 8% and 0.5%). With 8 people on the night shift, one may be affected. The aha: colour is never alone.',
      ],
      script:
        'Here are the three ovens. READY is green, BAKING is blue, LATE is amber, and a change is red. Colour only, no word, no icon. Now I switch on a simulation of red-green colour blindness. About one man in twelve sees colours this way, and one woman in two hundred. We have eight people on the night shift, so it is quite possible that one of them is affected. Look: ready and late are now nearly the same. And now the grey view, as if the screen had no colour at all, or the glare took it. Same problem. Now I add an icon and a word to each status. In the simulation, in grey, you can still tell them apart. So the rule is simple: colour is never alone. Colour plus icon plus a word or a number.',
      tip: 'Show “Colour only” first and give 5 seconds of silent thinking: “can you tell READY from LATE?”. Then click the simulation toggle and the grey toggle. Finally click “Colour + icon + word” and repeat both toggles. Say “approximation” and “illustrative” when reading the count line. Nobody answers aloud and nobody is asked about their own colour vision.',
    },
  ),

  /* 34 · tiles: a small palette (3 min) */
  slide7(
    4,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'A Small Palette',
        subtitle: 'Five roles are enough for most interfaces',
        badge: { icon: 'shapes', label: 'Palette', value: '5 roles' },
      },
      tiles: [
        {
          icon: 'book',
          name: 'Neutral',
          tells: 'Text, backgrounds, borders',
          when: 'Most of the screen: dark text on a light background.',
          tag: 'Base',
        },
        {
          icon: 'pointer',
          name: 'Main',
          tells: 'The brand colour; things you can act on',
          when: 'Buttons and links, like “I saw it”. Used sparingly.',
          tag: 'Action',
        },
        {
          icon: 'check',
          name: 'Success',
          tells: 'It worked, or it is ready',
          when: 'READY ovens, a “Seen” confirmation. Green in our case.',
          tag: 'Good',
        },
        {
          icon: 'clock',
          name: 'Warning',
          tells: 'Something will need attention soon',
          when: 'LATE ovens. Amber in our case, with dark text on it.',
          tag: 'Soon',
        },
        {
          icon: 'alert',
          name: 'Error / change',
          tells: 'Action needed now',
          when: 'A failed send, a NEW change banner. Red in our case.',
          tag: 'Now',
        },
      ],
      takeaway: 'The rule: colour is never alone. Every status also has an icon and a word or number.',
    },
    {
      t: 3,
      points: [
        'A small palette: one neutral set (text and background), one main colour, and three status colours: success, warning, error (or change). Five roles; more colours need a reason.',
        'Each colour value is written once, as a hex code such as #E5391C, together with its role. Each text and background pair gets a contrast ratio written next to it, from a checker, as in the demo.',
        'Fresh Batch example in our case: green READY, blue BAKING (the main colour family), amber LATE, red CHANGE. The rule from the last demo goes on every status: icon and word with the colour.',
      ],
      script:
        'A small palette of five roles. Neutral for text and background, most of the screen. A main colour for actions. Then three status colours: success, warning, error. In our bakery these are green for ready, amber for late, red for a change that needs action now. That is enough. And one rule over all five: colour is never alone. Every status also has an icon and a word, or a number. Think silently about which role you have not yet decided in your own project.',
      tip: 'Click the five tiles one at a time. Before each click give 5 seconds of silent thinking: “what colour does my project use for this?”. Nobody answers aloud. Remind teams that the next practice fills exactly this table.',
    },
  ),

  /* 35 · versus: colour only vs colour + icon + word (2 min) */
  slide7(
    4,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'Colour Alone or Colour Plus?',
        subtitle: 'The same status on two kinds of screen',
        badge: { icon: 'scale', label: 'Compare', value: 'Alone vs plus' },
      },
      leftLabel: 'COLOUR ONLY',
      rightLabel: 'COLOUR + ICON + WORD',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'eye', left: 'Red-green blind: READY and LATE look alike', right: 'The word READY or LATE tells them apart' },
        { icon: 'activity', left: 'In glare or grey: a coloured dot fades', right: 'Icon shape and word survive glare and grey' },
        { icon: 'users', left: 'A new baker must learn what each colour means', right: 'The word says it; the colour only confirms it' },
        { icon: 'target', left: 'Meaning lives in one hue', right: 'Colour, icon and word say the same thing, three ways' },
      ],
      takeaway: 'Same data, same colours. Adding an icon and a word costs one line and excludes nobody.',
    },
    {
      t: 2,
      points: [
        'Both columns use the same colours; the right column adds an icon and a word or number. Nothing is taken away.',
        'Requirement R6 from Session 4 (numbers and icons, not long sentences) already asks for it. The point is about people (colour-vision deficiency, glare, new staff), not about taste.',
        'Quick, no new theory: it prepares the practice step where teams check their own statuses.',
      ],
      script:
        'Same four moments. For a baker who confuses red and green, ready and late look alike with colour only. In glare or grey, a dot fades. A new baker has to learn the code. With an icon and a word, none of that matters. The colour still helps, because it is fast. But it is not the only carrier. It costs one extra word on the screen.',
      tip: 'Show the left side first and give 5 seconds of silent thinking: “who is left out?”. Then switch to the right side and read the four rows. Keep it to two minutes. Nobody answers aloud.',
    },
  ),

  /* 36 · activity: build your palette (8 min) */
  slide7(
    4,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Build Your Palette',
        subtitle: 'Roles, colour values and a contrast ratio for each pair',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 8 min' },
      },
      label: 'Practice · Act 4',
      chip: 'TEAM OF TWO · 8 MINUTES',
      title: 'Write your palette and check every text pair',
      steps: [
        { text: 'Rule a table with **five roles**: neutral, main, success, warning, error. For each, write a **colour name** and a **hex value** (like #E5391C) that suits your users and place.' },
        { text: 'List every **text and background pair** you will use (for example text on background, text on a status colour). Use a free contrast checker to write the **ratio** next to each pair.' },
        { text: 'Mark each pair **pass or fail** against **4.5:1** (normal text) or **3:1** (large text and icons). For your key lines aim for **7:1**. Darken the text or change the colour until each pair passes.' },
        { text: 'For every status colour, write the **icon and word** that go with it, so that colour is never alone.' },
      ],
      timerSeconds: 480,
      timerLabel: 'Practice Clock',
      goal: 'Choose colours by their job and prove, with numbers, that your text can be read on them.',
      output: 'A palette table: 5 roles, colour values, a checked contrast ratio for every text pair, and an icon plus word for each status.',
    },
    {
      t: 8,
      points: [
        'Each team works on its own project: the broken interface is the starting point and is never modified. Inputs: their Structure Pack and Interaction Pack (statuses and states already named) and their Musts and constraints (light, distance, glare).',
        'Bakery format as an example only, in our case: Neutral: dark grey text on white. Main: blue, for “I saw it”. Success: dark green, READY. Warning: amber with dark text, LATE. Error: red, CHANGE, with white text only if the checker says it passes.',
        'Common traps: picking colours by taste, checking only the main text pair, forgetting the pair on a status colour, trusting the eye instead of the checker, and statuses with colour only. The checker gives the numbers; students never compute by hand.',
      ],
      script:
        'Eight minutes at your table. Draw a table with five rows: neutral, main, success, warning, error. For each, write a colour and its hex value. Then list every pair of text on a background that you will really use, and check each with a contrast checker. Write the ratio, and pass or fail. If it fails, darken the text or change the colour and check again. Finish with the status colours: for each, write the icon and the word that go with it. Remember the haze of your own place. For the lines that matter most, aim for seven to one.',
      tip: 'Walk the room and read over shoulders. Help quietly: “which of your pairs is the smallest text?”, “what is the key line your user must not miss?”. Never ask a team to read aloud. Say when 4 minutes remain, and again when 1 minute remains.',
    },
  ),

  /* 37 · activity: test with your partner (3 min) */
  slide7(
    4,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Grey and Colour-Blind Check',
        subtitle: 'Does your palette still work without colour?',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 3 min' },
      },
      label: 'Practice · Act 4',
      chip: 'TEAM OF TWO · 3 MINUTES',
      title: 'Test your palette with your partner, without colour',
      steps: [
        { text: 'Write your **status names** side by side with their colours. Turn the page into **grey** (a grey filter, a photo in black and white, or squint). Can you still tell each status apart?' },
        { text: 'Run a **colour-vision simulator** on your colours (a free one, or the one on your device). Mark every status that **looks like another**.' },
        { text: 'Fix each confusion by adding an **icon** or a **word**, not just a different colour. Change **one thing at a time** and test again.' },
      ],
      timerSeconds: 180,
      timerLabel: 'Practice Clock',
      goal: 'Find out, before anyone builds anything, whether your colours carry meaning when colour is taken away.',
      output: 'A short test note: which statuses were confused in grey or in simulation, and what you added to fix them.',
    },
    {
      t: 3,
      points: [
        'Teams use the palette and statuses from practice 36. The test is quick and cheap: grey and a simulator replace a real user with colour-vision deficiency; they do not replace a test with real people.',
        'Bakery example, in our case: with colour only, READY and LATE were confused; adding the words READY and LATE and different icons fixed it. One change at a time shows which fix worked.',
        'The test note goes into the Interface Pack as test notes. No one is asked about their own colour vision.',
      ],
      script:
        'Three minutes with your partner. Put your status colours side by side and look at them in grey. Can you still tell them apart? Then use a colour-vision simulator. Mark every status that looks like another one. Fix it with an icon or a word, not just another colour. Change one thing at a time, and test again. Write a short note of what you found.',
      tip: 'Walk the room and help quietly with the tools: “is there a filter on your phone?”, “which two statuses look alike?”. Never ask a team to read aloud, and never ask a student about their own colour vision. Say when 1 minute remains.',
    },
  ),

  /* 38 · checklist: colour check (3 min) */
  slide7(
    4,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'Colour Check',
        subtitle: 'Four questions to ask of your palette',
        badge: { icon: 'check', label: 'Toolbox', value: '4 checks' },
      },
      items: [
        {
          icon: 'target',
          title: 'Every colour has a role',
          text: 'Neutral, main, success, warning, error: each colour does one job, always the same.',
        },
        {
          icon: 'eye',
          title: 'Every text pair is checked',
          text: 'A ratio is written for each pair: 4.5:1 normal, 3:1 large, key lines near 7:1.',
        },
        {
          icon: 'shapes',
          title: 'Colour is never alone',
          text: 'Each status also has an icon and a word or number.',
        },
        {
          icon: 'hand',
          title: 'Grey and haze survive',
          text: 'It still reads in grey, in simulation, and in the glare and dust of the place.',
        },
      ],
      footer: 'Bakery: red only for a change that needs action; READY and LATE differ by word and icon.',
    },
    {
      t: 3,
      points: [
        'Four checks to apply to the palette on paper: every colour has a role, every text pair has a ratio that passes, colour is never alone, and it holds up in grey and in the real place.',
        'The checks are fast and catch obvious gaps; they do not replace trying it with two real people, which is part of the Act 6 test.',
        'The palette, the pair ratios and the test notes go into the Interface Pack. Act 5 now places the key screen on a grid and names the choices once, as tokens.',
      ],
      script:
        'Four checks. One: every colour has one job. Two: every text pair has a ratio written, and it passes, with key lines near seven to one. Three: colour is never alone, there is always an icon and a word or number. Four: it still works in grey, in simulation, and in the glare and dust of your real place. Hold your palette next to this list and check it silently. In the next act we put the key screen on a grid.',
      tip: 'Click the items one at a time. After each, give 10 seconds of silent checking: students look at their own palette and tick or mark it. Nobody answers aloud and nobody shows anything. Say that the grid and tokens come next.',
    },
  ),
];
