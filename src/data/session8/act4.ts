import { slide8 } from '../session8Helpers';
import type { Slide8 } from '../session8Types';

/**
 * Session 8, act 4: HIGH FIDELITY, APPLY THE INTERFACE PACK (slides 23-30, 35 minutes).
 * Minutes: 1 + 3 + 8 + 4 + 4 + 8 + 4 + 3 = 35.
 * See course/teacher/session8-plan.md and session8-case.md (Fresh Batch: tokens, components with states, micro-animation).
 * Numbers are illustrative ("in our case"). Contrast ratios are computed live in the demo, never quoted for a named colour here.
 * No practice in this act: silent thinking and lecturer clicks only. All hands-on work is in Act 6.
 */
export const ACT_4_SLIDES: Slide8[] = [
  /* 23 · divider (1 min) */
  slide8(
    4,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 4,
      title: 'High Fidelity: Apply the Look',
      question: 'How does the Interface Pack turn grey into a product?',
      learn: [
        'IN: the Interface Pack = how it looks and reads (type scale, spacing, palette, grid)',
        'Tokens, components with states, one micro-animation and a contrast check',
        'OUT: a high-fidelity prototype in five parts, applied after the flow works',
      ],
    },
    {
      t: 1,
      points: [
        'Acts 2 and 3 used the Structure Pack (which screens exist) and the Interaction Pack (what happens when people act) to build paper, low and mid prototypes. Act 4 adds the last layer: the Interface Pack = how it looks and reads.',
        'Thread: the grey, working prototype comes in; the same prototype, styled with your own tokens, comes out. Act 5 then tests it quickly.',
        'Still concept and demo only. Teams build their own high-fidelity version in Act 6.',
      ],
      script:
        'So far our prototype is grey. It has the right screens, from the Structure Pack, and the right behaviour, from the Interaction Pack. Now we add how it looks and reads, from the Interface Pack: the type scale, the spacing and the palette you chose in Session 7. The look comes last, after the flow works. Out comes the same prototype, styled.',
      tip: 'Short slide. Ask teams to put their Interface Pack on the table: type scale, spacing, palette. Nobody answers anything.',
    },
  ),

  /* 24 · spotlight: the look comes last (3 min) */
  slide8(
    4,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'High Fidelity: The Look Last',
        subtitle: 'Apply the Interface Pack once the flow works',
        badge: { icon: 'shapes', label: 'Key idea', value: 'Look is a layer' },
      },
      statement:
        'High fidelity means the prototype looks and reads like the real product: your palette, type scale and spacing are applied. It tests readability and feel, not the flow.',
      points: [
        { icon: 'target', lead: 'After the flow', text: 'Fix screens and behaviour first. Styling a broken flow only hides it.' },
        { icon: 'layers', lead: 'From the pack', text: 'No new choices: reuse the Interface Pack exactly.' },
        { icon: 'eye', lead: 'Tests the look', text: 'Readable in glare? Do colours mean something? Does motion help?' },
      ],
      takeaway: 'In our case: the flow was tested grey. Only then did Fresh Batch add colour, size and a check.',
    },
    {
      t: 3,
      points: [
        'Concept in plain words: fidelity is how close the prototype looks and acts to the real product. High fidelity = the Interface Pack applied: palette, type scale, spacing, components, one micro-animation (a very small movement that gives feedback).',
        'Fresh Batch example: the task “Handle a late change” already works in grey. Now NOW gets the main colour #E5391C, text #222222, the type scale (32, 40, 50) and spacing (8 inside, 24 between). Nothing about the flow changes.',
        'A clickable prototype is not a visual design: it tests flow and behaviour. A prettier prototype can hide flow problems, and testers then comment on colours and forget the task. So the look is applied last. Teams of two do it in Act 6 with their own Interface Pack.',
      ],
      script:
        'High fidelity means it looks and reads like the real thing. We take the Interface Pack and apply it, no new choices. But notice the order. We did the flow first, in grey, because a pretty prototype can hide a broken flow. People comment on the colours and forget the task. So the look comes last. In our bakery, the grey flow was already tested. Only then do we add the main colour, the real sizes, the spacing. What this level can finally tell us is whether it reads in the glare and whether the colours mean something.',
      tip: 'Read the statement, then click the three points one at a time. Before each click give 5 seconds of silent thinking: “what is in my Interface Pack that I have not used yet?”. Nobody answers aloud. Say: the bakery is the example; each team does its own project in Act 6.',
    },
  ),

  /* 25 · custom TokenApplyDemo (8 min) */
  slide8(
    4,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: One Click Applies the Look',
        subtitle: 'Grey prototype in, styled prototype out, contrast checked',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'TokenApplyDemo',
    },
    {
      t: 8,
      points: [
        'Pack drawn on: Interface Pack (how it looks and reads). The grey NOW screen (three oven cards, the NEW banner, “I saw it”) comes from the Structure Pack and Interaction Pack; the demo adds the look on top.',
        'A token is a named choice stored once: “color-main”, “size-body”, “space-between”. Change the token and every part that uses it changes. “Apply all” restyles the screen; “Only type”, “Only colour” and “Only spacing” show what each family changes; Before/After and the side-by-side show the difference.',
        'The contrast table lists every text and background pair with its ratio, computed live with the WCAG formula (pass chips for 4.5 and 3). Read the numbers on screen, never quote them from memory. “Flour haze” lowers them. The aha: the look is a layer of tokens applied last; with good tokens, one click restyles everything.',
      ],
      script:
        'Here is our grey prototype, the same screen we tested. Now the Interface Pack. A token is a named choice, written once: this colour is the main colour, this size is the body size, this gap is the space between. I click Apply all. One click and the whole screen takes the look. Let me undo and show it in pieces: only type, then only colour, then only spacing. Each family changes something different. Look at the table: every text and background pair has a number. The computer works it out. Some pass, some fail. Now flour haze, like our hall at three in the morning: the numbers drop. So we check before we trust the look.',
      tip: 'Click “Apply all” first. Before clicking Undo, give 5 seconds of silent thinking: “what changed?”. Then click Only type, Only colour, Only spacing one at a time. Finish with the Before/After toggle, the contrast table and “Flour haze”. Say “illustrative bakery effect” for the haze. Nobody answers aloud.',
    },
  ),

  /* 26 · flipcards: components with states (4 min) */
  slide8(
    4,
    'concept_model',
    {
      kind: 'flipcards',
      heading: {
        title: 'Components With States',
        subtitle: 'Each part of the screen has more than one look',
        badge: { icon: 'shapes', label: 'Toolbox', value: '5 components' },
      },
      cards: [
        {
          icon: 'pointer',
          term: 'Button',
          front: 'Ready, pressed, disabled, done',
          back: 'One button has several looks, one for each state. The look tells the user what is possible now.',
          example: '“I saw it” becomes green “Seen 03:41”.',
        },
        {
          icon: 'layers',
          term: 'Card',
          front: 'A box that groups one thing',
          back: 'A card holds everything about one thing, with the same inside spacing every time.',
          example: 'An oven card: name, next batch, status.',
        },
        {
          icon: 'check',
          term: 'Chip',
          front: 'A small status label',
          back: 'A chip shows a status in a few words. Colour is never alone: an icon and a word always come with it.',
          example: 'READY, BAKING, LATE, CHANGE.',
        },
        {
          icon: 'alert',
          term: 'Banner',
          front: 'A message that must be seen',
          back: 'A banner sits on top, in a strong colour. It stays until the user acts on it.',
          example: 'NEW: shop 14, Baguette +60.',
        },
        {
          icon: 'hand',
          term: 'Input',
          front: 'Where the user gives a value',
          back: 'An input shows its limits and its error state. A stepper avoids typing mistakes.',
          example: 'The amount stepper: step 10, max 500.',
        },
      ],
      takeaway: 'Design a component once, with all its states, and reuse it on every screen.',
    },
    {
      t: 4,
      points: [
        'Pack drawn on: Interface Pack for the look, Interaction Pack for the states (ready, working, done, failed, offline, empty). A component is a reusable part of the screen; its states are its different looks.',
        'Five Fresh Batch components: button (ready, pressed, disabled, done), card (oven card), chip (status), banner (NEW), input (stepper with max 500, step 10). Each one uses tokens, so a change of token changes every use.',
        'Link to Act 3: states were first shown as grey variants. In high fidelity each state also gets its colour, icon and word. Nobody has to learn what the colour means, because the word says it.',
      ],
      script:
        'Five components, each with more than one look. A button: ready, pressed, disabled, done. Our I saw it button turns into green Seen with a time. A card groups one thing: an oven card. A chip is a small status label, always an icon and a word with the colour. A banner is the message that must be seen: the NEW change on top. An input gives a value: our amount stepper, with a step of ten and a maximum of five hundred. Build each once, with every state, and reuse it. Think silently: which of these five does my own project need?',
      tip: 'Flip the five cards in order. Before each flip give 5 seconds of silent thinking: “which states does this component have?”. Nobody answers aloud. Remind teams that the states come from their Interaction Pack.',
    },
  ),

  /* 27 · versus: plain vs applied (4 min) */
  slide8(
    4,
    'comparison_think',
    {
      kind: 'versus',
      heading: {
        title: 'Plain or Applied?',
        subtitle: 'What the look adds and what it can hide',
        badge: { icon: 'scale', label: 'Compare', value: 'Plain vs applied' },
      },
      leftLabel: 'PLAIN (LOW OR MID)',
      rightLabel: 'APPLIED (HIGH)',
      leftTone: 'warn',
      rightTone: 'good',
      rows: [
        { icon: 'eye', left: 'Cannot show contrast or colour meaning', right: 'Shows contrast in glare and what each colour means' },
        { icon: 'target', left: 'Testers look at flow and wording', right: 'Testers may talk about colours and forget the task' },
        { icon: 'users', left: 'Easy to change; no one is attached', right: 'Polish makes people reluctant to change it' },
        { icon: 'clock', left: 'Minutes to rebuild', right: 'Hours to build and fix' },
      ],
      takeaway: 'High fidelity adds the feel, and it can hide a weak flow. Prove the flow first.',
    },
    {
      t: 4,
      points: [
        'Both columns are the same prototype; only the look differs. The right column adds feel and readability checks, and also adds risks.',
        'Fresh Batch example, in our case: in grey, 3 wrong taps showed the banner looked pressable. In high fidelity, a baker thought the green Seen button was still pressable: a state problem only the styled version revealed.',
        'Rule from this session: use the lowest fidelity that can answer your question. If the question is about the flow, paper or grey is enough; if it is about glare, colour or motion, high fidelity is needed.',
      ],
      script:
        'Same prototype, two looks. In grey, people look at the flow and the words, and it is easy to change. In high fidelity we can see contrast and what the colours mean. But testers start talking about the colours and forget the task, and a polished screen is hard to change, because someone has worked hours on it. In our bakery the grey version found that the banner looked pressable. The high version found that a baker thought the green Seen button was still pressable. Different questions, different level. Use the lowest one that answers your question.',
      tip: 'Show the left side first and give 5 seconds of silent thinking: “what can I not learn from grey?”. Then switch to the right side and read the four rows. Nobody answers aloud.',
    },
  ),

  /* 28 · custom MicroAnimationDemo (8 min) */
  slide8(
    4,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: One Useful Micro-Animation',
        subtitle: '“I saw it” turns into green “Seen 03:41”',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer runs it' },
      },
      component: 'MicroAnimationDemo',
    },
    {
      t: 8,
      points: [
        'Pack drawn on: Interface Pack (the look of the done state, with its duration) and Interaction Pack (feedback within 0.1 s / 1 s / 10 s). A micro-animation is a very short movement or change that tells the user what just happened.',
        'Purpose first: give feedback, show where something went, or show a change of state; never decoration. Durations: about 100-200 ms for small feedback, 200-500 ms for movement, never above 1 s for routine feedback. Easing: ease-out for things that appear (fast start, soft stop), ease-in for things that leave.',
        'Three presets: None, Quick check (about 200 ms), Long and bouncy (about 1.5 s). The baker counter shows extra taps in the long version: after about 1 s without a change he taps again. “Reduced motion” replaces movement by a simple change. The aha: the animation is feedback, short and useful; long or decorative animation makes people wait and tap twice.',
      ],
      script:
        'One animation, one job. The baker taps I saw it, and the button must tell him: I got it. Here is None: the button just changes. Here is a quick check, about two tenths of a second: the button turns green and a check is drawn. He sees it, he moves on. Now the long and bouncy one, one and a half seconds. Watch the baker counter: after about a second with no change, he taps again. The animation made him doubt. So: short, ease-out, with a purpose. And for people who ask their device to reduce motion, we replace the movement by a simple change of colour and word.',
      tip: 'Click “None”, then “Quick check (200 ms)”, then “Long and bouncy (1.5 s)”, pressing Play each time. Before the long one give 5 seconds of silent thinking: “what will the baker do?”. Then change Duration, Easing, and switch Reduced motion on. Say “in our case” and “simulated” for the baker counter. Nobody answers aloud.',
    },
  ),

  /* 29 · tiles: five parts (4 min) */
  slide8(
    4,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'High Fidelity in Five Parts',
        subtitle: 'What you apply, and what it comes from',
        badge: { icon: 'shapes', label: 'Parts', value: '5 parts' },
      },
      tiles: [
        {
          icon: 'book',
          name: 'Tokens',
          tells: 'Named choices: colour, size, spacing',
          when: 'Written once, used everywhere. From the Interface Pack.',
          tag: 'Values',
        },
        {
          icon: 'layers',
          name: 'Components',
          tells: 'Button, card, chip, banner, input',
          when: 'Each built once from tokens and reused on every screen.',
          tag: 'Parts',
        },
        {
          icon: 'target',
          name: 'States',
          tells: 'Ready, working, done, failed, offline, empty',
          when: 'Each state has its look, icon and word. From the Interaction Pack.',
          tag: 'Looks',
        },
        {
          icon: 'activity',
          name: 'Motion',
          tells: 'One micro-animation with a purpose',
          when: 'Feedback in about 200 ms, ease-out. Reduced motion respected.',
          tag: 'Feedback',
        },
        {
          icon: 'eye',
          name: 'Contrast',
          tells: 'Every text pair checked',
          when: '4.5:1 normal, 3:1 large, key lines near 7:1.',
          tag: 'Readable',
        },
      ],
      takeaway: 'Same screens as before. Only the look is added, and every part is checked.',
    },
    {
      t: 4,
      points: [
        'Five parts of a high-fidelity prototype: tokens, components, states, motion, contrast. Tokens and contrast come from the Interface Pack, states from the Interaction Pack, the screens themselves from the Structure Pack.',
        'Fresh Batch example, in our case: tokens (main #E5391C, text #222222, label 32, body 40, 8 inside, 24 between), five components, the six states of “I saw it”, one micro-animation (quick check, about 200 ms), and a ratio for every text pair.',
        'This is the order used in Act 6 step 4: apply the tokens, check the components and states, add one animation, run the contrast check, take a before/after screenshot.',
      ],
      script:
        'High fidelity in five parts. Tokens: the named choices from your Interface Pack. Components: button, card, chip, banner, input, built once from tokens. States: the six looks of I saw it, from your Interaction Pack. Motion: one animation, with a purpose. Contrast: every text pair checked with a number. Notice that nothing here is a new decision. The screens come from the Structure Pack, the states from the Interaction Pack, the look from the Interface Pack. Think silently: which of the five parts is weakest in your own project?',
      tip: 'Click the five tiles one at a time. Before each click give 5 seconds of silent thinking: “do I already have this in my packs?”. Nobody answers aloud. Remind teams that Act 6 step 4 follows this order.',
    },
  ),

  /* 30 · checklist: high-fidelity checks (3 min) */
  slide8(
    4,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'High-Fidelity Checks',
        subtitle: 'Four questions to ask of your styled prototype',
        badge: { icon: 'check', label: 'Toolbox', value: '4 checks' },
      },
      items: [
        {
          icon: 'target',
          title: 'The flow was proved first',
          text: 'Paper, low or mid fidelity already worked before any colour was added.',
        },
        {
          icon: 'layers',
          title: 'Only tokens and components',
          text: 'Every colour, size and gap comes from your Interface Pack. No new values.',
        },
        {
          icon: 'eye',
          title: 'Every state and pair is checked',
          text: 'Each state has icon and word; each text pair has a ratio that passes.',
        },
        {
          icon: 'activity',
          title: 'Motion helps, then stops',
          text: 'One animation, about 200 ms, with a purpose, and it is off for reduced motion.',
        },
      ],
      footer: 'Bakery: green Seen has a check and a word; the animation is a quick check; nothing blinks.',
    },
    {
      t: 3,
      points: [
        'Four checks to apply to the styled prototype: the flow was proved first, only tokens and components are used, every state and text pair is checked, motion helps and stops.',
        'The checks are fast and catch obvious gaps. They do not replace trying the prototype with real people, which is Act 5 and the Act 6 test.',
        'The styled screens, the tokens used and the before/after go into the Prototype Pack. Act 5 now shows how to test it quickly, with a task and numbers.',
      ],
      script:
        'Four checks. One: the flow was proved first, in paper or grey. Two: only your tokens and components, no new values. Three: every state has its icon and word, and every text pair has a ratio that passes. Four: one animation, short, with a purpose, and off when the device asks for reduced motion. Hold your own Interface Pack next to this list and check it silently. In the next act we test the prototype with a task.',
      tip: 'Click the items one at a time. After each, give 10 seconds of silent checking: students think about their own Interface Pack. Nobody answers aloud and nobody shows anything. Say that testing comes next.',
    },
  ),
];
