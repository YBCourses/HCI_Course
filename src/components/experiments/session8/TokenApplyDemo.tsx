import React, { useState } from 'react';
import { Wand2, Undo2, RotateCcw, Sparkles, CloudFog, Check, X, Flame, AlertTriangle } from 'lucide-react';
import { contrast, hexToRgb, rgbToHex } from '../../workshop/model';

// AHA: the LOOK is a layer of design tokens applied LAST. The grey mid-fidelity screen already has the structure,
// the words and the states; if the tokens are good (and checked), one click restyles everything, and each token
// family (type, colour, spacing) changes one visible thing. Contrast ratios are computed live (WCAG formula from
// workshop/model.ts), never hard-coded. Tokens from session8-case.md; chip and card colours are illustrative.
// The station screen drawn here is a mock-up at about 60 % of real size (its own sizes are the subject).

const T = {
  main: '#E5391C', text: '#222222', ready: '#1B7F4B', baking: '#2F6FDB', late: '#B26A00', change: '#C0261B',
  page: '#FFFFFF', card: '#F7F4EE', white: '#FFFFFF',
};
const HAZE = '#D0D0D0';
const HAZE_AMOUNT = 0.4;
const mixHex = (a: string, b: string, t: number) => {
  const A = hexToRgb(a), B = hexToRgb(b);
  return rgbToHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
};

type Flags = { type: boolean; colour: boolean; spacing: boolean };
const NONE: Flags = { type: false, colour: false, spacing: false };
const ALL: Flags = { type: true, colour: true, spacing: true };

type OvenRow = { n: number; item: string; qty: number; timer: string; status: 'READY' | 'BAKING' | 'LATE' };
const OVENS: OvenRow[] = [
  { n: 1, item: 'Baguette', qty: 200, timer: '06 min', status: 'READY' },
  { n: 2, item: 'Croissant', qty: 120, timer: '14 min', status: 'BAKING' },
  { n: 3, item: 'Brioche', qty: 90, timer: '33 min', status: 'LATE' },
];
const ICON = { READY: Check, BAKING: Flame, LATE: AlertTriangle };

// text / background pairs of the token panel (illustrative use)
const PAIRS = [
  { name: 'Body text on card', fg: T.text, bg: T.card, big: false },
  { name: 'Banner: white on change red', fg: T.white, bg: T.change, big: false },
  { name: 'Button: white on main', fg: T.white, bg: T.main, big: true },
  { name: 'READY chip: white on green', fg: T.white, bg: T.ready, big: false },
  { name: 'BAKING chip: white on blue', fg: T.white, bg: T.baking, big: false },
  { name: 'LATE chip: white on amber', fg: T.white, bg: T.late, big: false },
];

const BTN = 'rounded-xl px-4 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white`;
const OPT = `${BTN} bg-white border border-[#E8E2D9] text-[#222222] hover:bg-stone-100`;

const css = `
.ta-trans * { transition: background-color 450ms, color 450ms, font-size 450ms, padding 450ms, margin 450ms, gap 450ms, border-radius 450ms; }
@keyframes taPop { 0% { opacity: 0; transform: translateY(6px); } 100% { opacity: 1; transform: none; } }
.ta-pop { animation: taPop 350ms ease-out both; }
`;

