import React, { useState } from 'react';
import { Eye, RotateCcw } from 'lucide-react';

/*
 * SpacingDemo (Session 7, slide 22).
 * A mock-up of the NOW screen: three oven cards (oven name, product + quantity, timer). The cards are drawn WITHOUT borders so that only
 * the space between the lines tells the eye what belongs together (Gestalt closeness, Session 2).
 * Three views: Random gaps / Same gap everywhere (16) / Spacing scale (inside a card 8, between cards 24, section gap 48).
 * Ghost bars show every gap with its px value. "Show how readers match the timers" computes, for every timer, which oven the eye joins it to:
 * the nearer neighbour wins (gap to its own product versus gap to the next oven's name); equal gaps = cannot tell.
 * Counts of mismatches among 12 imagined readers (5, 3, 0) are illustrative, in our case.
 * AHA: space groups things; the space inside a group must be smaller than the space between groups.
 */

type View = 'random' | 'same' | 'scale';

interface Gaps {
  header: number; // under "NOW"
  nameProduct: number[]; // per card: oven name -> product
  productTimer: number[]; // per card: product -> timer
  between: number[]; // after card 1, after card 2
}

const GAPS: Record<View, Gaps> = {
  random: { header: 14, nameProduct: [20, 6, 14], productTimer: [28, 24, 10], between: [6, 10] },
  same: { header: 16, nameProduct: [16, 16, 16], productTimer: [16, 16, 16], between: [16, 16] },
  scale: { header: 48, nameProduct: [8, 8, 8], productTimer: [8, 8, 8], between: [24, 24] },
};

const VIEW_INFO: Record<View, { title: string; sub: string; mismatches: number }> = {
  random: { title: 'Random gaps', sub: 'uneven, by eye', mismatches: 5 },
  same: { title: 'Same gap everywhere', sub: 'every gap 16 px', mismatches: 3 },
  scale: { title: 'Spacing scale', sub: '8 inside / 24 between / 48', mismatches: 0 },
};

const OVENS = [
  { name: 'Oven 1', product: 'Baguette', qty: 200, timer: '06 min' },
  { name: 'Oven 2', product: 'Croissant', qty: 120, timer: '14 min' },
  { name: 'Oven 3', product: 'Brioche', qty: 90, timer: '33 min' },
];

