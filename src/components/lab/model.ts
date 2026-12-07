/** Prototype Lab: data model, defaults, storage (no React here). Colour maths come from the Interface Workshop. */
import { SPACING_SCALE, contrast, typeScale } from '../workshop/model';

export { SPACING_SCALE, contrast, typeScale };
export { RATIOS } from '../workshop/model';

export type Fidelity = 'low' | 'mid' | 'high';
export type FormatId = 'phone' | 'wall';
export type Kind = 'button' | 'text' | 'input' | 'row' | 'banner' | 'chip' | 'box' | 'area';
export type Role = 'neutral' | 'main' | 'ready' | 'late' | 'change';
export type StateId = 'ready' | 'working' | 'done' | 'failed' | 'offline' | 'empty';
export type TokenColour = 'text' | 'background' | 'surface' | 'line' | 'main' | 'ready' | 'late' | 'change';

export const STATES: StateId[] = ['ready', 'working', 'done', 'failed', 'offline', 'empty'];
export const ROLES: Role[] = ['neutral', 'main', 'ready', 'late', 'change'];
export const TOKEN_COLOURS: TokenColour[] = ['text', 'background', 'surface', 'line', 'main', 'ready', 'late', 'change'];
/** What each shared palette colour is for (shown in the Tokens tab). */
const EMPTY_COLOURS: Record<TokenColour, string> = { text: '', background: '', surface: '', line: '', main: '', ready: '', late: '', change: '' };
export const TOKEN_HELP: Record<TokenColour, string> = {
  text: 'text (all words)',
  background: 'background (the whole screen only)',
  surface: 'surface (fill of buttons, chips, banners, cards)',
  line: 'line (borders and outlines of parts)',
  main: 'main (role: actions, brand)',
  ready: 'ready (role: done, OK)',
  late: 'late (role: warning)',
  change: 'change (role: needs action now)',
};
export const MAX_FRAMES = 8;

export interface Part {
  id: string;
  kind: Kind;
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  size: number;
  weight: number;
  align: 'left' | 'center' | 'right';
  /** Padding in px; undefined = from the fidelity style (HIGH: the inside-space token). */
  pad?: number;
  /** Corner radius in px; undefined = none in LOW/MID, the radius token in HIGH. */
  radius?: number;
  role: Role;
  /** HIGH only, this part only: own fill, text and border colours ('' or undefined = from the role and tokens). */
  fill?: string;
  ink?: string;
  edge?: string;
  /** HIGH only, this part only: more freedom. */
  font?: 'sans' | 'serif' | 'mono' | 'round';
  borderW?: number;
  lh?: number;
  valign?: 'top' | 'middle' | 'bottom';
  shadow?: boolean;
  /** Clickable: a hotspot. */
  hot: boolean;
  /** Target frame id ('' = stay on this frame). */
  to: string;
  /** State to show after the click ('' = no state change; the target then starts in "ready"). */
  setState: '' | StateId;
}

export interface Override {
  text?: string;
  hide?: boolean;
}

export interface Frame {
  id: string;
  name: string;
  parts: Part[];
  /** State variants of this frame; "ready" is the base. */
  states: Partial<Record<StateId, Record<string, Override>>>;
}

export interface Tokens {
  /** The team's palette roles. They start EMPTY: '' = not chosen yet. */
  colours: Record<TokenColour, string>;
  base: number;
  ratio: number;
  /** Inside spacing (padding) from the spacing scale. */
  inside: number;
  radius: number;
}

export interface Run {
  id: string;
  at: number;
  task: string;
  completed: boolean;
  ms: number;
  clicks: number;
  wrong: number;
  steps: number;
  fidelity: Fidelity;
}

export interface Doc {
  format: FormatId;
  cols: 4 | 12;
  frames: Frame[];
  tokens: Tokens;
  packs: { structure: string; interaction: string; iface: string };
  task: string;
  runs: Run[];
  wantedStates: StateId[];
}

export const FORMATS: Record<FormatId, { label: string; w: number; h: number }> = {
  phone: { label: 'Phone (390 x 844)', w: 390, h: 844 },
  wall: { label: 'Wall (1920 x 1080)', w: 1920, h: 1080 },
};

export const KINDS: Kind[] = ['button', 'text', 'input', 'row', 'banner', 'chip', 'box'];
export const KIND_INFO: Record<Kind, { label: string; hint: string }> = {
  button: { label: 'Button', hint: 'Something to press' },
  text: { label: 'Text', hint: 'Words only' },
  input: { label: 'Input box', hint: 'A place to type or choose' },
  row: { label: 'List row', hint: 'One line of a list' },
  banner: { label: 'Banner', hint: 'A message across the screen' },
  chip: { label: 'Chip', hint: 'A small status word' },
  box: { label: 'Box', hint: 'A group or a card' },
  area: { label: 'Hotspot area', hint: 'Invisible area that reacts to a click' },
};

