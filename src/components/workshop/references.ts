import { Doc, Part, ScreenId, makePart } from './model';

/** Reference designs shown by the lecturer. Three valid, different answers to the same brief: there is no single perfect one. */
export interface Reference {
  id: string;
  name: string;
  idea: string;
  doc: Doc;
  notes: { partId: string; text: string }[];
}

type O = Partial<Part>;
const mk = (id: string, screen: ScreenId, kind: Part['kind'], over: O): Part => makePart(kind, screen, { id, ...over });

const phone = (c: {
  fg: string; head: [string, string]; panel: string; panel2: string; edge: string; footFg: string;
  alert: NonNullable<Part['alert']>; noticeBg: string; noticeFg: string; callBg: string; callFg: string;
}): Part[] => [
  mk('header', 'phone', 'header', { x: 16, y: 16, w: 358, h: 56, size: 20, weight: 700, lh: 1.2, pad: 16, bg: c.head[0], fg: c.head[1], text: 'Emergency Department' }),
  mk('called', 'phone', 'called', { x: 16, y: 88, w: 358, h: 128, size: 36, weight: 800, lh: 1.2, pad: 16, bg: c.callBg, fg: c.callFg, border: c.edge, borderW: 3, radius: 12 }),
  mk('wait', 'phone', 'wait', { x: 16, y: 232, w: 358, h: 96, size: 32, weight: 800, lh: 1.2, pad: 16, bg: c.panel2, fg: c.fg, radius: 12 }),
  mk('queue', 'phone', 'queue', { x: 16, y: 344, w: 358, h: 264, size: 18, weight: 500, lh: 1.3, pad: 16, bg: c.panel, fg: c.fg, radius: 12 }),
  mk('notice', 'phone', 'notice', { x: 16, y: 624, w: 358, h: 88, size: 18, weight: 600, lh: 1.3, pad: 16, bg: c.noticeBg, fg: c.noticeFg, radius: 12, alert: { ...c.alert, size: 22 } }),
  mk('footer', 'phone', 'footer', { x: 16, y: 728, w: 358, h: 64, size: 16, lh: 1.3, pad: 8, fg: c.footFg }),
];

const sw = (n: string, hex: string) => ({ id: 'ref-' + hex.slice(1), name: n, hex });

/* ----------------------------------------------------------- A: calm teal */
const A: Reference = {
  id: 'calm',
  name: 'A · Calm teal',
  idea: 'Soft, quiet colours for an anxious room. Size and one dark header do the leading; the alert is the only strong red on the screen.',
  doc: {
    scale: { base: 32, ratio: 1.25 },
    swatches: [sw('Paper', '#F5F1E8'), sw('Deep teal', '#1F4D4A'), sw('Ink', '#1F2D2B'), sw('Mist', '#E3EDEA'), sw('Alarm red', '#8A1C14')],
    levelColors: ['#8A1C14', '#C2410C', '#B7791F', '#2F7D6B', '#3B6EA5'],
    canvasBg: { wall: '#F5F1E8', phone: '#F5F1E8' },
    parts: {
      wall: [
        mk('header', 'wall', 'header', { x: 48, y: 32, w: 1362, h: 88, size: 42, weight: 700, lh: 1.2, pad: 16, bg: '#1F4D4A', fg: '#FFFFFF' }),
        mk('clock', 'wall', 'clock', { x: 1434, y: 32, w: 438, h: 88, size: 42, weight: 700, lh: 1.2, pad: 16, bg: '#1F4D4A', fg: '#FFFFFF', align: 'center' }),
        mk('called', 'wall', 'called', { x: 48, y: 144, w: 1054, h: 280, size: 96, weight: 800, lh: 1.2, pad: 24, bg: '#FFFFFF', fg: '#1F2D2B', border: '#1F4D4A', borderW: 4, radius: 16 }),
        mk('wait', 'wall', 'wait', { x: 1126, y: 144, w: 746, h: 280, size: 80, weight: 800, lh: 1.2, pad: 24, bg: '#E3EDEA', fg: '#1F2D2B', radius: 16 }),
        mk('queue', 'wall', 'queue', { x: 48, y: 448, w: 1208, h: 400, size: 36, weight: 500, lh: 1.3, pad: 24, bg: '#FFFFFF', fg: '#1F2D2B', radius: 16 }),
        mk('legend', 'wall', 'legend', { x: 1280, y: 448, w: 592, h: 400, size: 32, weight: 500, lh: 1.3, pad: 24, bg: '#FFFFFF', fg: '#1F2D2B', radius: 16 }),
        mk('notice', 'wall', 'notice', { x: 48, y: 872, w: 1824, h: 96, size: 36, weight: 600, lh: 1.2, pad: 16, bg: '#E3EDEA', fg: '#1F2D2B', radius: 16, alert: { bg: '#8A1C14', fg: '#FFFFFF', size: 44, weight: 800 } }),
        mk('footer', 'wall', 'footer', { x: 48, y: 992, w: 1824, h: 64, size: 30, lh: 1.2, pad: 8, fg: '#3A4A47' }),
      ],
      phone: phone({ fg: '#1F2D2B', head: ['#1F4D4A', '#FFFFFF'], panel: '#FFFFFF', panel2: '#E3EDEA', edge: '#1F4D4A', footFg: '#3A4A47', alert: { bg: '#8A1C14', fg: '#FFFFFF', weight: 800 }, noticeBg: '#E3EDEA', noticeFg: '#1F2D2B', callBg: '#FFFFFF', callFg: '#1F2D2B' }),
    },
  },
  notes: [
    { partId: 'header', text: 'One dark band anchors the screen. Title 42 px bold, white on deep teal (about 9:1).' },
    { partId: 'called', text: 'The number people wait for is the biggest thing on screen: 96 px, bold, dark on white with a thick border.' },
    { partId: 'queue', text: 'Rows at 36 px readable from 5 m. Each level is a coloured dot AND a word, so colour is never alone.' },
    { partId: 'legend', text: 'The five level colours differ in lightness as well as hue, so they stay different in grey.' },
    { partId: 'notice', text: 'Calm by day (mist panel). When an alert arrives it turns solid red with white 44 px bold: the only strong red on the screen.' },
    { partId: 'footer', text: 'A reassuring line at 30 px, kept quiet: softer colour, no panel.' },
  ],
};

