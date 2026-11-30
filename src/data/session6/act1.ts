import { slide6 } from '../session6Helpers';
import type { Slide6 } from '../session6Types';

/**
 * Session 6, act 1 · FROM STRUCTURE TO BEHAVIOUR (30 min). See course/teacher/session6-plan.md.
 * Input: each team's Structure Pack (Session 5). Output: for the top 3 tasks, a goal -> action -> expected
 * feedback line, and the places where the user could be lost. Case: Fresh Batch (session6-case.md).
 * Minutes: 1 + 3 + 3 + 3 + 6 + 3 + 2 + 6 + 3 = 30.
 */
export const ACT_1_SLIDES: Slide6[] = [
  // 1 · hero
  slide6(
    1,
    'title',
    {
      kind: 'hero',
      sessionLabel: 'SESSION 06',
      pill: 'Master Course · Human-Centered Systems',
      title: 'Interaction',
      subtitle: 'Flows · States · Feedback · Error Recovery',
      cta: 'Begin Session 6',
    },
    {
      t: 1,
      points: [
        'This is the Session 5 teaser made real: “Interaction”. Last week we built the structure: where things live and what they are called. Today we ask what happens when someone acts.',
        'Today we describe behaviour in words, numbered steps and tables: what the person does, what the system answers, what can go wrong. No screens and no drawing: the look comes in Session 7.',
        'Everything is done in teams of two at your own table. Nobody has to speak in front of the room.',
      ],
      script:
        'Last week we built the map of the interface. A map says where things are. Today we make it behave: what happens when a baker taps, how the system answers, and how people recover when something goes wrong. The Fresh Batch bakery is our example, and your own project is where you practise.',
      tip: 'Start on time. Say that the lecturer runs all demos, teams work at their own tables, and nobody presents.',
    },
  ),

  // 2 · quiz (Session 5 recall, silent)
  slide6(
    1,
    'question',
    {
      kind: 'quiz',
      heading: {
        title: 'Session 5 Recall',
        subtitle: 'Write your answers on paper first, then compare',
        badge: { icon: 'brain', label: 'Retrieval practice', value: '3 minutes' },
      },
      items: [
        {
          q: 'What is a content inventory?',
          a: 'A list of **every thing** the tool holds or does: information and actions.',
        },
        {
          q: 'What does an open card sort show?',
          a: 'How **users group** things, and what they call the groups, in their own words.',
        },
        {
          q: 'What makes a good label?',
          a: 'The **users’ own words**, in their language, clear before they click.',
        },
        {
          q: 'What does a tree test check?',
          a: 'Whether people **find things** in a text-only tree: success and directness.',
        },
      ],
    },
    {
      t: 3,
      points: [
        'Inventory: 19 things in our case (16 pieces of information, 3 actions). Open card sort: people group cards their own way, so we learn their groups and their words.',
        'Label: for “what do I bake next?”, the French “Fournée suivante” won the scent test (6 of 12 bakers) and “Production plan” got 0 (illustrative, in our case). Tree test: text only, no design, we measure success and directness.',
        'Today’s input is the Structure Pack: inventory, groups, labels, tree and tested paths. Session 6 gives each path behaviour.',
      ],
      script:
        'One minute alone with a sheet of paper. Write what you remember for each of the four questions, no phones. Then compare with your partner. I will show the answers in a moment. The ones that felt fuzzy are worth looking at again tonight, because today we build on the structure you made.',
      tip: 'Stay silent for the first minute, then give 1 minute for pairs to compare on paper. Reveal the answers one by one after the pause. Never call on anyone.',
    },
  ),

  // 3 · spotlight: structure vs interaction
  slide6(
    1,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'Structure Is Not Behaviour',
        subtitle: 'A map tells where things are, not what happens',
      },
      statement:
        'Structure says where things are. Interaction says what happens when someone acts: what they do, what the system answers, and what they can do next.',
      points: [
        { icon: 'compass', lead: 'Structure: where', text: 'The tree says “Confirm a change was seen” sits under Orders.' },
        { icon: 'hand', lead: 'Action: what I do', text: 'The baker presses a button, with floury hands, from 3 metres.' },
        { icon: 'eye', lead: 'Answer: what I see', text: 'The system shows that the press counted. Or it stays silent.' },
      ],
      takeaway: 'A good map is not enough: every path also needs behaviour.',
    },
    {
      t: 3,
      points: [
        'Fresh Batch: the Structure Pack puts “Confirm a change was seen” in the tree, and a tree test proved people can find it. But nothing says what the baker presses, or what the screen says afterwards (in our case).',
        'Structure = the map: things, groups, names, paths. Interaction = the behaviour on those paths: the person acts, the system answers, the person decides what to do next.',
        'Today’s thread: Structure Pack -> how people discover what to do -> task flows -> feedback and states -> errors and recovery -> Interaction Pack. Each team does it for its own project, starting from its Structure Pack.',
      ],
      script:
        'Think of a lift in a building. The floor plan tells you where the lift is. It does not tell you which button to press, whether the press counted, or what to do when the door stays shut. That is behaviour, and that is today. Before I click each point, think about the bakery: what does the baker do, and what does the baker see?',
      tip: 'Read the statement, then click once per point. Before each click, give 5 seconds of silent thinking. Remind teams that their Session 5 Structure Pack is the input today. Nobody answers aloud.',
    },
  ),

  // 4 · journey: Norman's action loop
  slide6(
    1,
    'concept_model',
    {
      kind: 'journey',
      heading: { title: 'The Action Loop', subtitle: 'Norman: how a person acts, step by step' },
      steps: [
        {
          icon: 'target',
          title: 'Goal',
          short: 'What do I want to happen?',
          detail: 'The person wants something. At 03:20 a baker wants to tell Hassan: “I saw the change for shop 14.” A goal is a wish, not yet an action.',
        },
        {
          icon: 'hand',
          title: 'Do',
          short: 'What do I press or say?',
          detail: 'The person turns the goal into an action: find the control and use it. This is the hard part if nothing shows where to press. Session 1 called it the execution gulf.',
        },
        {
          icon: 'zap',
          title: 'The world changes',
          short: 'The system reacts',
          detail: 'The system does something: it records the tap, updates the count, tells Hassan. The system answers even when nobody is looking at it.',
        },
        {
          icon: 'eye',
          title: 'See',
          short: 'What do I notice?',
          detail: 'The person looks for the answer: a colour, a word, a number. If the screen shows nothing, there is nothing to see. This starts the evaluation gulf from Session 1.',
        },
        {
          icon: 'check',
          title: 'Judge',
          short: 'Did it work? Is it what I wanted?',
          detail: 'The person compares what they see with the goal. “Seen 03:41” and “3 of 4 stations” say yes. Silence says maybe, so the person taps again.',
        },
      ],
      footer: 'Do and judge are where designs fail. The next demo shows both.',
    },
    {
      t: 3,
      points: [
        'Don Norman’s action cycle, shortened to five steps: goal, do, the world changes, see, judge. Then the loop starts again with a new goal. Fresh Batch: confirm a change was seen.',
        'Session 1 gave us two gulfs. The gulf of execution is the gap between the goal and knowing how to act (step 2). The gulf of evaluation is the gap between what the system did and what the person can tell (steps 4 and 5).',
        'Everything in this session maps to the loop: discoverability helps “do” (Act 2), flows chain many loops (Act 3), feedback and states help “see” and “judge” (Act 4), errors and recovery handle a loop that went wrong (Act 5).',
      ],
      script:
        'Here is how a person acts, in five steps, every time, even for a button. They have a goal. They do something. The world changes. They see it. They judge whether it worked. Session 1 gave us two gulfs: can I tell how to do it, and can I tell what happened. Before I click each step, think: what is the baker thinking at that moment?',
      tip: 'Click the five steps in order. Before each click, 5 seconds of silent thinking. Keep to three minutes: the next demo shows both gulfs on the same task. Nobody answers aloud.',
    },
  ),

  // 5 · custom GulfsDemo
  slide6(
    1,
    'experiment',
    {
      kind: 'custom',
      heading: {
        title: 'Demo: Did They See It?',
        subtitle: 'Same task, a bad and a good version, two gulfs',
        badge: { icon: 'flask', label: 'Live demo', value: 'Lecturer-run' },
      },
      component: 'GulfsDemo',
    },
    {
      t: 6,
      points: [
        'Task: “Confirm a change was seen” (R2, R3). Shop 14 asked for +60 baguettes; Hassan entered it; each of the four stations (Oven 1, 2, 3 and Packing) must say “seen”. Bad version: a tiny grey “ack”. Good version: a big “I saw it” button.',
        'Execution gulf: on the bad version the baker cannot tell it is pressable or where (“Where do I press?”). On the good version the shape and the words say how. Evaluation gulf: on the bad version nothing shows after the tap; on the good one it turns green “Seen 03:41” and a counter reads “3 of 4 stations have seen it”.',
        'Aha: a gulf is a gap between what the person wants and what the screen tells. Same task, same person: only the design changed (in our case, illustrative).',
      ],
      script:
        'Two versions of the same control, side by side. The task is the same: the baker wants to say “I saw the change”. Watch the two gulfs. First, the baker looks at the screen: can they tell how to do it? Then the baker taps: can they tell what happened? Before each click, think what the baker thinks.',
      tip: 'Click “Next” one step at a time: the change arrives, the baker looks, the baker taps, the summary. Before the second and third clicks, give 5 seconds of silent thinking: what does the baker think? Pause on the red and green gulfs. Use Reset at the end. Nobody answers aloud.',
    },
  ),

  // 6 · tiles: Norman's six ideas
  slide6(
    1,
    'concept_model',
    {
      kind: 'tiles',
      heading: {
        title: 'Norman’s Six Ideas',
        subtitle: 'Six words to talk about how things behave',
        badge: { icon: 'shapes', label: 'Vocabulary', value: '6 ideas' },
      },
      tiles: [
        {
          icon: 'hand',
          name: 'Affordance',
          tells: 'What an object lets you do',
          when: 'A large flat plate lets Salma press it with her elbow.',
          tag: 'Can do',
        },
        {
          icon: 'eye',
          name: 'Signifier',
          tells: 'The visible hint that shows what to do',
          when: 'The check icon and “I saw it” on the big button.',
          tag: 'Shows',
        },
        {
          icon: 'grid',
          name: 'Mapping',
          tells: 'How controls match the things they control',
          when: 'Three “Mark done” buttons in the order of the three ovens.',
          tag: 'Matches',
        },
        {
          icon: 'zap',
          name: 'Feedback',
          tells: 'The system’s answer to what you did',
          when: 'The button turns green and says “Seen 03:41”.',
          tag: 'Answers',
        },
        {
          icon: 'alert',
          name: 'Constraint',
          tells: 'A limit that makes a wrong action hard',
          when: 'The amount stops at 500 and moves in steps of 10.',
          tag: 'Limits',
        },
        {
          icon: 'brain',
          name: 'Conceptual model',
          tells: 'The picture in your head of how it works',
          when: 'The baker thinks: one tap, and all four stations know.',
          tag: 'Believes',
        },
      ],
      takeaway: 'Six words, one job: help people know what to do and what happened.',
    },
    {
      t: 3,
      points: [
        'Link to Session 1: affordance (what you can do), signifier (what shows you can), the two gulfs and feedback are the same ideas, now deepened and applied. Mapping, constraint and conceptual model are the new words.',
        'Fresh Batch: affordance = a large flat plate can be pressed with an elbow; signifier = the check icon and the words; mapping = three buttons in the same order as the three ovens; feedback = “Seen 03:41”; constraint = amount stops at 500; conceptual model = “one tap tells everyone” (in our case).',
        'Acts 2 to 5 use them: Act 2 covers affordance, signifier, mapping and constraint; Act 4 covers feedback (and Session 2’s timing limits); the conceptual model is the next slide.',
      ],
      script:
        'Six words, from Don Norman. Some you met in Session 1: affordance, signifier, feedback. Three are new today: mapping, constraint and conceptual model. For each tile, think of the bakery example before I open it. Do not worry about memorising them now: we will use each one in its own part today.',
      tip: 'Click the tiles one at a time. Before each click, 5 seconds of silent thinking: one bakery example. Say clearly which ones are a reminder from Session 1 and which are new. Nobody answers aloud.',
    },
  ),

  // 7 · spotlight: the conceptual model
  slide6(
    1,
    'concept_model',
    {
      kind: 'spotlight',
      heading: {
        title: 'The Conceptual Model',
        subtitle: 'People build it from what they see',
      },
      statement:
        'People do not read a manual. They build a picture of how the system works from what they see and what happens after each action. If the picture is wrong, they act wrongly.',
      points: [
        { icon: 'eye', lead: 'Built from what is seen', text: 'Labels, shapes and answers are the only clues people get.' },
        { icon: 'brain', lead: 'It can be wrong', text: 'No answer after a tap: maybe it did not work, so tap again.' },
        { icon: 'target', lead: 'Design it on purpose', text: 'Show one clear story: tap once, everyone sees it, done.' },
      ],
      takeaway: 'Make the picture in the user’s head match how it really works.',
    },
    {
      t: 2,
      points: [
        'Link to Session 2: the mental model from Session 5 is the picture a person already has. The conceptual model is what the interface itself suggests; the user’s model is built from it. Good design makes them match.',
        'Fresh Batch: with the bad “ack”, a baker who taps and sees nothing concludes “it did not work” and taps four times, or never again (in our case). With “I saw it” turning green, the model is “one tap, and Hassan knows”.',
        'The team’s project: ask what story the interface tells, in one sentence, from what is visible and what happens. If the sentence is hard to write, the model is unclear.',
      ],
      script:
        'Nobody reads a manual in a hot, noisy bakery. People look, try, and watch what happens, and from that they build a picture: how it works. That picture is the conceptual model. If the screen says nothing after a tap, the picture is “maybe it is broken”. Before I click each point, think how you would explain this tool to a colleague in one sentence.',
      tip: 'Read the statement, then click once per point. Before each click, give 5 seconds of silent thinking. Connect it to Session 2: a mental model is the picture in the head. Nobody answers aloud.',
    },
  ),

  // 8 · activity: top 3 tasks, goal -> action -> expected feedback
  slide6(
    1,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Your Top 3 Tasks',
        subtitle: 'Goal, action and the answer the user expects',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 6 min' },
      },
      label: 'Practice · Act 1',
      chip: 'TEAM OF TWO · 6 MINUTES',
      title: 'Write goal, action and feedback for your top 3 tasks',
      steps: [
        { text: 'From your **Structure Pack** and your Must requirements, pick the **3 most important tasks** of your main user. Write one line for each task.' },
        { text: 'For each task, write three short lines: the user’s **goal**, the **action** they take (what they press, say or touch), and the **feedback** they expect to see.' },
        { text: 'Mark with a **star** any line where you are **not sure** what the user does or sees. Use your Session 3 notes as evidence.' },
      ],
      timerSeconds: 360,
      timerLabel: 'Practice Clock',
      goal: 'Turn the paths of your structure into behaviour: what the user does and what the system answers.',
      output: 'Three tasks on paper, each with goal, action and expected feedback in words, and stars where you are unsure.',
    },
    {
      t: 6,
      points: [
        'Each team works on its own project, starting from its Session 5 Structure Pack and the broken interface it studied. The broken interface is a source of ideas but is never modified.',
        'Fresh Batch example (lecturer-run, on screen): goal “tell Hassan I saw the change”; action “press the big I saw it button”; feedback “it turns green, Seen 03:41, 3 of 4 stations”. Two more tasks in the same form: mark a batch as done; see which shop to pack first.',
        'The stars are valuable: they are the places to design carefully in Acts 2 to 5. Everything on paper, in words: no screens.',
      ],
      script:
        'Six minutes at your table. Pick your three most important tasks. For each one, write the goal, the action and the feedback the user expects. Keep each line short. Put a star where you are not sure what the user does or sees. The stars are valuable, because that is where we will focus today.',
      tip: 'Walk the room and read over shoulders. Help quietly with prompts like “what does the user press? what do they see afterwards?”. Never ask a team to read aloud. Announce the time at 3 minutes and at 1 minute.',
    },
  ),

  // 9 · activity: spot the gulf
  slide6(
    1,
    'activity_timer',
    {
      kind: 'activity',
      heading: {
        title: 'Practice: Spot the Gulf',
        subtitle: 'Where could your user feel lost?',
        badge: { icon: 'clock', label: 'Practice', value: 'Team of two · 3 min' },
      },
      label: 'Practice · Act 1',
      chip: 'TEAM OF TWO · 3 MINUTES',
      title: 'Find where your user could not know how, or what happened',
      steps: [
        { text: 'Read your three tasks. Mark an **E** where the user could **not tell how** to act (execution gulf): nothing shows what to press or where.' },
        { text: 'Mark a **V** (for “verify”) where the user could **not tell what happened** after acting (evaluation gulf): no answer, a late answer, or an unclear one.' },
        { text: 'Pick the **one gulf that worries you most** and underline it. Write in one line why it would hurt your user.' },
      ],
      timerSeconds: 180,
      timerLabel: 'Practice Clock',
      goal: 'See where your user could get lost, before designing the fix in the next acts.',
      output: 'Your three tasks marked with E and V, and one underlined gulf with a one-line reason.',
    },
    {
      t: 3,
      points: [
        'Same three tasks as the previous slide; teams add marks. E = execution gulf (cannot tell how); V = evaluation gulf (cannot tell what happened). Teams use their broken interface as a source of evidence.',
        'Fresh Batch: the bad “ack” has both gulfs: E (nothing says it is pressable) and V (nothing shows after the tap). The underlined one would be V: the stations may think the change was not confirmed (in our case).',
        'The underlined gulfs feed Act 2 (discoverability, for E) and Act 4 (feedback and states, for V). Keep the page for later.',
      ],
      script:
        'Three minutes. Go through your three tasks and look for the two gulfs. Put an E where your user could not tell how to act. Put a V where they could not tell what happened. Then underline the one that worries you most. Be honest: a gulf you find now is a problem you do not need to fix later.',
      tip: 'Walk the room quietly. Prompt with “could a newcomer tell what to press? could they tell it worked?”. Never ask a team to read aloud. At the end say that the E marks go to Act 2 and the V marks go to Act 4.',
    },
  ),
];