const C_INSIDE = '#2563EB';
const C_BETWEEN = '#E5391C';
const C_SECTION = '#7C3AED';

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white`;

/** Which oven does the eye join this timer to? (index) or null when it cannot tell */
function guessOwner(g: Gaps, i: number): number | null {
  if (i >= 2) return i; // last timer: nothing below it
  const above = g.productTimer[i];
  const below = g.between[i];
  if (above === below) return null;
  return below < above ? i + 1 : i;
}

const Gap: React.FC<{ px: number; color: string; kind: 'inside' | 'between' | 'section'; show: boolean }> = ({ px, color, kind, show }) => (
  <div className="relative w-full shrink-0" style={{ height: px }}>
    {show && (
      <>
        <div className="absolute left-0 top-0 rounded-sm" style={{ width: 330 + (kind === 'inside' ? 76 : 150), height: px, background: color, opacity: 0.55 }} />
        <div
          className="absolute z-10 rounded-md bg-white border-2 px-1.5 text-[22px] font-bold leading-[26px] whitespace-nowrap"
          style={{ left: kind === 'inside' ? 340 : 410, top: px / 2 - 15, borderColor: color, color }}
        >
          {px} px
        </div>
      </>
    )}
  </div>
);

export const SpacingDemo: React.FC = () => {
  const [view, setView] = useState<View | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState<Record<View, boolean>>({ random: false, same: false, scale: false });

  const g = GAPS[view ?? 'same'];
  const showBars = view !== null;

  const choose = (v: View) => {
    setView(v);
    setRevealed(false);
  };
  const reveal = () => {
    if (!view) return;
    setRevealed(true);
    setDone((d) => ({ ...d, [view]: true }));
  };
  const reset = () => {
    setView(null);
    setRevealed(false);
    setDone({ random: false, same: false, scale: false });
  };

  const guesses = OVENS.map((_, i) => guessOwner(g, i));

  let reading: string | null = null;
  if (revealed && view === 'random') {
    reading = `Oven 1's timer is ${g.productTimer[0]} px from its own product but only ${g.between[0]} px from "Oven 2": the eye joins it to the wrong oven. Same for Oven 2's timer.`;
  } else if (revealed && view === 'same') {
    reading = 'Every gap is 16 px: nothing says where one oven ends and the next begins, so the reader has to guess. Equal gaps group nothing.';
  } else if (revealed && view === 'scale') {
    reading = 'Inside a card 8 px, between cards 24 px: each oven reads as one group at a glance. Rule: inside less than between.';
  }

  return (
    <div className="flex-1 min-h-0 flex gap-5 p-4 text-[#222222]">
      {/* LEFT: the station screen mock-up */}
      <div className="shrink-0 flex flex-col" style={{ width: 880 }}>
        <div className="text-[22px] font-bold text-[#525254] mb-1.5">Station screen (mock-up). The cards have no border: only space groups the lines.</div>
        <div className="flex-1 min-h-0 rounded-2xl border-[6px] border-[#222222] bg-white px-6 py-4 overflow-hidden">
          <div className="relative flex flex-col items-start">
            <div className="text-[26px] font-extrabold tracking-wide leading-[32px]">NOW</div>
            <Gap px={g.header} color={C_SECTION} kind="section" show={showBars} />
            {OVENS.map((o, i) => (
              <React.Fragment key={o.name}>
                <div className="relative w-full">
                  <div className="text-[22px] font-bold text-[#6E6D70] leading-[28px]">{o.name}</div>
                  <Gap px={g.nameProduct[i]} color={C_INSIDE} kind="inside" show={showBars} />
                  <div className="text-[34px] font-bold leading-[40px]">
                    {o.product} {o.qty}
                  </div>
                  <Gap px={g.productTimer[i]} color={C_INSIDE} kind="inside" show={showBars} />
                  <div className="flex items-center gap-4">
                    <div className="text-[30px] font-bold leading-[36px] text-[#B42318]">{o.timer}</div>
                    {revealed && (
                      <div
                        className={`ml-[560px] absolute left-0 flex items-center gap-2 rounded-lg px-3 text-[22px] font-bold leading-[34px] border-2 ${
                          guesses[i] === null
                            ? 'bg-amber-50 border-amber-500 text-amber-800'
                            : guesses[i] === i
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                              : 'bg-red-50 border-red-600 text-red-700'
                        }`}
                        style={{ bottom: 2 }}
                      >
                        {guesses[i] === null ? 'Cannot tell whose it is' : guesses[i] === i ? 'Reader: Oven ' + (i + 1) + ' (right)' : `Reader: Oven ${(guesses[i] as number) + 1} (wrong)`}
                      </div>
                    )}
                  </div>
                </div>
                {i < 2 && <Gap px={g.between[i]} color={C_BETWEEN} kind="between" show={showBars} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: controls and results */}
      <div className="flex flex-col min-h-0 flex-1 gap-2.5">
        <div className="text-[26px] font-bold">Spacing of the same three ovens</div>
        <div className="grid grid-cols-3 gap-2">
          {(['random', 'same', 'scale'] as View[]).map((v) => (
            <button
              key={v}
              onClick={() => choose(v)}
              className={`rounded-xl border-2 min-h-[84px] px-3 flex flex-col items-center justify-center text-center ${
                view === v ? 'bg-[#222222] border-[#222222] text-white' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'
              }`}
            >
              <span className="text-[24px] font-bold leading-tight">{VIEW_INFO[v].title}</span>
              <span className="text-[22px] leading-tight opacity-80">{VIEW_INFO[v].sub}</span>
            </button>
          ))}
        </div>

        {/* legend */}
        <div className="flex items-center gap-4 text-[22px] font-bold">
          {[
            ['Inside a card', C_INSIDE],
            ['Between cards', C_BETWEEN],
            ['Under the header', C_SECTION],
          ].map(([t, c]) => (
            <span key={t} className="flex items-center gap-2">
              <span className="inline-block w-[26px] h-[12px] rounded-sm" style={{ background: c, opacity: 0.7 }} />
              {t}
            </span>
          ))}
        </div>

        {/* question + results */}
        <div className="rounded-xl border border-[#E8E2D9] bg-white px-4 py-2.5">
          <div className="text-[28px] font-bold leading-tight">Which timer belongs to which oven?</div>
          <div className="flex items-center justify-between text-[22px] text-[#525254] font-bold mt-1">
            <span>Readers who match a timer to the wrong oven (of 12)</span>
            <span className="font-normal">illustrative</span>
          </div>
          {(['random', 'same', 'scale'] as View[]).map((v) => {
            const shown = done[v];
            const n = VIEW_INFO[v].mismatches;
            return (
              <div key={v} className="flex items-center gap-3 h-[40px]">
                <span className="w-[300px] shrink-0 whitespace-nowrap text-[24px] text-[#525254]">{VIEW_INFO[v].title}</span>
                <div className="flex-1 h-[22px] rounded-full bg-stone-200 overflow-hidden">
                  {shown && <div className={`h-full rounded-full transition-all duration-700 ${n === 0 ? 'bg-emerald-600' : 'bg-red-600'}`} style={{ width: `${n === 0 ? 0 : Math.max((n / 12) * 100, 6)}%` }} />}
                </div>
                <span className="w-[80px] text-right text-[26px] font-bold">{shown ? `${n}/12` : '?'}</span>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-[#E8E2D9] bg-[#FAF9F6] px-4 py-2.5 text-[26px] leading-snug flex-1 min-h-0 overflow-hidden">
          {reading ? (
            <span className="font-bold">{reading}</span>
          ) : view ? (
            <span className="text-[#525254]">Think in silence: which timer belongs to which oven? Then click "Show how readers match them".</span>
          ) : (
            <span className="text-[#525254]">Think in silence: do you know which timer goes with which oven? Then pick a spacing.</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button className={`${PRIMARY} disabled:opacity-40 disabled:hover:bg-[#E5391C]`} onClick={reveal} disabled={!view || revealed}>
            <Eye size={22} /> Show how readers match them
          </button>
          <button className={SECONDARY} onClick={reset}>
            <RotateCcw size={22} /> Reset
          </button>
        </div>
      </div>
    </div>
  );
};
