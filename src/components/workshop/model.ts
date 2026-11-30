/** Interface Workshop: data model, colour maths and helpers (no React here). */

export type Kind = 'header' | 'called' | 'queue' | 'legend' | 'wait' | 'notice' | 'clock' | 'footer' | 'text' | 'box';
export type ScreenId = 'wall' | 'phone';

export interface Part {
  id: string;
  kind: Kind;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Lines of text. Queue rows are written "A-28|3|25 min" (ticket | level 1-5 | wait). */
  text: string;
  /** Text colour (hex). */
  fg: string;
  /** Fill colour (hex) or '' for none (the screen colour shows through). */
  bg: string;
  border: string;
  borderW: number;
  radius: number;
  size: number;
  weight: number;
  lh: number;
  align: 'left' | 'center' | 'right';
  pad: number;
  /** Queue and legend: show the level as a word next to its colour. */
  levelWord: boolean;
  /** Notice only: what the banner says when an alert arrives, and how it then looks. */
  alertText?: string;
  alert?: Partial<Pick<Part, 'fg' | 'bg' | 'size' | 'weight' | 'border' | 'borderW'>>;
}

export interface Swatch {
  id: string;
  name: string;
  hex: string;
}

export interface Doc {
  scale: { base: number; ratio: number };
  /** The team's own palette. It starts EMPTY: colours are always chosen from scratch. */
  swatches: Swatch[];
  /** Colours of the five triage levels (1 = immediate ... 5 = non-urgent). */
  levelColors: string[];
  canvasBg: Record<ScreenId, string>;
  parts: Record<ScreenId, Part[]>;
}

export const SCREENS: Record<ScreenId, { label: string; w: number; h: number; cols: number; margin: number; gutter: number }> = {
  wall: { label: 'Wall screen (landscape)', w: 1920, h: 1080, cols: 12, margin: 48, gutter: 24 },
  phone: { label: 'Phone (portrait)', w: 390, h: 844, cols: 4, margin: 16, gutter: 12 },
};

export const LEVEL_WORDS = ['1 Immediate', '2 Very urgent', '3 Urgent', '4 Standard', '5 Non-urgent'];
export const SPACING_SCALE = [4, 8, 16, 24, 32, 48];
export const RATIOS = [1.125, 1.2, 1.25, 1.333, 1.5];

export const KIND_INFO: Record<Kind, { label: string; hint: string }> = {
  header: { label: 'Header', hint: 'Title of the screen' },
  called: { label: 'Now called', hint: 'First line small, second line big' },
  queue: { label: 'Queue list', hint: 'One row per patient: ticket | level 1-5 | wait' },
  legend: { label: 'Level legend', hint: 'What each colour means' },
  wait: { label: 'Wait time', hint: 'First line small, second line big' },
  notice: { label: 'Notice banner', hint: 'Normal message, plus an alert version' },
  clock: { label: 'Clock', hint: 'Time of day' },
  footer: { label: 'Footer note', hint: 'Reassuring instruction' },
  text: { label: 'Text block', hint: 'Any text you want' },
  box: { label: 'Plain box', hint: 'A coloured rectangle' },
};

const DEFAULT_TEXT: Record<Kind, string> = {
  header: 'Emergency Department · Waiting Room',
  called: 'Now called\nA-27 → Room 4',
  queue: 'A-28|3|25 min\nA-29|4|40 min\nA-30|2|10 min\nA-31|5|55 min\nA-32|4|45 min',
  legend: '',
  wait: 'Estimated wait\n25 min',
  notice: 'Water is available at the front desk.',
  clock: '14:32',
  footer: 'Please stay seated. We will call your ticket number.',
  text: 'Text',
  box: '',
};

const DEFAULT_BOX: Record<ScreenId, Record<Kind, [number, number]>> = {
  wall: {
    header: [1824, 96], called: [1054, 280], queue: [1054, 400], legend: [592, 400], wait: [746, 280],
    notice: [1824, 96], clock: [438, 96], footer: [1824, 64], text: [600, 80], box: [400, 200],
  },
  phone: {
    header: [358, 72], called: [358, 140], queue: [358, 260], legend: [358, 220], wait: [358, 120],
    notice: [358, 90], clock: [170, 56], footer: [358, 60], text: [300, 60], box: [200, 120],
  },
};

let counter = 0;
export const newId = (p = 'p') => `${p}${Date.now().toString(36)}${(counter++).toString(36)}`;