const Screen: React.FC<{ f: Flags; haze: boolean }> = ({ f, haze }) => {
  const h = (c: string) => (haze ? mixHex(c, HAZE, HAZE_AMOUNT) : c);
  const g = { page: '#FFFFFF', card: '#EDEDED', ink: '#444444', band: '#9E9E9E', line: '#BDBDBD', chip: '#E0E0E0', btn: '#BDBDBD' };
  const sz = f.type ? { label: 19, body: 24, title: 30, num: 47 } : { label: 22, body: 22, title: 22, num: 22 };
  const wt = f.type ? 700 : 400;
  const sp = f.spacing ? { inside: 5, between: 12, radius: 7 } : { inside: 2, between: 3, radius: 2 };
  const col = (c: string, grey: string) => h(f.colour ? c : grey);
  const ink = col(T.text, g.ink);
  return (
    <div className="ta-trans h-full flex flex-col overflow-hidden" style={{ background: h(g.page), padding: sp.between, gap: sp.between, fontFamily: 'system-ui, sans-serif', color: ink }}>
      <div className="flex items-center" style={{ background: col(T.change, g.band), color: h(f.colour ? '#FFFFFF' : '#FFFFFF'), padding: sp.inside * 2, borderRadius: sp.radius, fontSize: sz.body, fontWeight: 700 }}>
        NEW: shop 14, Baguette +60
      </div>
      {OVENS.map((o) => {
        const Ic = ICON[o.status];
        const chipBg = f.colour ? (o.status === 'READY' ? T.ready : o.status === 'BAKING' ? T.baking : T.late) : g.chip;
        return (
          <div key={o.n} className="flex items-center justify-between" style={{ background: col(T.card, g.card), padding: sp.inside * 1.6, borderRadius: sp.radius, border: `1px solid ${g.line}` }}>
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontSize: sz.label, fontWeight: wt === 700 ? 400 : 400 }}>Oven {o.n}</div>
              <div style={{ fontSize: sz.title, fontWeight: wt }}>{o.item}</div>
            </div>
            <div style={{ fontSize: sz.num, fontWeight: wt, lineHeight: 1 }}>{o.qty}</div>
            <div className="flex flex-col items-end" style={{ gap: sp.inside }}>
              <div style={{ fontSize: sz.body, fontWeight: wt, lineHeight: 1 }}>{o.timer}</div>
              <div className="flex items-center gap-1" style={{ background: h(chipBg), color: f.colour ? h('#FFFFFF') : ink, padding: `${sp.inside}px ${sp.inside * 2}px`, borderRadius: sp.radius, fontSize: sz.label, fontWeight: 700, lineHeight: 1 }}>
                {f.colour && <Ic style={{ width: sz.label, height: sz.label }} strokeWidth={3} />}{o.status}
              </div>
            </div>
          </div>
        );
      })}
      <div className="flex-1" />
      <div className="flex items-center justify-center" style={{ background: col(T.main, g.btn), color: h(f.colour ? '#FFFFFF' : ink), padding: sp.inside * 2, borderRadius: sp.radius, fontSize: sz.title, fontWeight: 700 }}>
        I saw it
      </div>
    </div>
  );
};

const FamilyBox: React.FC<{ title: string; on: boolean; children: React.ReactNode }> = ({ title, on, children }) => (
  <div className="flex-1 min-w-0 rounded-xl border-2 px-3 py-2 transition-colors duration-500" style={{ borderColor: on ? '#E5391C' : '#E8E2D9', background: on ? '#FDF5F3' : '#FFFFFF' }}>
    <div className="flex items-center justify-between text-[22px] font-bold text-[#222222]">
      <span>{title}</span>{on && <span className="text-[#E5391C]">applied</span>}
    </div>
    {children}
  </div>
);