/* --------------------------------------------------------- B: dark, bold */
const B: Reference = {
  id: 'dark',
  name: 'B · Dark and bold',
  idea: 'Dark screen, huge yellow “now called” block on the left, a calm list on the right. Strong contrast survives glare better than pale colours.',
  doc: {
    scale: { base: 40, ratio: 1.5 },
    swatches: [sw('Night', '#0E1419'), sw('Slate', '#1A232C'), sw('Signal yellow', '#FFD43B'), sw('Alert coral', '#FF5A4F'), sw('Frost', '#E6EDF3')],
    levelColors: ['#FF5A4F', '#FFA94D', '#FFD43B', '#69DB7C', '#74C0FC'],
    canvasBg: { wall: '#0E1419', phone: '#0E1419' },
    parts: {
      wall: [
        mk('header', 'wall', 'header', { x: 48, y: 32, w: 1362, h: 88, size: 40, weight: 700, lh: 1.2, pad: 16, fg: '#FFFFFF' }),
        mk('clock', 'wall', 'clock', { x: 1434, y: 32, w: 438, h: 88, size: 40, weight: 700, lh: 1.2, pad: 16, fg: '#E6EDF3', align: 'right' }),
        mk('called', 'wall', 'called', { x: 48, y: 144, w: 746, h: 500, size: 120, weight: 800, lh: 1.2, pad: 32, bg: '#FFD43B', fg: '#0E1419', radius: 8 }),
        mk('wait', 'wall', 'wait', { x: 48, y: 668, w: 746, h: 200, size: 72, weight: 800, lh: 1.2, pad: 24, bg: '#1A232C', fg: '#FFFFFF', radius: 8 }),
        mk('queue', 'wall', 'queue', { x: 818, y: 144, w: 1054, h: 480, size: 40, weight: 600, lh: 1.3, pad: 24, bg: '#1A232C', fg: '#FFFFFF', radius: 8 }),
        mk('legend', 'wall', 'legend', { x: 818, y: 648, w: 1054, h: 220, size: 28, weight: 500, lh: 1.2, pad: 24, bg: '#1A232C', fg: '#E6EDF3', radius: 8 }),
        mk('notice', 'wall', 'notice', { x: 48, y: 892, w: 1824, h: 104, size: 34, weight: 600, lh: 1.2, pad: 16, bg: '#1A232C', fg: '#E6EDF3', radius: 8, alert: { bg: '#FF5A4F', fg: '#0E1419', size: 48, weight: 800, border: '#FFFFFF', borderW: 4 } }),
        mk('footer', 'wall', 'footer', { x: 48, y: 1008, w: 1824, h: 56, size: 28, lh: 1.2, pad: 8, fg: '#E6EDF3' }),
      ],
      phone: phone({ fg: '#FFFFFF', head: ['#0E1419', '#FFFFFF'], panel: '#1A232C', panel2: '#1A232C', edge: '#FFD43B', footFg: '#E6EDF3', alert: { bg: '#FF5A4F', fg: '#0E1419', weight: 800 }, noticeBg: '#1A232C', noticeFg: '#E6EDF3', callBg: '#FFD43B', callFg: '#0E1419' }),
    },
  },
  notes: [
    { partId: 'called', text: 'Half the height of the screen is the ticket being called: 120 px on bright yellow, dark text (about 14:1). Impossible to miss.' },
    { partId: 'queue', text: 'The list is secondary: white on slate, 40 px, but it reads from the back of the room.' },
    { partId: 'legend', text: 'Bright level colours on dark. Each dot has its word as well.' },
    { partId: 'notice', text: 'The alert flips to coral with dark text and a white border at 48 px: it breaks the pattern, so it is seen first.' },
    { partId: 'wait', text: 'Same panel colour as the list: grouping by colour tells the eye what belongs together.' },
  ],
};

