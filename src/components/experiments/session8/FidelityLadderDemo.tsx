import React, { useState } from 'react';
import { RotateCcw, Columns3, HelpCircle, Check, X, Clock, AlertTriangle, CircleCheck, Hourglass } from 'lucide-react';

/*
 * FidelityLadderDemo (Session 8, slide 11).
 * The SAME NOW screen with the change banner drawn at four fidelities: Paper (sketchy, handwriting, tilted), Low (grey rectangles and
 * words), Mid (real words and sizes, still grey), High (Interface Pack colours, status chips). A ladder control picks the level and shows ONE
 * large version with "Can reveal", "Cannot reveal", the cost (minutes to hours) and what the quick test found in our case (6 testers).
 * "Compare all" shows the four side by side. The question chip "is the amount readable from 3 m?" reveals its answer (Mid) on click.
 * Source: session8-case.md "Fidelity ladder" and "Illustrative results". Costs of Low and Mid are illustrative.
 * AHA: use the LOWEST fidelity that can answer your question.
 */

type Level = 'paper' | 'low' | 'mid' | 'high';

interface LevelInfo {
  key: Level;
  name: string;
  how: string;
  cost: string;
  costPct: number;
  reveals: string[];
  cannot: string[];
  found: string;
  shortReveal: string;
  shortCannot: string;
  risk?: string;
}

