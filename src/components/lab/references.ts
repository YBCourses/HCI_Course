/** Teacher only: two reference prototypes from the Fresh Batch case ("Handle a late change", 4 frames). */
import { Doc, Frame, FormatId, Kind, Part, Tokens, emptyDoc, makePart } from './model';

export interface Note {
  /** Frame index (0-3) and part id. */
  frame: number;
  partId: string;
  text: string;
}
export interface Reference {
  id: string;
  name: string;
  idea: string;
  doc: Doc;
  notes: Note[];
}

/** The Interface Pack tokens of the case (palette exact; the scale is the case scale on the wall, halved on a phone). */
const tokens = (format: FormatId): Tokens => ({
  colours: { text: '#222222', background: '#ffffff', surface: '', line: '', main: '#E5391C', ready: '#1B7F4B', late: '#B26A00', change: '#C0261B' },
  base: format === 'wall' ? 32 : 16,
  ratio: 1.25,
  inside: 8,
  radius: 12,
});

type Spec = [Kind, string, number, number, number, number, string, Partial<Part>?];

const mk = (format: FormatId, s: Spec): Part => {
  const [kind, id, x, y, w, h, text, over] = s;
  return makePart(kind, format, { id, x, y, w, h, text, ...over });
};

const frame = (id: string, name: string, format: FormatId, specs: Spec[], states: Frame['states'] = {}): Frame => ({ id, name, parts: specs.map((s) => mk(format, s)), states });