export const STATE_HINT: Record<StateId, string> = {
  ready: 'Ready (the base look)',
  working: 'Working',
  done: 'Done',
  failed: 'Failed',
  offline: 'Offline',
  empty: 'Empty',
};

let counter = 0;
export const uid = (p = 'p') => `${p}${Date.now().toString(36)}${(counter++).toString(36)}`;

export const gridOf = (format: FormatId, cols: 4 | 12) => {
  const { w } = FORMATS[format];
  const margin = format === 'phone' ? 16 : 48;
  const gutter = format === 'phone' ? (cols === 4 ? 12 : 4) : cols === 4 ? 32 : 24;
  const cw = (w - 2 * margin - (cols - 1) * gutter) / cols;
  return { margin, gutter, cols: Array.from({ length: cols }, (_, i) => ({ left: margin + i * (cw + gutter), right: margin + i * (cw + gutter) + cw })) };
};

/** One size used by LOW for every part. */
export const lowSize = (f: FormatId) => (f === 'phone' ? 16 : 32);
export const lowPad = (f: FormatId) => (f === 'phone' ? 8 : 16);

const BASE: Record<Kind, { w: number; h: number; text: string; size: number; weight: number; align: Part['align']; radius?: number }> = {
  button: { w: 200, h: 48, text: 'Button', size: 16, weight: 600, align: 'center' },
  text: { w: 200, h: 32, text: 'Text', size: 16, weight: 400, align: 'left' },
  input: { w: 260, h: 48, text: 'Input', size: 16, weight: 400, align: 'left' },
  row: { w: 358, h: 48, text: 'List row', size: 16, weight: 400, align: 'left' },
  banner: { w: 358, h: 64, text: 'Banner', size: 16, weight: 600, align: 'left' },
  chip: { w: 96, h: 32, text: 'Chip', size: 13, weight: 600, align: 'center', radius: 999 },
  box: { w: 200, h: 120, text: '', size: 16, weight: 400, align: 'left' },
  area: { w: 120, h: 60, text: '', size: 16, weight: 400, align: 'left' },
};

export const makePart = (kind: Kind, format: FormatId, over: Partial<Part> = {}): Part => {
  const b = BASE[kind];
  const k = format === 'wall' ? 2.5 : 1;
  const s = format === 'wall' ? 2 : 1;
  const m = format === 'phone' ? 16 : 48;
  return {
    id: uid(),
    kind,
    x: m,
    y: m,
    w: Math.round(b.w * k),
    h: Math.round(b.h * k),
    text: b.text,
    size: Math.round(b.size * s),
    weight: b.weight,
    align: b.align,
    ...(b.radius !== undefined ? { radius: b.radius } : {}),
    role: 'neutral',
    hot: kind === 'area',
    to: '',
    setState: '',
    ...over,
  };
};

export const makeFrame = (name: string, parts: Part[] = []): Frame => ({ id: uid('f'), name, parts, states: {} });

export const defaultTokens = (format: FormatId): Tokens => ({
  colours: { text: '', background: '', surface: '', line: '', main: '', ready: '', late: '', change: '' },
  base: format === 'phone' ? 16 : 32,
  ratio: 1.25,
  inside: 8,
  radius: 8,
});

export const emptyDoc = (format: FormatId = 'phone'): Doc => ({
  format,
  cols: format === 'phone' ? 4 : 12,
  frames: [makeFrame('Screen 1')],
  tokens: defaultTokens(format),
  packs: { structure: '', interaction: '', iface: '' },
  task: '',
  runs: [],
  wantedStates: ['done', 'failed'],
});

/* ------------------------------------------------------------ states */

export interface Shown {
  p: Part;
  hidden: boolean;
}

/** The parts of a frame as they look in a given state (text overrides applied; hidden ones flagged). */
export const shownParts = (frame: Frame, state: StateId): Shown[] => {
  const ov = state === 'ready' ? undefined : frame.states[state];
  return frame.parts.map((p) => {
    const o = ov?.[p.id];
    return { p: o?.text !== undefined ? { ...p, text: o.text } : p, hidden: !!o?.hide };
  });
};

export const hasState = (frame: Frame, s: StateId) => s === 'ready' || !!frame.states[s];

/* ------------------------------------------------------------ look (fidelity layer) */

export interface Look {
  fg: string;
  bg: string;
  border: string;
  borderW: number;
  /** Only a line under the part (list rows). */
  underline: boolean;
  radius: number;
  size: number;
  weight: number;
  align: Part['align'];
  pad: number;
  font: string;
  lh?: number;
  valign?: 'top' | 'middle' | 'bottom';
  shadow?: boolean;
}