export const TokenApplyDemo: React.FC = () => {
  const [flags, setFlags] = useState<Flags>(NONE);
  const [hist, setHist] = useState<Flags[]>([]);
  const [view, setView] = useState<'both' | 'before' | 'after'>('both');
  const [haze, setHaze] = useState(false);

  const set = (n: Flags) => { setHist((h) => [...h, flags]); setFlags(n); };
  const undo = () => { setFlags(hist[hist.length - 1] ?? NONE); setHist((h) => h.slice(0, -1)); };
  const reset = () => { setFlags(NONE); setHist([]); setView('both'); setHaze(false); };

  const count = [flags.type, flags.colour, flags.spacing].filter(Boolean).length;
  const rows = PAIRS.map((p) => {
    const fg = haze ? mixHex(p.fg, HAZE, HAZE_AMOUNT) : p.fg;
    const bg = haze ? mixHex(p.bg, HAZE, HAZE_AMOUNT) : p.bg;
    return { p, fg, bg, r: contrast(fg, bg) };
  });
  const fmt = (r: number) => (Math.floor(r * 100) / 100).toFixed(2);
  const shot = (label: string, fl: Flags, key: string) => (
    <div key={key} className="flex flex-col items-center gap-1">
      <div className="text-[22px] font-bold text-[#525254]">{label}</div>
      <div className="rounded-xl overflow-hidden bg-white" style={{ width: 470, height: 450, border: '4px solid #222222' }}>
        <Screen f={fl} haze={haze} />
      </div>
    </div>
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>

      <div className="h-16 flex-shrink-0 flex items-center gap-2">
        <button onClick={() => set(ALL)} className={PRIMARY}><Wand2 className="w-6 h-6" />Apply all</button>
        <button onClick={() => set({ ...NONE, type: true })} className={OPT}>Only type</button>
        <button onClick={() => set({ ...NONE, colour: true })} className={OPT}>Only colour</button>
        <button onClick={() => set({ ...NONE, spacing: true })} className={OPT}>Only spacing</button>
        <button onClick={undo} disabled={hist.length === 0} className={SECONDARY}><Undo2 className="w-6 h-6" />Undo</button>
        <div className="flex rounded-xl border-2 border-[#E8E2D9] overflow-hidden bg-white">
          {([['before', 'Before'], ['after', 'After'], ['both', 'Both']] as const).map(([k, l]) => (
            <button key={k} onClick={() => setView(k)} className={`min-h-[56px] px-4 text-[24px] font-bold ${view === k ? 'bg-[#222222] text-white' : 'text-[#525254] hover:bg-stone-100'}`}>{l}</button>
          ))}
        </div>
        <button onClick={() => setHaze((x) => !x)} className={`${BTN} border ${haze ? 'bg-[#222222] text-white border-[#222222]' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}>
          <CloudFog className="w-6 h-6" />Flour haze: {haze ? 'ON' : 'OFF'}
        </button>
        <div className="flex-1" />
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 flex gap-4">
        <div className="flex-shrink-0 rounded-2xl border-2 border-[#E8E2D9] bg-[#F5F2ED] px-4 flex items-center justify-center gap-4" style={{ width: view === 'both' ? 1000 : 520 }}>
          {view !== 'after' && shot('Before: grey, mid fidelity', NONE, 'b')}
          {view !== 'before' && shot(count === 0 ? 'After: nothing applied yet' : count === 3 ? 'After: all tokens applied' : `After: ${[flags.type && 'type', flags.colour && 'colour', flags.spacing && 'spacing'].filter(Boolean).join(' + ')} only`, flags, 'a')}
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-3 min-h-0">
          <div className="flex gap-2">
            <FamilyBox title="Type scale" on={flags.type}>
              <div className="text-[22px] leading-[1.2] text-[#525254]">32 label · 40 body<br />50 title · 78 number</div>
            </FamilyBox>
            <FamilyBox title="Colour roles" on={flags.colour}>
              <div className="flex gap-1.5 mt-1">
                {[T.main, T.text, T.ready, T.baking, T.late, T.change].map((c) => <span key={c} className="w-7 h-7 rounded-md" style={{ background: c }} />)}
              </div>
              <div className="text-[22px] text-[#525254] leading-[1.2] mt-1">icon + word, always</div>
            </FamilyBox>
            <FamilyBox title="Spacing" on={flags.spacing}>
              <div className="text-[22px] leading-[1.2] text-[#525254]">8 inside<br />24 between</div>
            </FamilyBox>
          </div>

          <div className="flex-1 min-h-0 rounded-2xl border-2 border-[#E8E2D9] bg-white overflow-hidden flex flex-col">
            <div className="h-[40px] flex-shrink-0 flex items-center gap-2 px-3 bg-[#F5F2ED] border-b border-[#E8E2D9] text-[22px] font-bold text-[#525254]">
              <div className="flex-1">{haze ? 'Contrast through haze' : 'Contrast, computed live'}</div>
              <div className="w-[88px] text-center">Ratio</div>
              <div className="w-[96px] text-center">4.5</div>
              <div className="w-[96px] text-center">3</div>
            </div>
            <div className="flex-1 min-h-0 grid grid-rows-6">
              {rows.map(({ p, fg, bg, r }) => (
                <div key={p.name} className="flex items-center gap-2 px-3 border-b border-[#F0EBE3] last:border-b-0 min-h-0">
                  <span className="w-[44px] h-[34px] rounded-md flex items-center justify-center text-[22px] font-bold flex-shrink-0" style={{ background: bg, color: fg, boxShadow: 'inset 0 0 0 1px #E8E2D9' }}>Aa</span>
                  <div className="flex-1 min-w-0 text-[22px] leading-[1.3] text-[#222222] truncate">{p.name}{p.big && <span className="text-[#525254]"> (large)</span>}</div>
                  <div className={`w-[88px] text-center text-[26px] font-bold ${r < 3 ? 'text-red-700' : 'text-[#222222]'}`}>{fmt(r)}</div>
                  {[4.5, 3].map((m) => {
                    const ok = r >= m;
                    return (
                      <div key={m} className={`w-[96px] h-[34px] rounded-lg border-2 flex items-center justify-center gap-1 text-[22px] font-bold ${ok ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-red-50 border-red-300 text-red-700'}`}>
                        {ok ? <Check className="w-5 h-5" strokeWidth={3} /> : <X className="w-5 h-5" strokeWidth={3} />}{ok ? 'pass' : 'fail'}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-[72px] flex-shrink-0 rounded-2xl border border-[#FAD6CF] bg-[#FDF5F3] px-6 flex items-center gap-4 text-[28px] leading-[1.2] text-[#222222]">
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        {haze ? (
          <span>Haze lowers every ratio. Tokens are checked <b>once</b>; the screens inherit the result.</span>
        ) : count === 0 ? (
          <span><b className="text-[#E5391C]">Think in silence:</b> what would change if we applied the look rules in one click?</span>
        ) : count === 3 ? (
          <span>One click restyled <b>everything</b>: the look is a <b>layer of tokens</b>, applied last.</span>
        ) : (
          <span>Only one token family applied: see what <b>{flags.type ? 'type' : flags.colour ? 'colour' : 'spacing'}</b> changes by itself.</span>
        )}
      </div>
    </div>
  );
};