const build = (format: FormatId): Doc => {
  const wall = format === 'wall';
  // sizes from the scale: phone 13/16/20/25/31, wall 26/32/40/50/63
  const L = wall ? 32 : 16, B = wall ? 40 : 20, T = wall ? 50 : 25, D = wall ? 63 : 31;
  const hot = (to: string, setState: Part['setState'] = ''): Partial<Part> => ({ hot: true, to, setState });
  const m = wall ? 48 : 16;
  const W = wall ? 1824 : 358;
  const half = wall ? 880 : 358;

  const f1: Spec[] = wall
    ? [
        ['text', '1-title', m, 32, 900, 72, 'New change', { size: T, weight: 700 }],
        ['chip', '1-time', 1672, 40, 200, 56, '03:20', { size: L, role: 'late', weight: 700 }],
        ['text', '1-l1', m, 140, half, 48, 'Shop', { size: L, weight: 600 }],
        ['input', '1-shop', m, 192, half, 88, 'Shop 14', { size: B }],
        ['text', '1-l2', m, 312, half, 48, 'Product', { size: L, weight: 600 }],
        ['input', '1-prod', m, 364, half, 88, 'Baguette', { size: B }],
        ['text', '1-l3', m, 484, half, 48, 'Amount (steps of 10, at most 500)', { size: L, weight: 600 }],
        ['input', '1-amount', m, 536, half, 104, '−      60      +', { size: T, align: 'center', weight: 700 }],
        ['button', '1-send', m, 880, half, 130, 'Send change', { size: T, weight: 700, role: 'main', ...hot('f2') }],
      ]
    : [
        ['text', '1-title', m, 24, 250, 36, 'New change', { size: T, weight: 700 }],
        ['chip', '1-time', 278, 28, 96, 32, '03:20', { size: L, role: 'late', weight: 700 }],
        ['text', '1-l1', m, 84, W, 24, 'Shop', { size: L, weight: 600 }],
        ['input', '1-shop', m, 112, W, 52, 'Shop 14', { size: B }],
        ['text', '1-l2', m, 180, W, 24, 'Product', { size: L, weight: 600 }],
        ['input', '1-prod', m, 208, W, 52, 'Baguette', { size: B }],
        ['text', '1-l3', m, 276, W, 24, 'Amount (steps of 10, at most 500)', { size: L, weight: 600 }],
        ['input', '1-amount', m, 304, W, 64, '−      60      +', { size: T, align: 'center', weight: 700 }],
        ['button', '1-send', m, 724, W, 80, 'Send change', { size: T, weight: 700, role: 'main', ...hot('f2') }],
      ];

  const rows = (p: string, y: number, h: number, gap: number, a: string, b: string): Spec[] => [
    ['row', `${p}-r1`, m, y, W, h, a, { size: B }],
    ['row', `${p}-r2`, m, y + h + gap, W, h, b, { size: B }],
  ];

  const f2: Spec[] = wall
    ? [
        ['text', '2-title', m, 32, 1000, 72, 'NOW · Oven 2', { size: T, weight: 700 }],
        ['chip', '2-time', 1672, 40, 200, 56, '03:20', { size: L, role: 'late', weight: 700 }],
        ['banner', '2-banner', m, 128, W, 150, 'NEW: shop 14, Baguette +60', { size: T, weight: 700, role: 'change' }],
        ['text', '2-next', m, 310, 900, 56, 'Next batch', { size: B, weight: 600 }],
        ...rows('2', 376, 110, 20, 'Oven 1 · Baguette 300 · 03:50', 'Oven 2 · Baguette 240 + 60 · 04:10'),
        ['button', '2-saw', m, 840, W, 190, 'I saw it', { size: D, weight: 700, role: 'main', ...hot('f3') }],
      ]
    : [
        ['text', '2-title', m, 24, 250, 36, 'NOW · Oven 2', { size: T, weight: 700 }],
        ['chip', '2-time', 278, 28, 96, 32, '03:20', { size: L, role: 'late', weight: 700 }],
        ['banner', '2-banner', m, 80, W, 92, 'NEW: shop 14, Baguette +60', { size: T, weight: 700, role: 'change' }],
        ['text', '2-next', m, 192, W, 28, 'Next batch', { size: B, weight: 600 }],
        ...rows('2', 228, 64, 12, 'Oven 1 · Baguette 300 · 03:50', 'Oven 2 · Baguette 240 + 60 · 04:10'),
        ['button', '2-saw', m, 690, W, 110, 'I saw it', { size: D, weight: 700, role: 'main', ...hot('f3') }],
      ];

  const f3: Spec[] = wall
    ? [
        ['text', '3-title', m, 32, 1000, 72, 'NOW · Oven 2', { size: T, weight: 700 }],
        ['chip', '3-time', 1672, 40, 200, 56, '03:41', { size: L, role: 'late', weight: 700 }],
        ['banner', '3-banner', m, 128, W, 150, 'NEW: shop 14, Baguette +60', { size: T, weight: 700, role: 'change' }],
        ['text', '3-count', m, 310, 1200, 64, '3 of 4 stations have seen it', { size: B, weight: 600 }],
        ...rows('3', 400, 110, 20, 'Oven 1 · Baguette 300 · 03:50', 'Oven 2 · Baguette 240 + 60 · 04:10'),
        ['button', '3-seen', m, 700, W, 190, 'Seen 03:41', { size: D, weight: 700, role: 'ready' }],
        ['button', '3-next', m, 920, 700, 96, 'See Hassan’s board', { size: B, weight: 600, ...hot('f4') }],
      ]
    : [
        ['text', '3-title', m, 24, 250, 36, 'NOW · Oven 2', { size: T, weight: 700 }],
        ['chip', '3-time', 278, 28, 96, 32, '03:41', { size: L, role: 'late', weight: 700 }],
        ['banner', '3-banner', m, 80, W, 92, 'NEW: shop 14, Baguette +60', { size: T, weight: 700, role: 'change' }],
        ['text', '3-count', m, 192, W, 56, '3 of 4 stations have seen it', { size: B, weight: 600 }],
        ...rows('3', 260, 64, 12, 'Oven 1 · Baguette 300 · 03:50', 'Oven 2 · Baguette 240 + 60 · 04:10'),
        ['button', '3-seen', m, 560, W, 110, 'Seen 03:41', { size: D, weight: 700, role: 'ready' }],
        ['button', '3-next', m, 700, W, 64, 'See Hassan’s board', { size: B, weight: 600, ...hot('f4') }],
      ];

  const f4: Spec[] = wall
    ? [
        ['text', '4-title', m, 32, 1000, 72, 'NOW · Hassan', { size: T, weight: 700 }],
        ['chip', '4-seen', 1572, 40, 300, 56, '4 of 4 seen', { size: L, role: 'ready', weight: 700 }],
        ['text', '4-adjust', m, 140, W, 64, 'Ovens adjusted: +60 Baguette added', { size: B, weight: 600 }],
        ...rows('4', 230, 110, 20, 'Oven 1 · Baguette 300 · 03:50', 'Oven 2 · Baguette 300 · 04:10'),
        ['button', '4-undo', m, 840, 900, 150, 'Undo (8 s)', { size: T, weight: 700, role: 'late', ...hot('f1') }],
      ]
    : [
        ['text', '4-title', m, 24, 250, 36, 'NOW · Hassan', { size: T, weight: 700 }],
        ['chip', '4-seen', 244, 28, 130, 32, '4 of 4 seen', { size: L, role: 'ready', weight: 700 }],
        ['text', '4-adjust', m, 84, W, 56, 'Ovens adjusted: +60 Baguette added', { size: B, weight: 600 }],
        ...rows('4', 160, 64, 12, 'Oven 1 · Baguette 300 · 03:50', 'Oven 2 · Baguette 300 · 04:10'),
        ['button', '4-undo', m, 690, W, 110, 'Undo (8 s)', { size: T, weight: 700, role: 'late', ...hot('f1') }],
      ];

  const frames = [
    frame('f1', '1 Orders', format, f1),
    frame('f2', '2 Now', format, f2, {
      working: { '2-saw': { text: 'Sending…' } },
      done: { '2-saw': { text: 'Seen 03:41' } },
      failed: { '2-saw': { text: 'Not sent. Will try again' } },
      offline: { '2-banner': { text: 'Offline: plan from 03:12' } },
      empty: { '2-banner': { text: 'No changes right now' }, '2-saw': { hide: true } },
    }),
    frame('f3', '3 Seen', format, f3),
    frame('f4', '4 Hassan', format, f4),
  ];
  const base = emptyDoc(format);
  return {
    ...base,
    frames,
    tokens: tokens(format),
    task: 'A change just arrived. Find out what it is and tell the board you saw it.',
    packs: {
      structure: 'Screens: ORDERS (Nadia), NOW (every station), NOW after the tap, NOW at Hassan. Names from the Structure Pack.',
      interaction: 'Flow "Handle a late change", 4 steps. States of "I saw it": ready, working, done, failed, offline, empty.',
      iface: `Type scale base ${tokens(format).base}, ratio 1.25; spacing 4/8/16/24/32/48; main #E5391C, text #222222, ready green, late amber, change red.`,
    },
    wantedStates: ['working', 'done', 'failed', 'offline', 'empty'],
  };
};