export const FONTS: Record<NonNullable<Part['font']>, { label: string; css: string }> = {
  sans: { label: 'Sans', css: "Inter, 'Segoe UI', system-ui, sans-serif" },
  serif: { label: 'Serif', css: "Georgia, 'Times New Roman', serif" },
  mono: { label: 'Mono', css: "Consolas, 'Courier New', monospace" },
  round: { label: 'Rounded', css: "'Trebuchet MS', Verdana, sans-serif" },
};
const SYS = "Arial, 'Helvetica Neue', Helvetica, sans-serif";
const HIGH_FONT = "Inter, 'Segoe UI', system-ui, sans-serif";

export const frameBg = (doc: Doc, fid: Fidelity) => (fid === 'high' ? doc.tokens.colours.background || '#ffffff' : '#ffffff');

/** Of the team's text and background colours, the one that reads best on `c`. */
export const onColour = (doc: Doc, c: string) => {
  const t = doc.tokens.colours.text || '#000000';
  const b = doc.tokens.colours.background || '#ffffff';
  return contrast(t, c) >= contrast(b, c) ? t : b;
};

const baseLook = (p: Part, doc: Doc, fid: Fidelity): Look => {
  const f = doc.format;
  if (fid === 'low') {
    return { fg: '#333333', bg: '#e6e6e6', border: '#666666', borderW: 2, underline: false, radius: 0, size: lowSize(f), weight: 400, align: 'left', pad: lowPad(f), font: SYS };
  }
  if (fid === 'mid') {
    const base: Look = { fg: '#222222', bg: '', border: '', borderW: 0, underline: false, radius: p.radius ?? 0, size: p.size, weight: p.weight, align: p.align, pad: p.pad ?? lowPad(f), font: SYS };
    switch (p.kind) {
      case 'button': return { ...base, bg: '#d4d4d4', border: '#444444', borderW: 2 };
      case 'input': return { ...base, bg: '#ffffff', border: '#666666', borderW: 2, fg: '#444444' };
      case 'row': return { ...base, border: '#999999', borderW: 1, underline: true };
      case 'banner': return { ...base, bg: '#555555', fg: '#ffffff' };
      case 'chip': return { ...base, bg: '#eeeeee', border: '#777777', borderW: 1 };
      case 'box': return { ...base, bg: '#f0f0f0', border: '#aaaaaa', borderW: 1 };
      default: return base;
    }
  }
  const t = doc.tokens;
  const T = t.colours.text || '#000000';
  const S = t.colours.surface || '';
  const LN = t.colours.line || T;
  const rc = p.role !== 'neutral' ? t.colours[p.role] : '';
  const base: Look = { fg: T, bg: '', border: '', borderW: 0, underline: false, radius: p.radius ?? t.radius, size: p.size, weight: p.weight, align: p.align, pad: p.pad ?? t.inside, font: HIGH_FONT };
  switch (p.kind) {
    case 'button': return rc ? { ...base, bg: rc, fg: onColour(doc, rc) } : { ...base, bg: S, border: LN, borderW: 2 };
    case 'input': return { ...base, bg: '#ffffff', border: rc || LN, borderW: 2 };
    case 'row': return { ...base, border: rc || LN, borderW: rc ? 3 : 1, underline: true };
    case 'banner': return rc ? { ...base, bg: rc, fg: onColour(doc, rc) } : { ...base, bg: S, border: LN, borderW: 2 };
    case 'chip': return rc ? { ...base, bg: rc, fg: onColour(doc, rc) } : { ...base, bg: S, border: LN, borderW: 1 };
    case 'box': return rc ? { ...base, bg: rc, fg: onColour(doc, rc) } : { ...base, bg: S, border: LN, borderW: 1 };
    default: return rc ? { ...base, fg: rc } : base;
  }
};

/** The look of a part: the fidelity style, then (HIGH only) the part's own colours on top. Never touches other parts or the screen. */
export const lookOf = (p: Part, doc: Doc, fid: Fidelity): Look => {
  const L = baseLook(p, doc, fid);
  if (fid !== 'high') return L;
  const out: Look = { ...L };
  if (p.font) out.font = FONTS[p.font].css;
  if (p.lh) out.lh = p.lh;
  if (p.valign) out.valign = p.valign;
  if (p.shadow) out.shadow = true;
  if (p.borderW !== undefined) {
    out.borderW = p.borderW;
    if (p.borderW > 0 && !out.border) out.border = out.fg;
  }
  if (p.fill && p.kind !== 'input') {
    out.bg = p.fill;
    out.fg = onColour(doc, p.fill);
  }
  if (p.ink) out.fg = p.ink;
  if (p.edge) {
    out.border = p.edge;
    if (!out.borderW) out.borderW = 2;
  }
  return out;
};

/* ------------------------------------------------------------ storage */

const KEY = 'hci.lab.v1';
export const loadDoc = (): Doc => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw) as Doc;
      if (d && Array.isArray(d.frames) && d.frames.length && d.tokens && d.packs) return { ...d, tokens: { ...d.tokens, colours: { ...EMPTY_COLOURS, ...d.tokens.colours } } };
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

export const scaleOf = (t: Tokens) => typeScale(t.base, t.ratio);
export const fmtMs = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
