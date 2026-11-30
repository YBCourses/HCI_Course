import React, { useEffect, useState } from 'react';
import { Check, Flame, Hand, Play, RotateCcw, X } from 'lucide-react';

/*
 * MappingDemo (Session 6, slide 14).
 * Three ovens stand in a row (Oven 1, 2, 3). Below them, three "Done" controls that carry NO number.
 * Layout A: controls in the same left-to-right order as the ovens (natural mapping, parallel wires).
 * Layout B: scrambled order (3, 1, 2): the wires cross.
 * "Run 12 tries" replays 12 scripted taps for the task "Mark Oven N as done"; wrong taps are shown in red and the wire of the
 * control that was tapped turns red. Illustrative results in our case: natural 0 wrong, scrambled 5 wrong.
 * AHA: when controls are laid out like the things they control, you need no label and nobody has to think.
 */

type Layout = 'natural' | 'scrambled';

const ORDER: Record<Layout, number[]> = { natural: [1, 2, 3], scrambled: [3, 1, 2] }; // oven controlled by the control at position p
const TARGETS = [2, 1, 3, 2, 3, 1, 2, 3, 1, 2, 1, 3];
const SCRAMBLED_WRONG = new Set([0, 3, 5, 8, 10]); // 5 wrong in 12 (illustrative)
const CX = [190, 565, 940];
const TOTAL_STEPS = 24; // 12 tries x (aim, tap)

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40 disabled:hover:bg-white`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

// where the baker taps for try k in a layout
function tapPos(layout: Layout, k: number): number {
  const target = TARGETS[k];
  const order = ORDER[layout];
  if (layout === 'natural') return target - 1;
  // scrambled: right control when it works out, otherwise the baker taps the spot where the target's control "should" be
  return SCRAMBLED_WRONG.has(k) ? target - 1 : order.indexOf(target);
}

export const MappingDemo: React.FC = () => {
  const [layout, setLayout] = useState<Layout>('natural');
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<Record<Layout, number | null>>({ natural: null, scrambled: null });

  const order = ORDER[layout];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= TOTAL_STEPS) return s;
        return s + 1;
      });
    }, 470);
    return () => window.clearInterval(id);
  }, [running]);

  const completed = Math.floor(step / 2);
  const wrongSoFar = TARGETS.slice(0, completed).filter((t, k) => order[tapPos(layout, k)] !== t).length;

  useEffect(() => {
    if (step >= TOTAL_STEPS) {
      setRunning(false);
      setResults((r) => ({ ...r, [layout]: TARGETS.filter((t, k) => order[tapPos(layout, k)] !== t).length }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const idle = step === 0;
  const k = idle ? 0 : Math.min(Math.floor((step - 1) / 2), 11);
  const tapped = !idle && (step - 1) % 2 === 1; // result visible
  const target = idle ? 2 : TARGETS[k];
  const pos = tapped ? tapPos(layout, k) : -1;
  const marked = tapped ? order[pos] : -1;
  const wasRight = tapped && marked === target;

  const chooseLayout = (l: Layout) => {
    setLayout(l);
    setStep(0);
    setRunning(false);
  };
  const run = () => {
    setStep(1);
    setRunning(true);
  };
  const reset = () => {
    setLayout('natural');
    setStep(0);
    setRunning(false);
    setResults({ natural: null, scrambled: null });
  };

  const finished = step >= TOTAL_STEPS;

  const reading =
    finished && layout === 'natural'
      ? 'Same order as the ovens: every tap lands on the right oven. The position of the control already says which oven it is.'
      : finished
        ? 'Scrambled: the wires cross, so the baker has to read the wiring for every tap. Rushed, the baker taps where the oven "should" be.'
        : null;

  return (
    <div className="flex-1 min-h-0 flex gap-5 p-4 text-[#222222]">
      {/* LEFT: the hall and the screen */}
      <div className="relative shrink-0" style={{ width: 1130 }}>
        {/* task banner */}
        <div className="absolute left-0 right-0 top-0 h-[64px] rounded-xl bg-[#222222] text-white flex items-center justify-center gap-4 text-[32px] font-bold">
          <Hand size={32} className="text-[#E5391C]" />
          <span>
            Task: Mark <span className="text-[#FFB4A6]">Oven {target}</span> as done
          </span>
          {!idle && <span className="text-[26px] font-normal text-stone-300">(try {Math.min(k + 1, 12)} of 12)</span>}
        </div>

        <div className="absolute left-0 top-[72px] text-[22px] text-[#525254] font-bold">In the hall: the three ovens, left to right</div>

        {/* ovens */}
        {CX.map((cx, i) => {
          const n = i + 1;
          const isTarget = n === target;
          const isMarked = marked === n;
          const ring = isMarked ? (wasRight ? 'border-emerald-600 bg-emerald-50' : 'border-red-600 bg-red-50') : isTarget ? 'border-[#E5391C] bg-white' : 'border-[#E8E2D9] bg-white';
          return (
            <div
              key={n}
              className={`absolute top-[104px] h-[136px] w-[300px] rounded-2xl border-4 flex flex-col items-center justify-center gap-1 transition-colors duration-300 ${ring}`}
              style={{ left: cx - 150 }}
            >
              {isTarget && !isMarked && (
                <div className="absolute -top-[16px] bg-[#E5391C] text-white text-[22px] font-bold rounded-full px-4 leading-[30px]">Target</div>
              )}
              <div className="flex items-center gap-2 text-[34px] font-bold">
                <Flame size={36} className={isMarked ? (wasRight ? 'text-emerald-600' : 'text-red-600') : 'text-[#E5391C]'} />
                Oven {n}
              </div>
              {isMarked ? (
                <div className={`flex items-center gap-2 text-[28px] font-bold ${wasRight ? 'text-emerald-700' : 'text-red-700'}`}>
                  {wasRight ? <Check size={30} /> : <X size={30} />}
                  {wasRight ? 'Marked done' : 'Wrong oven!'}
                </div>
              ) : (
                <div className="text-[26px] text-[#6E6D70]">Baking</div>
              )}
            </div>
          );
        })}

        {/* wires */}
        <svg className="absolute left-0" style={{ top: 240 }} width={1130} height={192} aria-label="Wires from each control to its oven">
          {order.map((ovenNo, p) => {
            const x1 = CX[ovenNo - 1];
            const x2 = CX[p];
            const hot = p === pos;
            const col = hot ? (wasRight ? '#059669' : '#DC2626') : '#A8A29E';
            return (
              <g key={p}>
                <line x1={x1} y1={0} x2={x2} y2={192} stroke={col} strokeWidth={hot ? 10 : 6} strokeLinecap="round" strokeDasharray={hot ? undefined : '2 12'} />
                <circle cx={x1} cy={4} r={8} fill={col} />
                <circle cx={x2} cy={188} r={8} fill={col} />
              </g>
            );
          })}
        </svg>

        {/* controls */}
        {order.map((ovenNo, p) => {
          const hot = p === pos;
          const cls = hot
            ? wasRight
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-red-600 bg-red-600 text-white'
            : 'border-[#222222] bg-white text-[#222222]';
          return (
            <div
              key={ovenNo}
              className={`absolute h-[84px] w-[220px] rounded-2xl border-4 flex items-center justify-center gap-3 text-[34px] font-bold transition-all duration-700 ${cls}`}
              style={{ left: CX[p] - 110, top: 432 }}
            >
              <Check size={36} /> Done
              {hot && <Hand size={36} className="absolute -top-4 -right-3 text-[#222222] fill-amber-300" />}
            </div>
          );
        })}
        <div className="absolute left-0 top-[524px] text-[22px] text-[#525254] font-bold">
          On the screen: three "Done" controls with no number. Only their position tells which oven each one is.
        </div>

        {/* tries strip */}
        <div className="absolute left-0 right-0 top-[566px] h-[64px] flex items-center gap-2">
          <div className="w-[86px] text-[22px] font-bold text-[#525254] leading-tight">The 12 tries</div>
          {TARGETS.map((t, i) => {
            const done = i < completed;
            const ok = done && order[tapPos(layout, i)] === t;
            const cur = !idle && i === k && !finished;
            return (
              <div
                key={i}
                className={`h-[56px] w-[78px] rounded-xl border-2 flex items-center justify-center gap-1 text-[26px] font-bold ${
                  done ? (ok ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-red-600 bg-red-50 text-red-700') : cur ? 'border-[#E5391C] bg-white' : 'border-[#E8E2D9] bg-stone-50 text-[#A8A29E]'
                }`}
              >
                {done ? (ok ? <Check size={26} /> : <X size={26} />) : null}
                {t}
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT: controls and results */}
      <div className="flex flex-col min-h-0 flex-1 gap-2.5">
        <div className="text-[26px] font-bold">Layout of the "Done" controls</div>
        {(['natural', 'scrambled'] as Layout[]).map((l) => (
          <button
            key={l}
            onClick={() => chooseLayout(l)}
            className={`rounded-xl border-2 min-h-[64px] px-4 text-[26px] font-bold flex items-center gap-3 text-left ${
              layout === l ? 'bg-[#222222] border-[#222222] text-white' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'
            }`}
          >
            <span className="font-mono tracking-widest">{ORDER[l].join(' ')}</span>
            {l === 'natural' ? 'Same order as the ovens' : 'Scrambled order (3, 1, 2)'}
          </button>
        ))}

        <div className="rounded-xl border border-[#E8E2D9] bg-white px-4 py-2.5">
          <div className="flex items-center justify-between text-[22px] text-[#525254] font-bold">
            <span>Wrong taps in 12 tries</span>
            <span className="font-normal">illustrative, in our case</span>
          </div>
          <div className="text-[34px] font-bold mt-0.5">
            {idle ? '?' : wrongSoFar} <span className="text-[26px] font-normal text-[#525254]">wrong so far</span>
          </div>
          {(['natural', 'scrambled'] as Layout[]).map((l) => {
            const v = results[l];
            return (
              <div key={l} className="flex items-center gap-3 h-[40px]">
                <span className="w-[130px] text-[24px] text-[#525254]">{l === 'natural' ? 'Same order' : 'Scrambled'}</span>
                <div className="flex-1 h-[22px] rounded-full bg-stone-200 overflow-hidden">
                  {v !== null && <div className={`h-full rounded-full transition-all duration-700 ${v === 0 ? 'bg-emerald-600' : 'bg-red-600'}`} style={{ width: `${Math.max((v / 12) * 100, v === 0 ? 0 : 6)}%` }} />}
                </div>
                <span className="w-[70px] text-right text-[26px] font-bold">{v === null ? '?' : `${v}/12`}</span>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-[#E8E2D9] bg-[#FAF9F6] px-4 py-2.5 text-[26px] leading-snug flex-1 min-h-0 overflow-hidden">
          {reading ? (
            <span className="font-bold">{reading}</span>
          ) : idle ? (
            <span className="text-[#525254]">Think in silence: with the controls in this order, will the baker tap the wrong oven?</span>
          ) : (
            <span className="text-[#525254]">The baker looks at the target oven, then taps a control…</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button className={PRIMARY} onClick={run} disabled={running}>
            <Play size={22} /> Run 12 tries
          </button>
          <button className={SECONDARY} onClick={reset}>
            <RotateCcw size={22} /> Reset
          </button>
        </div>
      </div>
    </div>
  );
};