const note = (frame: number, id: string, text: string): Note => ({ frame, partId: id, text });

const notes = (wall: boolean): Note[] => [
  note(0, '1-title', 'The title says what this screen is for. The Structure Pack gave us the name ORDERS.'),
  note(0, '1-amount', 'One number, big, with minus and plus. Steps of 10, at most 500: the rule is written next to it.'),
  note(0, '1-send', 'One main button, at the bottom, in the main colour. It links to the NOW screen: that is the whole flow of this step.'),
  note(1, '2-banner', 'The NEW banner comes first, above everything else, in the change colour. It says who, what and how much in one line.'),
  note(1, '2-next', 'Under the banner: the next batch of each oven. The baker reads the change first, then the work.'),
  note(1, '2-saw', wall ? 'The only thing to press, very big, because hands are floury and the screen is read from far.' : 'The only thing to press, very big, because hands are floury.'),
  note(1, '2-time', 'Late amber chip with the time. Words and colour together, never colour alone.'),
  note(2, '3-seen', 'After the tap the button turns green and says "Seen 03:41". It is no longer a link: a baker must not think it can be pressed again.'),
  note(2, '3-count', 'Plain count of stations that saw it: 3 of 4. Nobody has to guess whether the others know.'),
  note(2, '3-next', 'A small link to see the board at Hassan. In the real system this is another screen on another device.'),
  note(3, '4-seen', 'All four stations have seen the change: green chip with words.'),
  note(3, '4-undo', 'Undo for 8 seconds on the change, in the late colour. It goes back to ORDERS. We prefer undo to "Are you sure?".'),
  note(3, '4-adjust', 'The ovens have been adjusted. One sentence, no jargon.'),
];

export const REFERENCES: Reference[] = [
  {
    id: 'A',
    name: 'A · Phone',
    idea: '"Handle a late change" on a phone (390 x 844): 4 frames, 4 steps. Single column on a 4-column grid. Tokens of the Interface Pack; the type scale is halved for a phone (base 16).',
    doc: build('phone'),
    notes: notes(false),
  },
  {
    id: 'B',
    name: 'B · Wall screen',
    idea: 'The same flow on a wall screen (1920 x 1080), read from a distance. Tokens of the Interface Pack with the case scale (base 32, ratio 1.25).',
    doc: build('wall'),
    notes: notes(true),
  },
];