const LEVELS: LevelInfo[] = [
  {
    key: 'paper', name: 'Paper', how: 'hand-drawn cards, a person swaps them', cost: 'minutes', costPct: 12,
    reveals: ['Is the flow right?', 'Are the screens in the right order?', 'Are the words understood?', 'Cheap to throw away'],
    cannot: ['Timing', 'Real reading distance', 'Tapping accuracy'],
    found: '6 of 6 complete; 2 confused by the order of the cards (a flow issue found for free)',
    shortReveal: 'flow, order of screens, words', shortCannot: 'timing, reading distance, tap accuracy',
  },
  {
    key: 'low', name: 'Low', how: 'grey rectangles and words, clickable', cost: 'under an hour (illustrative)', costPct: 38,
    reveals: ['Can people find and press the right thing?', 'Wrong-tap hot spots', 'The number of steps'],
    cannot: ['Can the text be read from 3 m?', 'What the colours mean'],
    found: '5 of 6 complete; 3 wrong taps on the banner (it looked pressable)',
    shortReveal: 'find and press, wrong taps, steps', shortCannot: 'reading from 3 m, colour meaning',
  },
  {
    key: 'mid', name: 'Mid', how: 'real words and sizes, still grey', cost: 'an hour or two (illustrative)', costPct: 62,
    reveals: ['Readability', 'Hierarchy: what is seen first', 'Do people understand the states?', 'Wording of the labels'],
    cannot: ['Colour contrast problems', 'Brand feeling'],
    found: '6 of 6 complete, but one cannot read the amount (a size issue)',
    shortReveal: 'readability, hierarchy, states, wording', shortCannot: 'contrast problems, brand feeling',
  },
  {
    key: 'high', name: 'High', how: 'the Interface Pack applied', cost: 'hours', costPct: 100,
    reveals: ['Contrast in glare', 'Colour roles', 'Motion that helps or distracts', 'The real feel'],
    cannot: ['Cheap, quick changes: redoing it takes hours'],
    found: '6 of 6 complete; one baker thinks the green Seen button is still pressable (a state issue)',
    shortReveal: 'contrast in glare, colour roles, motion, real feel', shortCannot: 'cheap, quick changes (hours)',
    risk: 'Risk: testers talk about colours and forget the task; polish makes people reluctant to change it.',
  },
];

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[64px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;

const HAND = "'Bradley Hand','Segoe Print','Segoe Script','Comic Sans MS','Chalkboard SE',cursive";
const SYS = "Arial, 'Helvetica Neue', sans-serif";

/* ---- the screen mock-up (its own text sizes are the subject), drawn on a 1000 x 520 canvas ---- */
const W = 1000;
const H = 520;

const OVENS = [
  { name: 'Oven 1', product: 'Baguette', qty: '200', timer: '06 min', status: 'READY', sc: '#1B7F4B', sFg: '#fff', icon: '✓' },
  { name: 'Oven 2', product: 'Croissant', qty: '120', timer: '14 min', status: 'BAKING', sc: '#2563EB', sFg: '#fff', icon: '◔' },
  { name: 'Oven 3', product: 'Brioche', qty: '90', timer: '33 min', status: 'LATE', sc: '#F2B33D', sFg: '#222222', icon: '!' },
];

const Sketchy: React.CSSProperties[] = [
  { borderRadius: '2% 5% 3% 6% / 5% 2% 6% 3%', transform: 'rotate(-0.9deg)' },
  { borderRadius: '5% 2% 6% 3% / 3% 6% 2% 5%', transform: 'rotate(0.7deg)' },
  { borderRadius: '3% 6% 2% 5% / 6% 3% 5% 2%', transform: 'rotate(-0.5deg)' },
];

const NowMock: React.FC<{ level: Level }> = ({ level }) => {
  const paper = level === 'paper';
  const low = level === 'low';
  const mid = level === 'mid';
  const high = level === 'high';

  const frame: React.CSSProperties = {
    width: W, height: H, boxSizing: 'border-box', padding: 16, display: 'flex', flexDirection: 'column', gap: 12,
    fontFamily: paper ? HAND : SYS,
    background: paper ? '#FFFCF0' : high ? '#FAF9F6' : '#fff',
    color: paper ? '#27348B' : '#222222',
    transform: paper ? 'rotate(-1.1deg)' : undefined,
    border: paper ? '4px solid #27348B' : '3px solid #888',
    borderRadius: paper ? '2% 3% 2% 4% / 4% 2% 4% 2%' : 12,
  };

  const bannerStyle: React.CSSProperties = paper
    ? { border: '4px solid #27348B', background: 'transparent', fontSize: 44, fontWeight: 700, ...Sketchy[1], height: 110 }
    : low
      ? { background: '#D4D4D4', fontSize: 34, height: 110 }
      : mid
        ? { background: '#4B4B4B', color: '#fff', fontSize: 50, fontWeight: 800, height: 110 }
        : { background: '#C0261B', color: '#fff', fontSize: 50, fontWeight: 800, height: 110, borderRadius: 12 };

  const btnStyle: React.CSSProperties = paper
    ? { border: '4px solid #27348B', fontSize: 44, fontWeight: 700, ...Sketchy[2], height: 80 }
    : low
      ? { background: '#D4D4D4', fontSize: 34, height: 80 }
      : mid
        ? { background: '#6B6B6B', color: '#fff', fontSize: 50, fontWeight: 800, height: 80 }
        : { background: '#E5391C', color: '#fff', fontSize: 50, fontWeight: 800, height: 80, borderRadius: 12 };

  return (
    <div style={frame}>
      <div style={{ ...bannerStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, flexShrink: 0 }}>
        {high && <span style={{ background: '#fff', color: '#C0261B', borderRadius: 8, padding: '0 12px', fontSize: 34, fontWeight: 800 }}>★ NEW</span>}
        {high ? 'shop 14, Baguette +60' : 'NEW: shop 14, Baguette +60'}
      </div>
      <div style={{ display: 'flex', gap: high ? 24 : 16, flex: 1, minHeight: 0 }}>
        {OVENS.map((o, i) => {
          const card: React.CSSProperties = paper
            ? { border: '4px solid #27348B', ...Sketchy[i], padding: 10 }
            : low
              ? { background: '#E4E4E4', padding: 12 }
              : mid
                ? { background: '#E9E9E9', border: '3px solid #9A9A9A', borderRadius: 10, padding: 8 }
                : { background: '#fff', border: '3px solid #E8E2D9', borderRadius: 12, padding: 8 };
          return (
            <div key={o.name} style={{ ...card, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: low || paper ? 10 : 2, boxSizing: 'border-box', minWidth: 0 }}>
              {low || paper ? (
                <>
                  <div style={{ fontSize: paper ? 34 : 34, fontWeight: paper ? 700 : 400 }}>{o.name}</div>
                  <div style={{ fontSize: paper ? 34 : 34, fontWeight: paper ? 700 : 400 }}>{o.product}</div>
                  <div style={{ fontSize: paper ? 34 : 34, fontWeight: paper ? 700 : 400 }}>{o.qty}</div>
                  <div style={{ fontSize: paper ? 34 : 34, fontWeight: paper ? 700 : 400 }}>{o.timer}</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 32, fontWeight: 600, color: mid ? '#555' : '#525254' }}>{o.name}</div>
                  <div style={{ fontSize: 40, fontWeight: 700 }}>{o.product}</div>
                  <div style={{ fontSize: 78, fontWeight: 800, lineHeight: '84px' }}>{o.qty}</div>
                  <div style={{ fontSize: 32, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span>{o.timer}</span>
                    {high && (
                      <span style={{ background: o.sc, color: o.sFg, borderRadius: 8, padding: '0 10px', fontSize: 26, fontWeight: 800 }}>
                        {o.icon} {o.status}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ ...btnStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>I saw it</div>
    </div>
  );
};

/** the mock scaled into a box of width w (the canvas is W x H) */
const Scaled: React.FC<{ level: Level; w: number }> = ({ level, w }) => {
  const s = w / W;
  return (
    <div style={{ width: w, height: H * s, overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
      <div style={{ width: W, height: H, transform: `scale(${s})`, transformOrigin: 'top left', position: 'absolute', left: 0, top: 0 }}>
        <NowMock level={level} />
      </div>
    </div>
  );
};

const CostBar: React.FC<{ info: LevelInfo; label?: boolean }> = ({ info, label = true }) => (
  <div className="flex items-center gap-3 min-w-0">
    {label && <Clock className="w-7 h-7 text-[#525254] flex-shrink-0" />}
    {label && <span className="text-[24px] font-bold text-[#525254] flex-shrink-0">Cost:</span>}
    <div className="flex-1 h-5 rounded-full bg-[#ECE7DE] overflow-hidden min-w-[60px]">
      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${info.costPct}%`, background: info.costPct > 70 ? '#C0261B' : info.costPct > 30 ? '#B26A00' : '#1B7F4B' }} />
    </div>
    <span className="text-[24px] font-bold text-[#222222] flex-shrink-0">{info.cost}</span>
  </div>
);

export const FidelityLadderDemo: React.FC = () => {
  const [level, setLevel] = useState<Level | null>(null);
  const [compare, setCompare] = useState(false);
  const [asked, setAsked] = useState(false);

  const info = level ? LEVELS.find((l) => l.key === level)! : null;

  const reset = () => { setLevel(null); setCompare(false); setAsked(false); };
  const ask = () => { setAsked(true); setLevel('mid'); setCompare(false); };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <span className="text-[26px] font-bold text-[#222222] mr-1">Level:</span>
        {LEVELS.map((l) => {
          const on = !compare && level === l.key;
          return (
            <button
              key={l.key}
              onClick={() => { setLevel(l.key); setCompare(false); }}
              className={`${BTN} !py-3 min-w-[140px] border-2 ${on ? 'bg-[#222222] border-[#222222] text-white' : 'bg-white border-[#D9D3C8] text-[#222222] hover:bg-stone-100'}`}
            >
              {l.name}
            </button>
          );
        })}
        <button onClick={() => setCompare((c) => !c)} className={`${BTN} !py-3 border-2 ${compare ? 'bg-[#E5391C] border-[#E5391C] text-white' : 'bg-white border-[#E5391C] text-[#E5391C] hover:bg-[#FFF3EF]'}`}>
          <Columns3 className="w-6 h-6" />
          Compare all
        </button>
        <button onClick={reset} className={SECONDARY}>
          <RotateCcw className="w-6 h-6" />
          Reset
        </button>
        <div className="flex-1" />
        <div className="text-[26px] text-[#525254] text-right">{compare ? 'All four, same screen' : info ? <b className="text-[#222222]">{info.name}: {info.how}</b> : 'No level chosen yet'}</div>
      </div>

      {/* the question chip */}
      <div className="h-14 flex-shrink-0 flex items-center gap-3">
        <button onClick={ask} className="rounded-full border-2 border-[#2563EB] bg-[#EFF4FF] text-[#1D4ED8] hover:bg-[#DCE8FF] px-5 text-[24px] font-bold flex items-center gap-2 h-14">
          <HelpCircle className="w-6 h-6" />
          Which level do you need to ask: is the amount readable from 3 m?
        </button>
        {asked && (
          <div className="flex-1 min-w-0 flex items-center gap-2 text-[26px] leading-[30px] text-[#222222]">
            <CircleCheck className="w-8 h-8 text-[#1B7F4B] flex-shrink-0" />
            <span><b>Mid.</b> It has the real sizes. Paper and Low cannot show reading distance; High would add colour you did not ask about.</span>
          </div>
        )}
      </div>

      {compare ? (
        <div className="flex-1 min-h-0 grid grid-cols-4 gap-3">
          {LEVELS.map((l, i) => (
            <div key={l.key} className="min-w-0 rounded-2xl border border-[#E8E2D9] bg-white p-2.5 flex flex-col gap-1.5 overflow-hidden" style={{ marginTop: (3 - i) * 0 }}>
              <div className="text-[30px] leading-[34px] font-bold text-[#222222] flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-[#222222] text-white text-[24px] flex items-center justify-center">{i + 1}</span>
                {l.name}
              </div>
              <Scaled level={l.key} w={420} />
              <CostBar info={l} label={false} />
              <div className="text-[22px] leading-[26px] text-[#1B7F4B] font-bold">Reveals: <span className="text-[#222222] font-medium">{l.shortReveal}</span></div>
              <div className="text-[22px] leading-[26px] text-[#C0261B] font-bold">Cannot: <span className="text-[#222222] font-medium">{l.shortCannot}</span></div>
              <div className="text-[22px] leading-[26px] text-[#525254] font-bold border-t border-[#E8E2D9] pt-1.5 mt-auto">In our case: <span className="font-medium text-[#222222]">{l.found}</span></div>
            </div>
          ))}
        </div>
      ) : !info ? (
        <div className="flex-1 min-h-0 rounded-2xl border-[3px] border-dashed border-[#B9B2A5] bg-[#FAF9F6] flex flex-col items-center justify-center gap-3 text-center">
          <div className="text-[34px] font-bold text-[#222222]">The NOW screen with the change banner</div>
          <div className="text-[30px] text-[#525254]">Think in silence: what could a quick drawing teach you, and what could it hide?</div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex gap-4">
          <div className="flex-shrink-0 flex flex-col gap-2">
            <div className="rounded-2xl border border-[#E8E2D9] bg-[#EFEBE3] p-3 flex items-center justify-center" style={{ width: 800, height: 450 }}>
              <Scaled level={info.key} w={760} />
            </div>
            <div className="text-[24px] leading-[28px] text-[#525254]">The same NOW screen, drawn at the {info.name} level.</div>
          </div>
          <div className="flex-1 min-w-0 flex flex-col gap-3">
            <div className="rounded-xl border border-[#E8E2D9] bg-white px-4 py-2.5 flex-shrink-0 flex items-center gap-2">
              <Hourglass className="w-7 h-7 text-[#525254] flex-shrink-0" />
              <div className="flex-1 min-w-0"><CostBar info={info} /></div>
            </div>
            <div className="flex-1 min-h-0 grid grid-cols-2 gap-3">
              <div className="rounded-xl border-2 border-[#1B7F4B] bg-[#EAF6EF] px-4 py-2.5 flex flex-col gap-1.5 overflow-hidden">
                <div className="text-[28px] leading-[32px] font-bold text-[#1B7F4B] flex items-center gap-2"><Check className="w-7 h-7" strokeWidth={3} />Can reveal</div>
                {info.reveals.map((r) => (
                  <div key={r} className="text-[24px] leading-[28px] text-[#222222]">• {r}</div>
                ))}
              </div>
              <div className="rounded-xl border-2 border-[#C0261B] bg-[#FDECEA] px-4 py-2.5 flex flex-col gap-1.5 overflow-hidden">
                <div className="text-[28px] leading-[32px] font-bold text-[#C0261B] flex items-center gap-2"><X className="w-7 h-7" strokeWidth={3} />Cannot reveal</div>
                {info.cannot.map((r) => (
                  <div key={r} className="text-[24px] leading-[28px] text-[#222222]">• {r}</div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-[#E8E2D9] bg-[#FAF9F6] px-4 py-2 flex-shrink-0">
              <div className="text-[22px] leading-[26px] font-bold text-[#525254]">IN OUR CASE (6 testers, illustrative)</div>
              <div className="text-[24px] leading-[28px] text-[#222222]">{info.found}</div>
              {info.risk && (
                <div className="text-[22px] leading-[26px] text-[#B26A00] font-semibold flex items-start gap-1.5 mt-1"><AlertTriangle className="w-6 h-6 flex-shrink-0 mt-0.5" />{info.risk}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