/* ------------------------------------------------- C: clinical, strict grid */
const C: Reference = {
  id: 'clinical',
  name: 'C · Clinical grid',
  idea: 'White and navy, three equal cards over a strict 12-column grid. Hierarchy comes from size and position; yellow is kept for the alert.',
  doc: {
    scale: { base: 32, ratio: 1.333 },
    swatches: [sw('White', '#FFFFFF'), sw('Navy', '#14213D'), sw('Sky', '#E6F0FF'), sw('Cream', '#FFF4D6'), sw('Alert yellow', '#FFD43B')],
    levelColors: ['#B91C1C', '#D97706', '#CA8A04', '#15803D', '#1D4ED8'],
    canvasBg: { wall: '#FFFFFF', phone: '#FFFFFF' },
    parts: {
      wall: [
        mk('header', 'wall', 'header', { x: 48, y: 32, w: 1824, h: 88, size: 40, weight: 700, lh: 1.2, pad: 16, bg: '#14213D', fg: '#FFFFFF' }),
        mk('called', 'wall', 'called', { x: 48, y: 144, w: 592, h: 300, size: 64, weight: 800, lh: 1.2, pad: 16, bg: '#E6F0FF', fg: '#14213D', border: '#14213D', borderW: 4 }),
        mk('wait', 'wall', 'wait', { x: 664, y: 144, w: 592, h: 300, size: 64, weight: 800, lh: 1.2, pad: 16, bg: '#FFF4D6', fg: '#14213D' }),
        mk('clock', 'wall', 'clock', { x: 1280, y: 144, w: 592, h: 300, size: 96, weight: 800, lh: 1.2, pad: 16, fg: '#14213D', align: 'center', border: '#14213D', borderW: 4 }),
        mk('queue', 'wall', 'queue', { x: 48, y: 468, w: 1208, h: 400, size: 34, weight: 500, lh: 1.3, pad: 24, bg: '#FFFFFF', fg: '#14213D', border: '#14213D', borderW: 2 }),
        mk('legend', 'wall', 'legend', { x: 1280, y: 468, w: 592, h: 400, size: 30, weight: 500, lh: 1.3, pad: 24, bg: '#FFFFFF', fg: '#14213D', border: '#14213D', borderW: 2 }),
        mk('notice', 'wall', 'notice', { x: 48, y: 892, w: 1824, h: 104, size: 34, weight: 600, lh: 1.2, pad: 16, bg: '#E6F0FF', fg: '#14213D', alert: { bg: '#FFD43B', fg: '#14213D', size: 44, weight: 800, border: '#14213D', borderW: 6 } }),
        mk('footer', 'wall', 'footer', { x: 48, y: 1004, w: 1824, h: 56, size: 28, lh: 1.2, pad: 8, fg: '#14213D' }),
      ],
      phone: phone({ fg: '#14213D', head: ['#14213D', '#FFFFFF'], panel: '#FFFFFF', panel2: '#FFF4D6', edge: '#14213D', footFg: '#14213D', alert: { bg: '#FFD43B', fg: '#14213D', weight: 800, border: '#14213D', borderW: 4 }, noticeBg: '#E6F0FF', noticeFg: '#14213D', callBg: '#E6F0FF', callFg: '#14213D' }),
    },
  },
  notes: [
    { partId: 'header', text: 'Full-width navy bar over exactly 12 columns; every card below snaps to its edges.' },
    { partId: 'called', text: 'Three cards of equal width (4 + 4 + 4 columns): the grid makes alignment automatic. Called, wait and time share one rhythm.' },
    { partId: 'queue', text: 'Queue spans 8 columns, legend 4. Thin navy borders group them; padding 24 inside, 24 between.' },
    { partId: 'notice', text: 'Quiet pale blue normally. The alert becomes yellow with a thick navy border: shape and colour both change, not colour alone.' },
    { partId: 'clock', text: 'Big clock at 96 px is information, not decoration: waiting people check it constantly.' },
  ],
};

export const REFERENCES: Reference[] = [A, B, C];
