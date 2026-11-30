import React, { useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';

/*
 * GridDemo (Session 7, slide 41).
 * The same six blocks of the NOW screen (header, three oven cards, change banner, footer cue) are drawn on a 12-column grid
 * (station screen 1920 x 1080, gutter 24, margin 32) or on a 4-column grid (phone 390 wide, gutter 16, margin 16).
 * "Placed by eye" puts every block a few pixels off; "Snap to the grid" puts every block on column lines (12 / 4+4+4 / 12).
 * After the first "Snap" the difference is made visible: red edge lines (start edge off a column line), green dashed ghost
 * outlines (where the grid would put the block) and measured numbers computed from the block positions.
 * "Arabic (right to left)" mirrors the whole layout; numbers stay left to right, the arrow mirrors, the check mark does not.
 * AHA: a grid is an invisible structure that makes alignment and reuse easy (one card width, three times);
 * in right-to-left languages the whole layout mirrors.
 * All numbers on the mock-up are illustrative, in our case (session7-case.md, "Grids and layout").
 */

type Layout = 'eye' | 'snap';
type BlockId = 'header' | 'banner' | 'o1' | 'o2' | 'o3' | 'footer';
interface Rect { x: number; y: number; w: number; h: number }
interface Dev { W: number; H: number; margin: number; gutter: number; cols: number; scale: number }

const DESK: Dev = { W: 1920, H: 1080, margin: 32, gutter: 24, cols: 12, scale: 0.5 };
const PHONE: Dev = { W: 390, H: 720, margin: 16, gutter: 16, cols: 4, scale: 0.75 };
const IDS: BlockId[] = ['header', 'banner', 'o1', 'o2', 'o3', 'footer'];

const colW = (d: Dev) => (d.W - 2 * d.margin - (d.cols - 1) * d.gutter) / d.cols;
const colX = (d: Dev, i: number) => d.margin + i * (colW(d) + d.gutter);
const spanW = (d: Dev, n: number) => n * colW(d) + (n - 1) * d.gutter;

function snapped(d: Dev, phone: boolean): Record<BlockId, Rect> {
  const full = (y: number, h: number): Rect => ({ x: colX(d, 0), y, w: spanW(d, d.cols), h });
  if (phone) {
    const c = (y: number): Rect => ({ x: colX(d, 0), y, w: spanW(d, 4), h: 112 });
    return { header: full(16, 72), banner: full(104, 96), o1: c(216), o2: c(344), o3: c(472), footer: full(600, 96) };
  }
  const card = (i: number): Rect => ({ x: colX(d, i * 4), y: 330, w: spanW(d, 4), h: 520 });
  return { header: full(32, 120), banner: full(176, 130), o1: card(0), o2: card(1), o3: card(2), footer: full(874, 174) };
}

const EYE_DESK: Record<BlockId, Rect> = {
  header: { x: 40, y: 30, w: 1840, h: 124 },
  banner: { x: 30, y: 174, w: 1862, h: 134 },
  o1: { x: 38, y: 334, w: 566, h: 512 },
  o2: { x: 652, y: 326, w: 598, h: 528 },
  o3: { x: 1274, y: 336, w: 610, h: 514 },
  footer: { x: 48, y: 880, w: 1810, h: 168 },
};
const EYE_PHONE: Record<BlockId, Rect> = {
  header: { x: 20, y: 18, w: 350, h: 72 },
  banner: { x: 14, y: 106, w: 366, h: 98 },
  o1: { x: 22, y: 218, w: 352, h: 112 },
  o2: { x: 12, y: 342, w: 362, h: 116 },
  o3: { x: 20, y: 474, w: 348, h: 112 },
  footer: { x: 18, y: 602, w: 356, h: 96 },
};

// how far a block is from the grid: start edge to the nearest column line, width to the nearest span of whole columns
function offGrid(d: Dev, r: Rect) {
  let ox = 1e9;
  for (let i = 0; i < d.cols; i++) ox = Math.min(ox, Math.abs(r.x - colX(d, i)));
  let ow = 1e9;
  for (let n = 1; n <= d.cols; n++) ow = Math.min(ow, Math.abs(r.w - spanW(d, n)));
  return { ox, ow, on: ox < 0.5 && ow < 0.5 };
}
function measure(d: Dev, rs: Record<BlockId, Rect>) {
  const edges = new Set(IDS.map((id) => Math.round(rs[id].x)));
  const widths = new Set((['o1', 'o2', 'o3'] as BlockId[]).map((id) => Math.round(rs[id].w)));
  return { edges: edges.size, widths: widths.size, on: IDS.filter((id) => offGrid(d, rs[id]).on).length };
}

const BTN = 'rounded-xl px-4 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[64px] border-2';
const SEL = `${BTN} bg-[#222222] border-[#222222] text-white`;
const OFF = `${BTN} bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;

const Num: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>{children}</span>
);

// content of one block, drawn in canvas pixels
const BlockBody: React.FC<{ id: BlockId; phone: boolean; rtl: boolean }> = ({ id, phone, rtl }) => {
  const t = (fr: string, ar: string) => (rtl ? ar : fr);
  const s = phone ? 0.5 : 1;
  if (id === 'header') {
    return (
      <div className="h-full flex items-center justify-between" style={{ padding: `0 ${40 * s}px` }}>
        <div className="flex items-baseline" style={{ gap: 24 * s }}>
          <span className="font-bold" style={{ fontSize: 72 * s }}>{t('NOW', 'الآن')}</span>
          <span style={{ fontSize: 36 * s, color: '#6E6D70' }}>Fresh Batch</span>
        </div>
        <span className="font-bold" style={{ fontSize: 56 * s }}><Num>03:20</Num></span>
      </div>
    );
  }
  if (id === 'banner') {
    return (
      <div className="h-full bg-[#E5391C] text-white flex items-center justify-between" style={{ padding: `0 ${40 * s}px`, gap: 16 * s }}>
        <div className="flex items-center" style={{ gap: 24 * s }}>
          <span className="font-bold rounded-full bg-white text-[#E5391C]" style={{ fontSize: 44 * s, padding: `${4 * s}px ${22 * s}px` }}>{t('NEW', 'جديد')}</span>
          <span className="font-bold" style={{ fontSize: 56 * s }}>{t('Shop 14: Baguette ', 'المحل 14 · باغيت ')}<Num>+60</Num></span>
        </div>
        <span className="rounded-full bg-white text-[#222222] font-bold flex items-center shrink-0" style={{ fontSize: 44 * s, gap: 12 * s, padding: `${10 * s}px ${phone ? 12 : 30}px` }}>
          <Check style={{ width: 52 * s, height: 52 * s }} strokeWidth={3} />
          {!phone && t('I saw it', 'رأيت')}
        </span>
      </div>
    );
  }
  if (id === 'footer') {
    return (
      <div className="h-full flex items-center" style={{ padding: `0 ${40 * s}px`, gap: 28 * s, flexWrap: phone ? 'wrap' : 'nowrap' }}>
        <span style={{ fontSize: 44 * s, color: '#6E6D70' }}>{t('Pack first', 'التعبئة أولا')}</span>
        <span className="font-bold flex items-center" style={{ fontSize: 52 * s, gap: 24 * s }}>
          {t('Shop ', 'المحل ')}<Num>14</Num>
          <ArrowRight style={{ width: 56 * s, height: 56 * s, transform: rtl ? 'scaleX(-1)' : undefined }} strokeWidth={3} />
          {t('Shop ', 'المحل ')}<Num>22</Num>
        </span>
      </div>
    );
  }
  const n = id === 'o1' ? 1 : id === 'o2' ? 2 : 3;
  const prod = [t('Baguette', 'باغيت'), t('Croissant', 'كرواسون'), t('Brioche', 'بريوش')][n - 1];
  const qty = [240, 120, 90][n - 1];
  const min = [6, 14, 31][n - 1];
  if (phone) {
    return (
      <div className="h-full flex items-center justify-between" style={{ padding: '0 20px' }}>
        <div>
          <div className="font-bold" style={{ fontSize: 24 }}>{t('Oven ', 'الفرن ')}<Num>{n}</Num></div>
          <div style={{ fontSize: 28 }}>{prod}</div>
        </div>
        <div className="text-end">
          <div className="font-bold leading-none" style={{ fontSize: 56 }}><Num>{qty}</Num></div>
          <div style={{ fontSize: 24, color: '#6E6D70' }}><Num>{min} min</Num></div>
        </div>
      </div>
    );
  }
  return (
    <div className="h-full flex flex-col justify-between" style={{ padding: 40 }}>
      <div>
        <div className="font-bold" style={{ fontSize: 52 }}>{t('Oven ', 'الفرن ')}<Num>{n}</Num></div>
        <div style={{ fontSize: 56 }}>{prod}</div>
      </div>
      <div className="font-bold leading-none" style={{ fontSize: 190 }}><Num>{qty}</Num></div>
      <div className="font-bold" style={{ fontSize: 64, color: '#E5391C' }}><Num>{min} min</Num></div>
    </div>
  );
};

export const GridDemo: React.FC = () => {
  const [layout, setLayout] = useState<Layout>('eye');
  const [revealed, setRevealed] = useState(false); // the comparison appears only after the first "Snap"
  const [phone, setPhone] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [grid, setGrid] = useState(true);

  const d = phone ? PHONE : DESK;
  const snap = snapped(d, phone);
  const eye = phone ? EYE_PHONE : EYE_DESK;
  const cur = layout === 'snap' ? snap : eye;
  const mEye = measure(d, eye);
  const mSnap = measure(d, snap);
  const cw = colW(d);

  const mx = (r: Rect): Rect => (rtl ? { ...r, x: d.W - r.x - r.w } : r);
  const startX = (r: Rect) => (rtl ? d.W - r.x : r.x);

  const reset = () => {
    setLayout('eye');
    setRevealed(false);
    setPhone(false);
    setRtl(false);
    setGrid(true);
  };

  const msg =
    !revealed
      ? 'Think in silence: do these blocks line up? Look at their left edges and at the three card widths.'
      : layout === 'eye'
        ? 'Placed by eye: each block starts in a slightly different place. Red line = start edge off a column line. Green dashed outline = where the grid puts it.'
        : phone
          ? 'Snapped: every block spans all 4 columns, so everything shares the same two edges.'
          : 'Snapped: every edge sits on a column line and the three cards share one width (4 columns), so one card design is reused three times.';

  const dimLine = phone
    ? 'Phone 390 px wide: 4 columns, gutter 16, margin 16'
    : 'Station screen 1920 x 1080: 12 columns, gutter 24, margin 32';

  const frameW = 960;
  const frameH = 540;

  return (
    <div className="flex-1 min-h-0 flex gap-5 p-4 text-[#222222]">
      {/* LEFT: the screen on its grid */}
      <div className="shrink-0 flex flex-col gap-1.5" style={{ width: frameW }}>
        <div className="text-[24px] font-bold text-[#525254] h-[32px] truncate">{dimLine}</div>
        <div className="relative rounded-xl bg-[#2B2B2B] overflow-hidden" style={{ width: frameW, height: frameH }}>
          <div
            className="absolute overflow-hidden bg-[#FFFBF5]"
            style={{
              width: d.W,
              height: d.H,
              left: phone ? 70 : 0,
              top: 0,
              transform: `scale(${d.scale})`,
              transformOrigin: 'top left',
              direction: rtl ? 'rtl' : 'ltr',
              borderRadius: phone ? 28 : 0,
            }}
            lang={rtl ? 'ar' : 'fr'}
          >
            {/* blocks */}
            {IDS.map((id) => {
              const r = mx(cur[id]);
              const isBanner = id === 'banner';
              return (
                <div
                  key={id}
                  className={`absolute overflow-hidden ${isBanner ? '' : 'bg-white'}`}
                  style={{
                    left: r.x,
                    top: r.y,
                    width: r.w,
                    height: r.h,
                    border: isBanner ? 'none' : `${phone ? 3 : 4}px solid #222222`,
                    borderRadius: phone ? 14 : 24,
                    transition: 'left 700ms ease, top 700ms ease, width 700ms ease, height 700ms ease',
                  }}
                >
                  <BlockBody id={id} phone={phone} rtl={rtl} />
                </div>
              );
            })}

            {/* ghost outlines: where the grid would put each block */}
            {revealed && layout === 'eye' && IDS.map((id) => {
              const r = mx(snap[id]);
              return (
                <div
                  key={`g-${id}`}
                  className="absolute pointer-events-none"
                  style={{ left: r.x, top: r.y, width: r.w, height: r.h, border: `${phone ? 3 : 5}px dashed #16A34A`, borderRadius: phone ? 14 : 24 }}
                />
              );
            })}

            {/* grid overlay */}
            {grid && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 bottom-0 left-0" style={{ width: d.margin, background: 'rgba(80,80,80,0.22)' }} />
                <div className="absolute top-0 bottom-0 right-0" style={{ width: d.margin, background: 'rgba(80,80,80,0.22)' }} />
                {Array.from({ length: d.cols }, (_, i) => {
                  const x = mx({ x: colX(d, i), y: 0, w: cw, h: 0 }).x;
                  return (
                    <div key={i} className="absolute top-0 bottom-0 text-center" style={{ left: x, width: cw, background: 'rgba(37,99,235,0.13)', borderLeft: '2px solid rgba(37,99,235,0.55)', borderRight: '2px solid rgba(37,99,235,0.55)' }}>
                      <span className="font-bold" style={{ fontSize: phone ? 22 : 28, color: '#1D4ED8' }}>{i + 1}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* start-edge guides */}
            {revealed && IDS.map((id) => {
              const on = offGrid(d, cur[id]).on;
              return (
                <div
                  key={`e-${id}`}
                  className="absolute pointer-events-none"
                  style={{
                    left: startX(cur[id]) - 2,
                    top: cur[id].y,
                    height: cur[id].h,
                    width: 0,
                    borderLeft: `${phone ? 4 : 5}px ${on ? 'solid #16A34A' : 'solid #DC2626'}`,
                    transition: 'left 700ms ease, top 700ms ease, height 700ms ease',
                  }}
                />
              );
            })}
          </div>
          {phone && (
            <div className="absolute text-[24px] leading-snug text-stone-200" style={{ left: 70 + PHONE.W * PHONE.scale + 40, right: 30, top: 40 }}>
              Same six blocks, now on the phone (Nadia, at home).<br />
              <span className="text-stone-400">4 columns: every block spans all 4.</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-5 text-[22px] text-[#525254] h-[32px]">
          <span className="flex items-center gap-2"><span className="inline-block w-5 h-5 rounded-sm" style={{ background: 'rgba(37,99,235,0.35)' }} />Column ({d.cols})</span>
          <span className="flex items-center gap-2"><span className="inline-block w-5 h-5 rounded-sm border-2 border-stone-300 bg-white" />Gutter {d.gutter} (the gap between columns)</span>
          <span className="flex items-center gap-2"><span className="inline-block w-5 h-5 rounded-sm" style={{ background: 'rgba(80,80,80,0.4)' }} />Margin {d.margin}</span>
        </div>
      </div>

      {/* RIGHT: controls and measures */}
      <div className="flex flex-col min-h-0 flex-1 gap-2">
        <div className="grid grid-cols-2 gap-2">
          <button className={layout === 'eye' ? SEL : OFF} onClick={() => setLayout('eye')}>Placed by eye</button>
          <button
            className={layout === 'snap' ? SEL : OFF}
            onClick={() => {
              setLayout('snap');
              setRevealed(true);
            }}
          >
            Snap to the grid
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button className={phone ? SEL : OFF} onClick={() => setPhone(!phone)}>
            Phone (4 columns){phone && <Check size={24} />}
          </button>
          <button className={rtl ? SEL : OFF} onClick={() => setRtl(!rtl)}>
            Arabic (right to left){rtl && <Check size={24} />}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button className={grid ? SEL : OFF} onClick={() => setGrid(!grid)}>
            Show the grid{grid && <Check size={24} />}
          </button>
          <button className={OFF} onClick={reset}>
            <RotateCcw size={22} /> Reset
          </button>
        </div>

        <div className="rounded-xl border border-[#E8E2D9] bg-white px-4 py-2">
          <div className="grid items-center text-[22px] text-[#525254] font-bold" style={{ gridTemplateColumns: '1fr 150px 150px' }}>
            <span>Measured on this screen</span>
            <span className={`text-center ${layout === 'eye' ? 'text-[#222222]' : ''}`}>By eye</span>
            <span className={`text-center ${layout === 'snap' ? 'text-[#222222]' : ''}`}>On the grid</span>
          </div>
          {[
            { label: 'Different start edges', a: String(mEye.edges), b: String(mSnap.edges) },
            { label: 'Different card widths', a: String(mEye.widths), b: String(mSnap.widths) },
            { label: 'Blocks on the grid', a: `${mEye.on} of 6`, b: `${mSnap.on} of 6` },
          ].map((r) => (
            <div key={r.label} className="grid items-center h-[42px] border-t border-[#F0EBE3]" style={{ gridTemplateColumns: '1fr 150px 150px' }}>
              <span className="text-[24px]">{r.label}</span>
              <span className={`text-center text-[28px] font-bold ${revealed ? 'text-red-700' : 'text-[#A8A29E]'}`}>{revealed ? r.a : '?'}</span>
              <span className={`text-center text-[28px] font-bold ${revealed ? 'text-emerald-700' : 'text-[#A8A29E]'}`}>{revealed ? r.b : '?'}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#E8E2D9] bg-[#FAF9F6] px-4 py-2 text-[24px] leading-snug flex-1 min-h-0 overflow-hidden">
          <div className={revealed ? 'font-bold' : 'text-[#525254]'}>{msg}</div>
          {rtl && (
            <div className="mt-1.5 text-[24px] text-[#525254] leading-snug">
              <b className="text-[#222222]">Mirrored:</b> header, card order, the arrow.{' '}
              <b className="text-[#222222]">Not mirrored:</b> numbers (240, 14 min), the check mark.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