export const makePart = (kind: Kind, screen: ScreenId, over: Partial<Part> = {}): Part => {
  const [w, h] = DEFAULT_BOX[screen][kind];
  const big = kind === 'called' || kind === 'wait';
  return {
    id: newId(),
    kind,
    x: SCREENS[screen].margin,
    y: SCREENS[screen].margin,
    w,
    h,
    text: DEFAULT_TEXT[kind],
    fg: '#000000',
    bg: '',
    border: '',
    borderW: 0,
    radius: 0,
    size: screen === 'phone' ? (big ? 40 : 18) : big ? 64 : 28,
    weight: 400,
    lh: 1.4,
    align: 'left',
    pad: 0,
    levelWord: true,
    ...(kind === 'notice' ? { alertText: 'AMBULANCE ENTRANCE MOVED TO GATE B' } : {}),
    ...over,
  };
};

export const emptyDoc = (): Doc => ({
  scale: { base: 32, ratio: 1.25 },
  swatches: [],
  levelColors: ['#999999', '#999999', '#999999', '#999999', '#999999'],
  canvasBg: { wall: '#ffffff', phone: '#ffffff' },
  parts: { wall: [], phone: [] },
});

/** Effective style of a part, taking the alert state into account. */
export const effective = (p: Part, alert: boolean): Part =>
  alert && p.kind === 'notice' ? { ...p, ...(p.alert || {}), text: p.alertText ?? p.text } : p;

/* ------------------------------------------------------------------ colour */

export const isHex = (s: string) => /^#[0-9a-fA-F]{6}$/.test(s);
export const hexToRgb = (hex: string): [number, number, number] => {
  const h = isHex(hex) ? hex : '#000000';
  return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
};
export const rgbToHex = (r: number, g: number, b: number) =>
  '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');

export const rgbToHsl = (r: number, g: number, b: number): [number, number, number] => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l * 100];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h *= 60;
  if (h < 0) h += 360;
  return [h, s * 100, l * 100];
};
export const hslToHex = (h: number, s: number, l: number) => {
  s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
};
export const hexToHsl = (hex: string) => rgbToHsl(...hexToRgb(hex));

export const luminance = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** WCAG 2 contrast ratio, 1 to 21. */
export const contrast = (a: string, b: string) => {
  const la = luminance(a), lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};

/* ------------------------------------------------------------ type + grid */

export const typeScale = (base: number, ratio: number) =>
  [-1, 0, 1, 2, 3].map((k) => Math.round(base * Math.pow(ratio, k)));

export const gridColumns = (screen: ScreenId) => {
  const { w, cols, margin, gutter } = SCREENS[screen];
  const cw = (w - 2 * margin - (cols - 1) * gutter) / cols;
  return Array.from({ length: cols }, (_, i) => ({ left: margin + i * (cw + gutter), right: margin + i * (cw + gutter) + cw }));
};

/** Wall screen assumption used by the checks: 1920 px across a 1.2 m wide display. */
export const MM_PER_PX_WALL = 1200 / 1920;
/** Bare-minimum rule of thumb: about 25 mm of letter height per 10 m of reading distance. */
export const minSizeForDistance = (metres: number) => Math.ceil((2.5 * metres) / (0.7 * MM_PER_PX_WALL));
export const distanceForSize = (px: number) => (0.7 * px * MM_PER_PX_WALL) / 2.5;

/* ------------------------------------------------------------- visual weight */

/** Rough, deterministic estimate of how strongly a text part pulls the eye (bigger = seen earlier). */
export const visualWeight = (p: Part, canvasBg: string, screen: ScreenId): number => {
  const bg = p.bg || canvasBg;
  const c = Math.min(contrast(p.fg, bg), 15);
  const panel = p.bg ? Math.min(contrast(p.bg, canvasBg), 8) : 1;
  const bigLine = p.kind === 'called' || p.kind === 'wait' ? p.size : p.size * 0.9;
  const H = SCREENS[screen].h;
  const pos = 1 + 0.3 * (1 - (p.y + p.h / 2) / H);
  return bigLine * (0.4 + c / 8) * (p.weight >= 700 ? 1.2 : 1) * (1 + (panel - 1) * 0.08) * pos * (p.border && p.borderW >= 3 ? 1.1 : 1);
};

/* --------------------------------------------------------------- storage */

const KEY = 'hci.workshop.v1';
export const loadDoc = (): Doc => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw) as Doc;
      if (d && d.parts && d.swatches) return d;
    }
  } catch {
    /* ignore */
  }
  return emptyDoc();
};
export const saveDoc = (d: Doc) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    /* ignore */
  }
};
