import React, { useState } from 'react';
import { Check, Flame, AlertTriangle, Bell, Eye, RotateCcw, Sparkles, Users, UserRound } from 'lucide-react';

// AHA: colour is never alone. With colour only, READY (green) and LATE (amber) turn into the same muddy yellow for a
// red-green colour-blind reader (and into the same grey in "Grey"); with icon + word they stay different.
// The "look alike" verdicts are COMPUTED from the transformed colours. The red-green simulation is an APPROXIMATION
// (Machado et al. 2009, deuteranopia, full severity, applied in linear RGB). The staff count is illustrative,
// in our case: about 1 in 12 men are red-green colour-blind. The ovens and quantities are illustrative mock-ups.

type Vision = 'normal' | 'sim' | 'grey';
type View = 'both' | 'colour' | 'full';

const M = [
  [0.367322, 0.860646, -0.227968],
  [0.280085, 0.672501, 0.047413],
  [-0.01182, 0.04294, 0.968881],
];
const hex2 = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
const lin = (v: number) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const enc = (v: number) => { const x = Math.max(0, Math.min(1, v)); return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055)); };
const toRgb = (h: string, vision: Vision): [number, number, number] => {
  const c = hex2(h);
  if (vision === 'normal') return c;
  if (vision === 'grey') { const g = Math.round(0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]); return [g, g, g]; }
  const l = c.map(lin);
  return M.map((r) => enc(r[0] * l[0] + r[1] * l[1] + r[2] * l[2])) as [number, number, number];
};
const toHex = (c: [number, number, number]) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
const tf = (h: string, vision: Vision) => toHex(toRgb(h, vision));
const dist = (a: string, b: string, vision: Vision) => {
  const x = toRgb(a, vision), y = toRgb(b, vision);
  return Math.sqrt((x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2);
};
const ALIKE_BELOW = 45; // colour distance (0-441) under which two colours count as "look alike"

const COLOURS = {
  READY: '#6FAE2E',
  BAKING: '#2F6FDB',
  LATE: '#C98A1B',
  CHANGE: '#D32F2F',
};
const INK = { READY: '#1A1A1A', BAKING: '#FFFFFF', LATE: '#1A1A1A', CHANGE: '#FFFFFF' };

type Oven = { n: number; item: string; qty: number; status: 'READY' | 'BAKING' | 'LATE' };
const OVENS: Oven[] = [
  { n: 1, item: 'Baguette', qty: 200, status: 'READY' },
  { n: 2, item: 'Croissant', qty: 120, status: 'BAKING' },
  { n: 3, item: 'Pain', qty: 80, status: 'LATE' },
];
const ICON = { READY: Check, BAKING: Flame, LATE: AlertTriangle };

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;
const seg = (on: boolean) => `${BTN} border ${on ? 'bg-[#222222] text-white border-[#222222]' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`;

const css = `
@keyframes crPop { 0% { opacity: 0; transform: translateY(8px) scale(.9); } 100% { opacity: 1; transform: none; } }
.cr-pop { animation: crPop 400ms cubic-bezier(.2,.9,.3,1.2) both; }
`;

const Screen: React.FC<{ full: boolean; vision: Vision }> = ({ full, vision }) => {
  const c = (h: string) => tf(h, vision);
  return (
    <div className="rounded-xl border-4 border-[#222222] bg-white p-3 flex flex-col gap-3 flex-1 min-h-0" style={{ filter: 'none', backgroundColor: c('#FFFFFF') }}>
      <div className="grid grid-cols-3 gap-3 flex-1 min-h-0">
        {OVENS.map((o) => {
          const Icon = ICON[o.status];
          return (
            <div key={o.n} className="rounded-lg border-2 flex flex-col overflow-hidden min-h-0" style={{ borderColor: c('#B5B0A8') }}>
              <div className="px-3 py-1 text-[22px] leading-tight font-bold" style={{ color: c('#222222') }}>
                Oven {o.n}: {o.item} {o.qty}
              </div>
              <div
                className="flex-1 min-h-[70px] flex items-center justify-center gap-2 text-[34px] font-bold transition-colors duration-500"
                style={{ backgroundColor: c(COLOURS[o.status]), color: c(INK[o.status]) }}
              >
                {full && (<><Icon className="w-9 h-9" strokeWidth={3} />{o.status}</>)}
              </div>
            </div>
          );
        })}
      </div>
      <div
        className="rounded-lg h-[64px] flex-shrink-0 flex items-center gap-3 px-4 text-[28px] font-bold transition-colors duration-500"
        style={{ backgroundColor: c(COLOURS.CHANGE), color: c(INK.CHANGE) }}
      >
        {full && (<><Bell className="w-8 h-8" strokeWidth={3} />NEW: shop 14 +60 baguettes</>)}
      </div>
    </div>
  );
};

export const ColourRolesDemo: React.FC = () => {
  const [view, setView] = useState<View>('both');
  const [vision, setVision] = useState<Vision>('normal');
  const [counted, setCounted] = useState(false);
  const reset = () => { setView('both'); setVision('normal'); setCounted(false); };

  const alike = dist(COLOURS.READY, COLOURS.LATE, vision) < ALIKE_BELOW;
  const altNote = vision === 'normal' ? '' : vision === 'sim' ? 'red-green simulation (approx.)' : 'grey: no colour at all';

  const panes: { key: 'colour' | 'full'; title: string }[] = [];
  if (view !== 'full') panes.push({ key: 'colour', title: 'Colour only' });
  if (view !== 'colour') panes.push({ key: 'full', title: 'Colour + icon + word' });

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>

      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <span className="text-[24px] text-[#525254]">Screen:</span>
        <button onClick={() => setView('both')} className={seg(view === 'both')}>Side by side</button>
        <button onClick={() => setView('colour')} className={seg(view === 'colour')}>Colour only</button>
        <button onClick={() => setView('full')} className={seg(view === 'full')}>Colour + icon + word</button>
        <span className="text-[24px] text-[#525254] ml-3">Eyes:</span>
        <button onClick={() => setVision('normal')} className={seg(vision === 'normal')}><Eye className="w-6 h-6" />Normal</button>
        <button onClick={() => setVision('sim')} className={seg(vision === 'sim')}>Red-green</button>
        <button onClick={() => setVision('grey')} className={seg(vision === 'grey')}>Grey</button>
        <div className="flex-1" />
        <button onClick={() => setCounted(true)} disabled={counted} className={PRIMARY}><Users className="w-6 h-6" />Count the staff</button>
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className={`flex-1 min-h-0 grid gap-4 ${panes.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {panes.map((p) => {
          const full = p.key === 'full';
          const confused = !full && vision !== 'normal' && alike;
          return (
            <div key={p.key} className="rounded-2xl border-2 border-[#E8E2D9] bg-[#FAF9F6] flex flex-col min-h-0 overflow-hidden">
              <div className="h-[52px] flex-shrink-0 px-4 flex items-center gap-3 bg-[#F5F2ED] border-b border-[#E8E2D9]">
                <span className="text-[26px] font-bold text-[#222222] whitespace-nowrap">{p.title}</span>
                <span className="text-[22px] text-[#525254] truncate">{altNote || 'normal vision'}</span>
              </div>
              <div className="p-3 flex flex-col gap-2 flex-1 min-h-0">
                <Screen full={full} vision={vision} />
                <div className="h-[56px] flex-shrink-0 flex items-center gap-3">
                  {vision === 'normal' ? (
                    <span className="text-[24px] text-[#525254]">{full ? 'READY, BAKING, LATE: named and marked.' : 'Green, blue, amber, red: you tell them by colour.'}</span>
                  ) : confused ? (
                    <span className="cr-pop whitespace-nowrap text-[24px] font-bold rounded-xl border-2 border-red-300 bg-red-50 text-red-700 px-3 py-1.5">READY and LATE look alike</span>
                  ) : (
                    <span className="cr-pop whitespace-nowrap text-[24px] font-bold rounded-xl border-2 border-emerald-300 bg-emerald-50 text-emerald-800 px-3 py-1.5">
                      {full ? 'READY and LATE stay different' : 'READY and LATE still differ'}
                    </span>
                  )}
                  {counted && (
                    <span className="cr-pop ml-auto flex items-center gap-1" aria-label="8 staff">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <UserRound key={i} className="w-7 h-7" style={{ color: !full && i === 0 ? '#B91C1C' : '#9A958C' }} strokeWidth={!full && i === 0 ? 3 : 2} />
                      ))}
                      <b className="text-[24px] ml-1 whitespace-nowrap">{full ? '0 of 8' : '1 of 8'} confuse</b>
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={`h-[72px] flex-shrink-0 rounded-2xl border px-6 flex items-center gap-4 text-[28px] leading-[1.2] ${counted ? 'border-[#FAD6CF] bg-[#FDF5F3] text-[#222222]' : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#525254]'}`}>
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        {counted ? (
          <span>In simulation, <b>1 of 8</b> staff would confuse READY and LATE with colour only: <b>0</b> with icon + word. <span className="text-[24px] text-[#525254]">(Illustrative: about 1 in 12 men.)</span></span>
        ) : vision === 'normal' ? (
          <span><b className="text-[#E5391C]">Think in silence:</b> now look through the eyes of a colour-blind baker. What changes?</span>
        ) : (
          <span>Colour <b>never alone</b>: add an icon and a word. <span className="text-[24px] text-[#525254]">The simulation is an approximation.</span></span>
        )}
      </div>
    </div>
  );
};
