import { slide8 } from '../session8Helpers';
import type { Slide8 } from '../session8Types';

/**
 * Session 8, act 3: CLICKABLE: LOW AND MID (slides 16-22, 30 minutes).
 * Minutes: 1 + 3 + 7 + 3 + 7 + 3 + 6 = 30.
 * See course/teacher/session8-plan.md. Case: course/teacher/session4-case.md ... session8-case.md (Fresh Batch).
 */
export const ACT_3_SLIDES: Slide8[] = [
  /* 16 · divider (1 min) */
  slide8(
    3,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 3,
      title: 'Clickable: Low and Mid',
      question: 'How do we make screens that people can click?',
      learn: [
        'IN: Structure Pack (which screens), Interaction Pack (what happens), Interface Pack (the grid)',
        'Frames, hotspots and links make a click-through; states make it real',
        'OUT: a low and a mid fidelity prototype of one task flow',
      ],
    },
    {
      t: 1,
      points: [
        'Act 2 gave us paper. Now the screens become clickable: first low fidelity (grey rectangles and words), then mid fidelity (real words, real sizes, reading order, states).',
        'Three packs feed this act. Structure Pack = which screens exist. Interaction Pack = what happens when people act. Interface Pack = how it looks and reads: here only its layout and sizes, not its colours yet.',
        'Fresh Batch first (lecturer-run), then each team of two uses its own project in the studio (Act 6). Nothing is built in this act: concept, demo, quiz-style clicks.',
      ],
      script:
        'Paper told us whether the flow makes sense. Now we make it clickable. Two steps. Low fidelity: grey rectangles and words, linked by clicks. Mid fidelity: real words, real sizes, a reading order and the states. We draw from our three packs. Structure Pack: which screens exist. Interaction Pack: what happens when people act. Interface Pack: how it looks and reads, but only the layout for now. Colours come last.',
      tip: 'Short slide. Announce the act and move on. Nobody answers. Teams keep their three packs in front of them, especially the list of screens and the six states.',
    },
  ),

  /* 17 · spotlight: low fidelity (3 min) */
  slide8(
    3,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Low Fidelity: Grey and Clickable',
        subtitle: 'Rectangles and words, linked by clicks',
        badge: { icon: 'pointer', label: 'Key idea', value: 'Low fidelity' },
      },
      statement:
        'A low-fidelity prototype is screens drawn as grey rectangles and plain words, where a click on the right area opens the next screen. It tests the flow, not the look.',
      points: [
        { icon: 'layers', lead: 'Screens', text: 'One grey screen for each step, from the Structure Pack.' },
        { icon: 'pointer', lead: 'Clicks', text: 'Pressing the right area opens the next screen.' },
        { icon: 'target', lead: 'Question', text: 'Can people find and press the right thing?' },
      ],
      takeaway: 'Grey on purpose: testers judge the flow, not the colours.',
    },
    {
      t: 3,
      points: [
        'Low fidelity (fidelity = how close the prototype looks and acts to the real product) means grey boxes, one plain font, words only. A click on the right area moves to the next screen. In our case: four screens for "Handle a late change" (ORDERS, NOW with the banner, NOW after the tap, NOW at Hassan).',
        'What it reveals: can people find and press the right thing, which spots get wrong taps, how many steps the task takes. What it cannot reveal: whether text is readable from 3 m, or what a colour means. Those need mid and high fidelity.',
        'Pack link: the screens come from the Structure Pack, the links between them from the Interaction Pack flow (4 steps proposed, 9 today). In our case, with 6 testers, 3 wrong taps landed on the banner because it looked pressable: a flow-and-behaviour finding that colour could have hidden.',
      ],
      script:
        'Low fidelity. Fidelity just means how close the prototype is to the real product. Low means grey rectangles and plain words. But it is clickable: pressing the right area opens the next screen. We use the screens from the Structure Pack and the steps from the Interaction Pack. What does it tell us? Whether people find and press the right thing. In our bakery case, three of six testers tapped the banner, because it looked like a button. We saw that in grey. It is grey on purpose: nobody comments on colours.',
      tip: 'Click the three points one at a time. Before each click give 5 seconds of silent thinking: "what would you want to learn from a grey version of your flow?". Nobody answers aloud. Read the takeaway last and leave it on screen.',
    },
  ),

  /* 18 · custom LinkPlayDemo (7 min) */
  slide8(
    3,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Frames, Hotspots, Links',
        subtitle: 'Press Play and click through "Handle a late change"',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'LinkPlayDemo',
    },
    {
      t: 7,
      points: [
        'Start in Edit view: four frames (screens) of "Handle a late change", with their parts as outlines (the rectangles with words), the hotspots (the areas that react to a click) in colour, and the arrows (links) between frames. Give 5 seconds of silent thinking: "which area on frame 1 must react?". Pack: Structure Pack for the frames, Interaction Pack for the links.',
        'Click "Play": the lecturer clicks "Send change" on ORDERS, then "I saw it" on NOW, and the prototype goes to the next frame. Then click outside a hotspot: it counts as a wrong click and a small marker flashes. The counter shows clicks and wrong clicks.',
        'The aha: a clickable prototype is only frames plus hotspots plus links. Click "Reset" and replay with one wrong tap on the banner to show how wrong clicks reveal a spot that looks pressable (3 of 6 testers, in our case). The demo is an illustration, not the prototype teams must produce.',
      ],
      script:
        'Here is the bakery flow as a clickable prototype. In Edit view you see the frames, which are the screens, and the parts inside them. Hotspots are the areas that react when clicked, and the arrows are the links to the next frame. Now Play. I click Send change: frame two. I click I saw it: frame three. Now I click on the banner. Nothing happens. That is a wrong click, and it is counted. In the Lab you will do exactly this with your own screens. A clickable prototype is just frames, hotspots and links.',
      tip: 'Start in Edit view and pause 5 seconds of silent thinking on "which area must react?". Then click Play and click through slowly. Do one deliberate wrong click and point at the counter. Nobody is asked to answer aloud. Say clearly: the demo is a bakery illustration, the teams build their own in Act 6.',
    },
  ),

  /* 19 · tiles: parts of a clickable prototype (3 min) */
  slide8(
    3,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'Parts of a Clickable Prototype',
        subtitle: 'Five words you will use in the Lab',
        badge: { icon: 'shapes', label: 'Vocabulary', value: 'Frame to state' },
      },
      tiles: [
        { icon: 'layers', name: 'Frame', tells: 'One screen of the prototype', when: 'NOW with the NEW banner, in our case', tag: 'Screen' },
        { icon: 'shapes', name: 'Part', tells: 'A box with words: button, text, banner, input', when: '"I saw it" button, banner "NEW: shop 14"', tag: 'Piece' },
        { icon: 'pointer', name: 'Hotspot', tells: 'An area that reacts to a click', when: 'The "Send change" button area', tag: 'Reacts' },
        { icon: 'route', name: 'Link', tells: 'The arrow from a hotspot to its target frame', when: '"Send change" leads to NOW', tag: 'Goes to' },
        { icon: 'activity', name: 'State', tells: 'A version of a frame: ready, working, done...', when: '"I saw it" turns into "Seen 03:41"', tag: 'Version' },
      ],
      takeaway: 'Frame, part, hotspot, link, state: that is all a click-through is made of.',
    },
    {
      t: 3,
      points: [
        'Frame = one screen (a Structure Pack screen). Part = a rectangle with words, such as a button, a text, an input box, a list row, a banner. Hotspot = an area that reacts to a click. Link = the arrow from a hotspot to the frame it opens. State = another version of the same frame (Interaction Pack: ready, working, done, failed, offline, empty).',
        'Example in our case: the frame NOW has the part "I saw it"; its hotspot is the button area; its link goes to NOW after the tap, where the state is "done" and the button says "Seen 03:41". Wrong click = a click outside any hotspot: the Lab counts it.',
        'In the Lab, Play runs the prototype as a tester sees it, and Test mode adds the task text, a stopwatch and the counters. Teams will meet these words in the studio, so read them slowly once.',
      ],
      script:
        'Five words and you can build a click-through. A frame is one screen. A part is a box with words in it: a button, a text, a banner. A hotspot is an area that reacts when you click it. A link is the arrow from a hotspot to the screen it opens. A state is another version of the same screen. In the bakery: the frame is NOW, the part is the button I saw it, its hotspot is the button area, its link leads to the next frame, and the state changes to done: Seen 03:41.',
      tip: 'Click the tiles one at a time. Before each click give 3 seconds of silent thinking: "what is this in your own project?". Nobody answers aloud. Read the takeaway last and tell teams that the Lab menus use these exact words.',
    },
  ),

  /* 20 · custom StatesProtoDemo (7 min) */
  slide8(
    3,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: One Frame, Six States',
        subtitle: 'Low and mid fidelity of "I saw it"',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'StatesProtoDemo',
    },
    {
      t: 7,
      points: [
        'Start in Low: the frame NOW shows rectangles and the state name only. Then click through ready, working, done, failed, offline, empty. Give 5 seconds of silent thinking before each: "what does the baker need to read here?". Pack: Interaction Pack (the six states); layout from the Interface Pack.',
        'Click the Low/Mid toggle: mid fidelity shows the real words ("I saw it", "Sending...", "Seen 03:41", "Not sent. Will try again", "Offline: plan from 03:12", "No changes right now"), real sizes from the Interface Pack scale, and a clear reading order. Still grey: no colour yet.',
        'Click "Missing state": one state is removed, and the frame shows a blank. Ask silently: "what does the user see when it is offline?" Nothing. The aha: mid fidelity is where the states of the Interaction Pack become visible, and the forgotten ones show up. Use "States table" to list what the user sees in each.',
      ],
      script:
        'One screen, the bakery board, in six states from our Interaction Pack. Ready: the big button I saw it. Working: sending, greyed. Done: Seen 03:41. Failed: not sent, will try again. Offline: plan from 03:12. Empty: no changes right now. In low fidelity we only see rectangles and a name. In mid fidelity we see the real words, the real sizes and the reading order. Now I remove one state. The board is offline and the screen is blank. That is the state a team forgot. Mid fidelity is where you find it.',
      tip: 'Click each state with 5 seconds of silent thinking on "what does the baker need to read?". Then switch to Mid. Finish with "Missing state" on offline and pause on the blank screen. Nobody answers aloud. Say clearly: mid is still grey, colour comes in Act 4.',
    },
  ),

  /* 21 · versus: low vs mid (3 min) */
  slide8(
    3,
    'concept_model',
    {
      kind: 'versus',
      heading: {
        title: 'Low or Mid Fidelity?',
        subtitle: 'What changes when words and sizes become real',
        badge: { icon: 'scale', label: 'Compare', value: 'Low vs mid' },
      },
      leftLabel: 'LOW FIDELITY',
      rightLabel: 'MID FIDELITY',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'pointer', left: 'Grey boxes and placeholder words', right: 'Real words: "I saw it", "Seen 03:41"' },
        { icon: 'eye', left: 'Every box the same size', right: 'Real sizes and a visible reading order' },
        { icon: 'activity', left: 'One happy path through the screens', right: 'States: working, failed, offline, empty' },
        { icon: 'target', left: 'Answers: can they find and press it?', right: 'Answers: can they read it, what comes first?' },
      ],
      takeaway: 'Add fidelity only when your question needs it. Neither level shows colour yet.',
    },
    {
      t: 3,
      points: [
        'Low asks "can people find and press the right thing?". It is quick to change (minutes) and wrong taps show weak spots. Mid asks "can people read it and understand it?": the real words, the real sizes from the type scale (Interface Pack) and the reading order (what is first, second, third).',
        'Mid also holds the states from the Interaction Pack, which low usually skips. In our case a mid-fidelity test with 6 testers: 6 of 6 completed, but one could not read the amount (a size issue that low fidelity cannot show).',
        'Rule: use the lowest fidelity that can answer your question. Do not jump to mid because it feels more real. And stay grey: a prototype with colour can make testers talk about taste instead of the task.',
      ],
      script:
        'Two levels side by side. Low: grey boxes, placeholder words, one happy path. It answers: can they find and press it? Mid: the real words, the real sizes, a reading order, and the states. It answers: can they read it, and what do they see first? In our bakery test, six of six completed at mid, but one person could not read the amount. Low would never have shown that. But do not rush. Use the lowest level that answers your question.',
      tip: 'Use the switch to show the left side first, then the right. Give 5 seconds of silent thinking on each row: "which side does my next question need?". Nobody answers aloud. Remind teams that the illustrative test numbers are from our case, not a rule.',
    },
  ),

  /* 22 · checklist: mid-fidelity checks (6 min) */
  slide8(
    3,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'The Mid-Fidelity Checks',
        subtitle: 'Six questions before you test',
        badge: { icon: 'check', label: 'Toolbox', value: '6 checks' },
      },
      items: [
        {
          icon: 'book',
          title: 'Real words',
          text: 'Every button and message uses the final words, not "Button 1".',
        },
        {
          icon: 'eye',
          title: 'Real sizes',
          text: 'Sizes come from your type scale; the amount is readable at the real distance.',
        },
        {
          icon: 'layers',
          title: 'Reading order',
          text: 'One first thing per screen, then second and third, as in your ranking.',
        },
        {
          icon: 'activity',
          title: 'All six states',
          text: 'Ready, working, done, failed, offline, empty each have a frame.',
        },
        {
          icon: 'grid',
          title: 'On the grid',
          text: 'Parts sit on your 12 columns, with gaps from your spacing scale.',
        },
        {
          icon: 'route',
          title: 'Every link works',
          text: 'Each hotspot leads somewhere; no dead end, no wrong click that goes unnoticed.',
        },
      ],
      footer: 'Still grey: if it works in grey, colour will help. If not, colour will only hide it.',
    },
    {
      t: 6,
      points: [
        'Real words: copy the labels from the Structure Pack (labels in Arabic and French where needed) and the messages from the Interaction Pack. Real sizes: label 32, body 40, title 50, display 63, number 78 in our case; test the amount at the reading distance (3 m).',
        'Reading order: the ranking from the Interface Pack (next batch first, NEW banner first when a change arrives). All six states: each state of "I saw it" has a frame, so an offline or empty board is never blank. On the grid: 12 columns, 8 inside and 24 between.',
        'Every link works: no dead end, and a wrong click is noticed, not ignored. These checks are the test for the studio, mid-fidelity step. Remind teams: the prototype tests flow and behaviour, not the visual design; the look is applied last. Teams of two will run these checks on their own frames in Act 6, nobody reports to the room.',
      ],
      script:
        'Six checks for a mid-fidelity prototype. Real words: the final labels, not Button one. Real sizes, from your type scale, and the amount readable from the real distance. Reading order: one first thing on each screen. All six states have a frame, so nothing is ever blank. On the grid: your twelve columns and your spacing scale. And every link works: no dead ends. Stay grey. If it works in grey, colour will help. If it does not, colour will only hide the problem.',
      tip: 'Click to tick the six checks one by one, with 5 seconds of silent thinking on each: "does my flow pass this?". Nobody answers aloud. Spend the extra time on "All six states" and "Real sizes", the two checks teams forget most. Tell teams the studio uses this list in step 3.',
    },
  ),
];
