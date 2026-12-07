import { slide8 } from '../session8Helpers';
import type { Slide8 } from '../session8Types';

/**
 * Session 8, act 2: FIDELITY AND PAPER (slides 9-15, 30 minutes).
 * Minutes: 1 + 3 + 7 + 3 + 3 + 8 + 5 = 30.
 * Feeds from: Structure Pack (which screens exist) + Interaction Pack (what happens when people act).
 * See course/teacher/session8-plan.md, session8-case.md and session4-case.md (Fresh Batch).
 */
export const ACT_2_SLIDES: Slide8[] = [
  /* 9 · divider (1 min) */
  slide8(
    2,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 2,
      title: 'Fidelity and Paper',
      question: 'What is the cheapest version that can answer your question?',
      learn: [
        'IN: Structure Pack (which screens exist) and Interaction Pack (what happens when people act)',
        'Four fidelities, from paper to polished, and paper tests with a person acting as the computer',
        'OUT: your question, the lowest fidelity that answers it, and the rules for a paper test',
      ],
    },
    {
      t: 1,
      points: [
        'Act 1 ended with your task flow, its three to five screens and the states and layout you take from your three packs.',
        'Act 2 asks how finished a prototype must be. Fidelity means how close to the real product it looks and behaves. Low fidelity is rough, high fidelity is polished.',
        'Thread: Structure Pack (which screens exist) and Interaction Pack (what happens when people act) in, a choice of fidelity and a paper test out. Interface Pack (how it looks and reads) waits for Act 4.',
      ],
      script:
        'In Act 1 you picked one task flow and listed its screens. Now a practical question: how finished must your prototype be before you show it to someone? The answer is almost always: less than you think. In this act we meet four levels of fidelity, from paper to polished, and we learn the cheapest one: paper, with a classmate playing the computer. You leave with a rule: use the lowest level that answers your question.',
      tip: 'Short slide. Announce the act. Ask teams to keep the list of screens from Act 1 in front of them. Nobody answers anything.',
    },
  ),

  /* 10 · spotlight: a prototype is a question (3 min) */
  slide8(
    2,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'A Prototype Is a Question',
        subtitle: 'Something people can try, built to be changed',
        badge: { icon: 'flask', label: 'Key idea', value: 'Prototype' },
      },
      statement:
        'A prototype is a rough version of your idea that people can try. It is not a small product: it is a question you ask, and the answer tells you what to change.',
      points: [
        { icon: 'target', lead: 'One question', text: 'Can a baker find and press "I saw it" in 10 seconds?' },
        { icon: 'clock', lead: 'Test early', text: 'A problem found on paper costs minutes, not days.' },
        { icon: 'hand', lead: 'Cheap to throw away', text: 'The less you build, the easier it is to change your mind.' },
      ],
      takeaway: 'Build only what the question needs; the answer is worth more than the prototype.',
    },
    {
      t: 3,
      points: [
        'Prototype in plain words: a rough, partly working version of an idea, made so people can try it before it is built for real. Its job is to answer a question, not to impress anyone.',
        'Fresh Batch example first: the question is "when a late change arrives at 03:20, does a baker find it and tap I saw it within 10 seconds, with no wrong tap?". That is a Structure Pack question (is the screen there) and an Interaction Pack question (what happens on the tap).',
        'Then the team thinks of its own flow: which single question would you most like a stranger to answer by trying it? Early and cheap tests mean a wrong idea is dropped after minutes, before anyone has grown attached to it.',
      ],
      script:
        'A prototype is not a small version of the product. It is a question you can ask people. For the bakery the question is: a change arrives at twenty past three, can a baker find it and tap I saw it in ten seconds without a wrong tap? To answer it we do not need ovens, a database or colours. We need screens people can try. The earlier you ask, the cheaper the answer. A wrong idea found on paper costs minutes.',
      tip: 'Read the statement, then click the three points one at a time. Before each click give 5 seconds of silent thinking (“what is my own question?”). Nobody answers aloud. Stress: a prototype is a question, not a product.',
    },
  ),

  /* 11 · custom FidelityLadderDemo (7 min) */
  slide8(
    2,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: One Screen, Four Fidelities',
        subtitle: 'Paper, low, mid and high: what each can reveal',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'FidelityLadderDemo',
    },
    {
      t: 7,
      points: [
        'The same NOW screen with the change banner "NEW: shop 14, Baguette +60", drawn four ways: Paper (hand-drawn cards), Low (grey rectangles and words), Mid (real words and sizes, still grey), High (the Interface Pack applied). Pack link: Structure Pack gives the screen, Interaction Pack gives the banner and the button.',
        'A ladder control shows one level at a time with "Can reveal", "Cannot reveal" and the cost (minutes, then hours). First the silent think: "which level do I need to ask: is the amount readable from 3 m?". Then the answer chip reveals: Mid, because only real sizes show readability. "Compare all" puts the four side by side.',
        'The aha: use the lowest fidelity that can answer your question. Paper cannot tell you about reading distance; high fidelity costs hours and can hide the real problem.',
      ],
      script:
        'Here is one screen, the NOW screen with the change banner, at four levels. Paper: hand-drawn, it takes minutes. It tells us if the flow and the words make sense. Low: grey rectangles and words you can click. It tells us if people find the right button. Mid: real words and real sizes. It tells us if the amount can be read. High: the full look, with colours. It tells us about contrast and feel, but it takes hours. Think silently: to ask whether the amount is readable from three metres, which level do you need? Mid. Use the lowest level that answers the question.',
      tip: 'Click Paper, Low, Mid, High in turn, reading the “Can reveal” and “Cannot reveal” panels. Before the question chip give 10 seconds of silent thinking on paper, then click it. Finish with “Compare all”. No question to the room. Numbers are illustrative: say “in our case”.',
    },
  ),

  /* 12 · flipcards: four fidelities (3 min) */
  slide8(
    2,
    'concept_model',
    {
      kind: 'flipcards',
      heading: {
        title: 'Four Fidelities',
        subtitle: 'Paper, low, mid and high: what each is for',
        badge: { icon: 'layers', label: 'Fidelity', value: '4 levels' },
      },
      cards: [
        {
          icon: 'book',
          term: 'Paper',
          front: 'Hand-drawn cards and a person who swaps them',
          back: 'Tests the flow, the order of screens and the words. It cannot show timing, reading distance or tap accuracy.',
          example: 'Fresh Batch: 2 of 6 confused by card order.',
        },
        {
          icon: 'grid',
          term: 'Low',
          front: 'Grey rectangles and words, clickable',
          back: 'Tests whether people find and press the right thing, and how many steps it takes. It cannot show if text is readable.',
          example: 'Fresh Batch: 3 wrong taps on the banner.',
        },
        {
          icon: 'list',
          term: 'Mid',
          front: 'Real words and sizes, reading order, states',
          back: 'Tests readability, what is seen first and whether states are understood. Still grey, so colour is not tested.',
          example: 'Fresh Batch: one baker cannot read the amount.',
        },
        {
          icon: 'eye',
          term: 'High',
          front: 'The Interface Pack applied, one micro-animation',
          back: 'Tests contrast in glare, colour roles and how it feels. It costs hours, and testers may comment only on colours.',
          example: 'Fresh Batch: green Seen looks pressable.',
        },
      ],
      takeaway: 'Move up one level only when the lower one cannot answer your question.',
    },
    {
      t: 3,
      points: [
        'Paper: hand-drawn cards, a person swaps them; minutes to make. Low: grey rectangles and words that can be clicked. Mid: real words, real sizes, reading order and states, still grey. High: the Interface Pack applied (palette, type scale, spacing, components, one micro-animation).',
        'Each level answers different questions and misses others. Define as you go: a state is a version of a screen (ready, working, done, failed, offline, empty); contrast is the difference in lightness between text and its background.',
        'Illustrative results from the case, 6 testers (in our case): paper 6 of 6 complete, 2 confused by card order; low 5 of 6, 3 wrong taps on the banner; mid 6 of 6, one cannot read the amount; high 6 of 6, one thinks the green Seen button is still pressable. Teams will pick their own level in Act 6.',
      ],
      script:
        'Four cards. Paper: hand-drawn, a person swaps the cards. It finds flow and wording problems. Low: grey boxes and words you can click. It finds where people tap wrongly. Mid: real words and real sizes, still grey. It finds readability and state problems. High: the finished look with colours. It finds contrast and feel, but it is expensive. In our bakery test each level found a different problem. None found everything.',
      tip: 'Flip the four cards in order. Before each flip give 5 seconds of silent thinking (“what could this level miss?”). Nobody answers aloud. Say clearly that the results are the case’s illustration, not real data.',
    },
  ),

  /* 13 · versus: polish too early vs test early (3 min) */
  slide8(
    2,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'Polish Early or Test Early?',
        subtitle: 'Where the first hours of a team go',
        badge: { icon: 'scale', label: 'Compare', value: 'Order' },
      },
      leftLabel: 'POLISH TOO EARLY',
      rightLabel: 'TEST EARLY',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'clock', left: 'Hours spent on colours and icons', right: 'Minutes spent on paper cards' },
        { icon: 'eye', left: 'Testers talk about the look', right: 'Testers try the task, and you watch' },
        { icon: 'hand', left: 'Nobody dares to change a pretty screen', right: 'A card is thrown away without regret' },
        { icon: 'alert', left: 'A flow problem hides behind polish', right: 'A flow problem shows up on the first try' },
      ],
      takeaway: 'A prettier prototype can hide a broken flow: test the flow first, polish last.',
    },
    {
      t: 3,
      points: [
        'Left: the team opens a design tool and spends hours on palette, icons and spacing before anyone has tried the flow. Right: the team draws cards in 10 minutes and watches one person try the task.',
        'Why polish hides problems: testers comment on colours and fonts, and people hesitate to criticise something that looks finished. A rough card invites honest changes. A clickable prototype tests flow and behaviour, not the look; the look is applied last.',
        'Fresh Batch example: the paper test found that two bakers were confused by the order of the cards, before any colour existed. Teams will think of the one decision they might polish too early in their own project.',
      ],
      script:
        'Left: polish too early. Hours go into colours and icons. Testers say: nice colours. Nobody wants to change something that looks finished. And a problem in the flow hides behind the polish. Right: test early. Ten minutes of paper cards. A tester tries the task, you watch. A card costs nothing to throw away. In the bakery, the paper test found a card-order problem before any colour was chosen. A prettier prototype can hide a broken flow, so polish comes last.',
      tip: 'Click the switch to move from the left column to the right. Before each switch give 5 seconds of silent thinking (“what would I polish too early?”). Do not ask anyone to answer aloud. Insist: the look is applied last.',
    },
  ),

  /* 14 · custom PaperRunDemo (8 min) */
  slide8(
    2,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: A Paper Test, Run Live',
        subtitle: 'Four cards, a person as the computer, a tester',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'PaperRunDemo',
    },
    {
      t: 8,
      points: [
        'Four paper cards are the four screens of "Handle a late change" (Structure Pack: which screens exist; Interaction Pack: what happens on each tap). Three roles: USER (Salma, floury hands), COMPUTER (swaps the cards), OBSERVER (notes hesitations in a list that fills).',
        '"Next step" advances: the facilitator reads the task ("A change just arrived. Find out what it is and tell the board you saw it."), Salma points at "I saw it" on card 2, the computer swaps to card 3, the observer writes "hesitated 4 s on the banner". First the silent think: "what would the computer do if the tester taps something that does not exist?".',
        'The "Wizard of Oz" toggle shows the computer secretly playing the system: the "4 of 4 seen" message is written on a sticky note before any software exists. The aha: you can test a flow with paper and a person before anything is built. Results are illustrative: in our case 6 of 6 complete.',
      ],
      script:
        'A paper test. Here are four cards, the four screens of the late change. Three roles. The user, Salma, does the task. The computer is a teammate who swaps the cards. The observer writes down where Salma hesitates. I read the task: a change just arrived, find out what it is and tell the board you saw it. Salma points at I saw it. The computer shows card three. The observer notes: four seconds of hesitation on the banner. Wizard of Oz means a person secretly plays the system, here with a sticky note: four of four seen. Nothing is built, and we already learned something.',
      tip: 'Click “Next step” once per beat, pausing 5 seconds of silent thinking before the first step and before “Wizard of Oz” (“what would the computer do on a wrong tap?”). Do not ask the room. Use “Back” if someone looks lost. Say the results are illustrative.',
    },
  ),

  /* 15 · checklist: paper prototype rules (5 min) */
  slide8(
    2,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'Paper Prototype Rules',
        subtitle: 'Five rules for a paper test in the team',
        badge: { icon: 'check', label: 'Toolbox', value: '5 rules' },
      },
      items: [
        {
          icon: 'target',
          title: 'One task, one script',
          text: 'Write the task in plain words; read it out the same way every time.',
        },
        {
          icon: 'users',
          title: 'Three roles',
          text: 'User does the task, computer swaps cards, observer writes. Teams of two share them.',
        },
        {
          icon: 'hand',
          title: 'Say nothing that helps',
          text: 'No hints. If stuck, ask only "What would you do next?".',
        },
        {
          icon: 'eye',
          title: 'Note hesitations, not opinions',
          text: 'Write where, and for how long. Ask the tester to think aloud if willing.',
        },
        {
          icon: 'timer',
          title: 'Stop at 5 minutes, keep the cards',
          text: 'Photograph the cards and notes: they go in your Prototype Pack.',
        },
      ],
      footer: 'Think-aloud: the tester says out loud what they are looking at and thinking.',
    },
    {
      t: 5,
      points: [
        'One task, one script: the task is a single short sentence that gives no hint. Three roles: user, computer, observer. In a team of two, one person plays computer and observer and the partner is the user, or ask a classmate. The facilitator reads the script.',
        'Say nothing that helps: no pointing, no explaining. Note hesitations, not opinions: write "hesitated 4 s on the banner", not "I think the banner is bad". Think-aloud means the tester says what they see and think while doing the task.',
        'Stop at 5 minutes and keep everything: paper screens go in the Prototype Pack, which is the homework hand-over to Session 9. Fresh Batch example first (Salma, 3 m away, floury hands); each team then applies the rules to its own flow in Act 6. Pack link: the cards come from the Structure Pack and the Interaction Pack.',
      ],
      script:
        'Five rules for a paper test. One: one task, written in plain words, read the same way each time. Two: three roles, user, computer and observer. Three: say nothing that helps. If the tester is stuck, ask only: what would you do next? Four: write down where the tester hesitates, not what you think of it. If they are willing, ask them to think aloud: say what they see and think. Five: stop at five minutes and keep the cards. You will photograph them. They go into your Prototype Pack. In Act 6 you will run this on your own flow.',
      tip: 'Click the five items one at a time, with 5 seconds of silent thinking before each (“which rule is hardest for me?”). Nobody answers aloud. Remind: this is concept only; the hands-on paper test is in Act 6. Close the act with: lowest fidelity that answers the question.',
    },
  ),
];
