import { slide8 } from '../session8Helpers';
import type { Slide8 } from '../session8Types';

/**
 * SESSION 8 · ACT 5 · TEST IT QUICKLY (15 min), slides 31-35 of the plan.
 * Minutes per slide: 1 + 3 + 6 + 3 + 2 = 15.
 * Case numbers (Salma, 10 s, three testers) are "in our case" and illustrative.
 */
export const ACT_5_SLIDES: Slide8[] = [
  // 31 · divider (1 min)
  slide8(
    5,
    'concept_model',
    {
      kind: 'divider',
      actNumber: 5,
      title: 'Test It Quickly',
      question: 'How do we learn from a prototype in ten minutes?',
      learn: [
        'IN: Interaction Pack = what happens when people act',
        'IN: Structure Pack screens and Interface Pack look, as built',
        'OUT: a task script, numbers and a short problem list',
      ],
    },
    {
      t: 1,
      points: [
        'This act feeds mainly from the Interaction Pack (what happens when people act): the task flow becomes the task people try. The Structure Pack tells which screens they meet; the Interface Pack decides how the screens look and read, once we reach high fidelity.',
        'Acts 2 to 4 built the same prototype at four fidelities. Act 5 answers: how do we find out whether it works? With a quick test inside the team.',
        'Fresh Batch example first (lecturer-run), then each team of two tests its own prototype in Act 6.',
      ],
      script:
        'You now know how to build a prototype at four levels. But a prototype is only useful if you ask it a question. This short act is about asking quickly: one task, a few numbers, a short list of problems. It draws on your Interaction Pack, which holds the task flow. We do the bakery first, then you test your own prototype in the studio.',
      tip: 'Short slide. Read the three bullets. Nobody answers anything here.',
    },
  ),

  // 32 · spotlight: test with a task (3 min)
  slide8(
    5,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Test With a Task, Not an Opinion',
        subtitle: 'Watch what people do, not what they say',
        badge: { icon: 'target', label: 'Key idea', value: 'Task test' },
      },
      statement:
        'Do not ask "do you like it?". Give one task in plain words, stay silent, and watch what the person does.',
      points: [
        { icon: 'target', lead: 'One task', text: 'A short goal in plain words, with no hint about which button to press.' },
        { icon: 'gauge', lead: 'Numbers', text: 'Did they finish, how long it took, how many wrong taps.' },
        { icon: 'eye', lead: 'Watch, do not help', text: 'Note where they hesitate. Ask only: "What would you do next?"' },
      ],
      takeaway: 'In our case: "A change just arrived. Find out what it is and tell the board you saw it."',
    },
    {
      t: 3,
      points: [
        'Opinions are cheap and unreliable: people say "looks nice" and then cannot find the button. A task shows behaviour. The Interaction Pack gives the task: the flow "Handle a late change" (4 steps in the proposed version).',
        'Plain words first. A task script is one short sentence that gives the goal and never names a button. Success means the person finished without help. Time on task is the seconds from start to finish. A wrong tap is a tap outside any button that does something (a hotspot).',
        'Fresh Batch, in our case: the tester is Salma, floury hands, 3 m from the screen. Script: "A change just arrived. Find out what it is and tell the board you saw it." Success: tapped "I saw it" within 10 seconds with no wrong tap.',
        'Observation without helping: if the tester is stuck, ask only "What would you do next?". Optional: ask them to think aloud, which means saying what they are thinking while they act. Note hesitations, not opinions.',
        'Rule of thumb, attributed to Nielsen: around five people find most problems of a small prototype. In class each team tests with 2 classmates; for homework with 2 real people. More people later (Session 9).',
        'For the team project: use the one task flow chosen in Act 1 and write its task script in one sentence.',
      ],
      script:
        'The weakest way to test is to ask "do you like it?". People are polite. The strong way is a task. One sentence, plain words, no hint about the button. Then you watch, and you count: did they finish, how long did it take, how many wrong taps. In the bakery, Salma stands three metres away with floury hands and hears: a change just arrived, find out what it is and tell the board you saw it. We do not help her. If she is stuck, we only ask: what would you do next? We note where she hesitated. That is the whole method.',
      tip: 'Read the statement. Click the three points one at a time; before each, give 5 seconds of silent thinking ("what would I count here?"). Nobody answers aloud. Say clearly: Salma and the bakery are our example; teams write their own task script in the studio.',
    },
  ),

  // 33 · custom TestSheetDemo (6 min)
  slide8(
    5,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: One Task, Numbers, Problems',
        subtitle: 'A quick test sheet for the late change',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer-run' },
      },
      component: 'TestSheetDemo',
    },
    {
      t: 6,
      points: [
        'The scene (illustration, not the sheet teams must produce): a quick-test sheet for the task "A change just arrived. Find out what it is and tell the board you saw it." Three tester columns, a stopwatch, a click counter and a wrong-click counter. It draws from the Interaction Pack (the task) and tests the prototype built from the Structure and Interface Packs.',
        'Click Start, let a few seconds pass, click Stop: the time is recorded for the tester. Then add clicks and wrong clicks. In our case (illustrative numbers): three testers, all three finish, with times near 8 to 12 seconds and a few wrong taps on the banner.',
        'The problem list: click the suggested observations (hesitated at the banner, tapped the banner, could not read the amount, thought "Seen" was still pressable). Each problem gets a severity chip, 0 none, 1 cosmetic, 2 minor, 3 major, 4 blocker, a simple scale used here "in our case".',
        'Summary line: tested 3, completed 3 of 3, median time, top problem. Read it aloud once. Three testers is a small sample: it points to problems, it does not prove anything (Session 9 adds proper scores).',
        'Aha: a test is a task plus a few numbers plus a short problem list ordered by severity. Fix the highest severity first.',
        'Teams run the same kind of test in Act 6, step 3 (with a classmate) and for homework with 2 real people.',
      ],
      script:
        'Here is a test sheet for the bakery task. Three testers, one column each. Think for a moment: what would you measure? I start the stopwatch, the tester does the task, I stop it. I count the clicks and the wrong clicks. Now the problems. I click what I saw: she hesitated at the banner, she tapped the banner, she could not read the amount, she thought the green button was still pressable. Each gets a severity from zero to four. Four is a blocker, zero is nothing. At the bottom, one line: tested three, completed three of three, the middle time, the top problem. The numbers are illustrative. The lesson is real: a task, a few numbers, a short list by severity.',
      tip: 'Click Start, wait 5 seconds of silent thinking ("what would I count?"), click Stop. Then add clicks and wrong clicks, click two or three observations and give each a severity chip. Read the summary line aloud. Say the numbers are illustrative. Nobody speaks to the room.',
    },
  ),

  // 34 · flipcards: what each fidelity can reveal (3 min)
  slide8(
    5,
    'comparison_think',
    {
      kind: 'flipcards',
      heading: {
        title: 'What Each Fidelity Can Reveal',
        subtitle: 'Paper, low, mid and high answer different questions',
        badge: { icon: 'layers', label: 'Click a card', value: '4 fidelities' },
      },
      cards: [
        {
          icon: 'book',
          term: 'Paper',
          front: 'What can a test on paper show?',
          back: 'Whether the flow is right, the screens are in the right order, and the words are understood. It cannot show timing or reading distance.',
          example: '2 of 6 confused by the order of the cards.',
        },
        {
          icon: 'grid',
          term: 'Low',
          front: 'What can grey clickable boxes show?',
          back: 'Whether people find and press the right thing, and how many steps it takes. It cannot show whether the text is readable from 3 m.',
          example: '3 wrong taps: the banner looked pressable.',
        },
        {
          icon: 'eye',
          term: 'Mid',
          front: 'What do real words and sizes add?',
          back: 'Readability, what is seen first, whether states are understood, and the wording of labels. Colour problems still stay hidden.',
          example: 'One tester cannot read the amount.',
        },
        {
          icon: 'shapes',
          term: 'High',
          front: 'What does the full look add?',
          back: 'Contrast in glare, colour roles, and motion that helps or distracts. Risk: people comment on colours and forget the task.',
          example: 'A baker thinks green "Seen" is still pressable.',
        },
      ],
      takeaway: 'Use the lowest fidelity that can answer your question. Add fidelity only when the question needs it.',
    },
    {
      t: 3,
      points: [
        'The same task can be run at each fidelity, but each level can only reveal some problems. This links back to Act 2: a prototype is a question, and the fidelity must match the question.',
        'Fresh Batch, in our case, six testers per level (illustrative): paper, 6 of 6 complete, 2 confused by the order of the cards (a flow problem found for free); low, 5 of 6 complete, 3 wrong taps on the banner (it looked pressable); mid, 6 of 6 complete, but one cannot read the amount (a size problem); high, 6 of 6 complete, but one baker thinks the green "Seen" button is still pressable (a state problem).',
        'Which pack feeds which finding: flow and order come from the Structure and Interaction Packs; readability, contrast and motion come from the Interface Pack, so they can only be tested once that pack is applied.',
        'Rule: use the lowest fidelity that can answer your question. A colour question cannot be answered on paper; an order question does not need colour.',
        'Warning: a prettier prototype can hide flow problems, because testers enjoy the look and forgive the steps. Test flow first on paper or grey.',
        'Teams decide in Act 6 what their first quick test must answer, then choose the fidelity.',
      ],
      script:
        'Four cards, four levels. On paper, you learn whether the flow is right and the words are understood. In the bakery, two of six testers were confused by the order of the cards, and we learned it in minutes. With grey clickable boxes, you learn whether people find the right thing: three wrong taps because the banner looked pressable. With real words and sizes, you learn whether it can be read: one person could not read the amount. With the full look, you learn about contrast, colour meaning and motion: one baker thought the green Seen button could still be pressed. The rule: use the lowest level that can answer your question.',
      tip: 'Click one card at a time, read the front, give 5 seconds of silent thinking ("what could this level miss?"), then flip. Nobody answers aloud. Say the numbers are illustrative. End by asking silently: what is the first question of your own prototype?',
    },
  ),

  // 35 · checklist: running a quick test (2 min)
  slide8(
    5,
    'concept_model',
    {
      kind: 'checklist',
      heading: {
        title: 'Run a Quick Test in Your Team',
        subtitle: 'Five steps, about ten minutes in all',
        badge: { icon: 'clock', label: 'Checklist', value: '5 steps' },
      },
      items: [
        { icon: 'target', title: 'Write one task', text: 'One sentence, plain words, no button named. From your Interaction Pack flow.' },
        { icon: 'users', title: 'Give roles', text: 'A tester, an observer, and you read the script. Teams of two borrow a classmate.' },
        { icon: 'clock', title: 'Stay silent', text: 'Start the stopwatch. Do not help. Ask only: "What would you do next?"' },
        { icon: 'gauge', title: 'Count', text: 'Finished or not, seconds, wrong taps, and where the tester hesitated.' },
        { icon: 'check', title: 'List and decide', text: 'Rate each problem 0 to 4, then mark it kept, changed or dropped.' },
      ],
      footer: 'Teams test in Act 6: with a classmate in class, with 2 real people for homework.',
    },
    {
      t: 2,
      points: [
        'Five steps, repeated at every fidelity: one task from the Interaction Pack; roles; silence while the tester works; counting; a problem list with a severity and a decision.',
        'Fresh Batch, in our case: task "A change just arrived. Find out what it is and tell the board you saw it"; Salma tests; Hassan observes; Nadia reads the script. Result: top problem rated 3 (major), decision: changed.',
        'The decision list (kept, changed, dropped) is part of the Prototype Pack that goes to Session 9. Teams keep it, together with the task script and test notes.',
        'Common mistakes: explaining the screen before the test, helping when the tester hesitates, asking "do you like it?", testing three tasks at once, fixing everything instead of the highest severity first.',
        'Paper stays on paper: the first test in the studio is a paper test with a classmate acting as the computer. Nobody presents in front of the room.',
      ],
      script:
        'Five steps to run a quick test. One: write one task, one sentence, no button named. Two: give roles. A tester, an observer, and someone who reads the script. Three: stay silent. Start the stopwatch, do not help, ask only what would you do next. Four: count. Did they finish, how many seconds, how many wrong taps, where did they hesitate. Five: list the problems, give each a number from zero to four, and decide: keep, change or drop. You do this in the studio, first with a classmate, then for homework with two real people.',
      tip: 'Click the five items one at a time. Pause 5 seconds for silent reading on each. Then say the studio starts next and the test happens in step 3. Take written questions at the lectern afterwards, not in front of the room.',
    },
  ),
];
