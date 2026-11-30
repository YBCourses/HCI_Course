import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ChefHat, ClipboardList, Eye, Flame, PhoneCall, Plus, RotateCcw, Scale, User, UserRound } from 'lucide-react';

/*
 * FlowBuilderDemo (Session 6, slide 23).
 * The flow "Handle a late change" (R2) drawn as two lanes on the same screen: TODAY (9 steps, 3 pain points) and
 * PROPOSED (4 steps). Then the three decisions are inserted as diamonds with their branches, and "Count" compares 9 vs 4
 * steps and the time (illustrative, in our case).
 * AHA: a flow is the shortest path from goal to done, with its decisions visible (exceptions are drawn, not discovered at 03:40).
 * Mock-up for illustration only: not the design students must produce.
 */

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40 disabled:hover:bg-white`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

interface Step {
  who: string;
  Icon: React.ElementType;
  text: string;
  pain?: string;
}

const TODAY: Step[] = [
  { who: 'Nadia', Icon: PhoneCall, text: 'Phone rings' },
  { who: 'Nadia', Icon: UserRound, text: 'Tells Hassan' },
  { who: 'Hassan', Icon: ChefHat, text: 'Writes it in a corner of the board' },
  { who: 'Hassan', Icon: ChefHat, text: 'Shouts to the nearest baker', pain: 'Shouting' },
  { who: 'Baker 1', Icon: User, text: 'Hears it' },
  { who: 'Baker 2', Icon: User, text: 'Does not hear it', pain: 'Not heard' },
  { who: 'Hassan', Icon: ChefHat, text: 'Walks to each station', pain: 'Walking' },
  { who: 'Stations', Icon: Flame, text: 'Change the batch' },
  { who: 'Hassan', Icon: ChefHat, text: 'Checks each oven by looking' },
];

const PROPOSED: Step[] = [
  { who: 'Nadia', Icon: PhoneCall, text: 'Enters shop, product, amount' },
  { who: 'Board', Icon: ClipboardList, text: 'Shows NEW at every station and packing' },
  { who: 'Stations', Icon: Flame, text: 'Each one taps “I saw it”' },
  { who: 'Hassan', Icon: ChefHat, text: 'Sees “4 of 4 seen”; ovens adjust' },
];

interface Decision {
  q: string;
  yes: string;
}

// Decisions sit after proposed step 1 (two of them) and after step 3.
const DECISIONS: Decision[] = [
  { q: 'Above 2× usual?', yes: 'Yes: above twice the usual amount needs Hassan’s tick' },
  { q: 'After 03:30?', yes: 'Yes: the shop needs Hassan’s approval' },
  { q: 'Station offline?', yes: 'Yes: queue it, show “not sent”, retry' },
];

const Arrow: React.FC<{ w: number; label?: string; color?: string }> = ({ w, label, color = '#6E6D70' }) => (
  <div className="flex-shrink-0 relative flex items-center justify-center h-[150px]" style={{ width: w }}>
    <ArrowRight className="w-7 h-7" style={{ color }} />
    {label && <span className="absolute top-[40px] text-[22px] font-bold text-[#525254] leading-none">{label}</span>}
  </div>
);

const StepBox: React.FC<{ n: number; s: Step; w?: number; tone: 'plain' | 'pain' | 'good'; shown: boolean }> = ({ n, s, w, tone, shown }) => {
  const border = tone === 'pain' ? 'border-[#E5391C] bg-red-50' : tone === 'good' ? 'border-emerald-600 bg-emerald-50' : 'border-[#CFC8BC] bg-white';
  return (
    <div
      className={`relative flex-shrink-0 transition-all duration-300 ${shown ? 'opacity-100 scale-100' : 'opacity-0 scale-90'} ${w ? '' : 'flex-1 min-w-0'}`}
      style={w ? { width: w } : undefined}
    >
      <div className={`h-[150px] rounded-xl border-2 ${border} px-2 pt-4 pb-2 flex flex-col gap-1 overflow-hidden`}>
        <div className="flex items-center gap-1.5 text-[22px] font-bold text-[#525254] leading-[1.1] pl-3">
          <s.Icon className="w-5 h-5 flex-shrink-0" />
          <span className="truncate">{s.who}</span>
        </div>
        <div className="text-[22px] font-semibold text-[#222222] leading-[1.15]">{s.text}</div>
      </div>
      <span
        className={`absolute -left-2 -top-3 w-[34px] h-[34px] rounded-full flex items-center justify-center text-[22px] font-bold text-white ${
          tone === 'pain' ? 'bg-[#E5391C]' : tone === 'good' ? 'bg-emerald-600' : 'bg-[#525254]'
        }`}
      >
        {n}
      </span>
      {s.pain && shown && (
        <span className="absolute left-1/2 -translate-x-1/2 -bottom-[17px] rounded-full bg-[#E5391C] text-white text-[22px] font-bold px-3 leading-[32px] whitespace-nowrap">
          {s.pain}
        </span>
      )}
    </div>
  );
};

const Diamond: React.FC<{ d: Decision; open: boolean }> = ({ d, open }) => (
  <div
    className="flex-shrink-0 overflow-hidden transition-all duration-500"
    style={{ width: open ? 195 + 46 : 0, opacity: open ? 1 : 0 }}
  >
    <div className="flex" style={{ width: 195 + 46 }}>
      <div className="flex flex-col" style={{ width: 195 }}>
        <div className="relative h-[150px] w-[195px]">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polygon points="50,2 98,50 50,98 2,50" fill="#FEF3C7" stroke="#d97706" strokeWidth={3} vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-center text-[22px] font-bold text-amber-900 leading-[1.1] px-[48px]">{d.q}</div>
        </div>
        <div className="flex justify-center h-[16px] text-amber-600">
          <ArrowDown className="w-5 h-5" />
        </div>
        <div className="rounded-xl border-2 border-amber-500 bg-amber-50 px-2 py-1 text-[22px] font-semibold text-amber-900 leading-[1.1]">{d.yes}</div>
      </div>
      <Arrow w={46} label="No" />
    </div>
  </div>
);

export const FlowBuilderDemo: React.FC = () => {
  const [today, setToday] = useState(0);
  const [prop, setProp] = useState(0);
  const [dec, setDec] = useState(0);
  const [counted, setCounted] = useState(false);
  const [run, setRun] = useState<'today' | 'prop' | 'dec' | null>(null);

  useEffect(() => {
    if (!run) return;
    const limit = run === 'today' ? 9 : run === 'prop' ? 4 : 3;
    const set = run === 'today' ? setToday : run === 'prop' ? setProp : setDec;
    const id = window.setInterval(() => {
      set((v) => {
        if (v + 1 >= limit) window.setTimeout(() => setRun(null), 0);
        return Math.min(limit, v + 1);
      });
    }, run === 'dec' ? 800 : 500);
    return () => window.clearInterval(id);
  }, [run]);

  const reset = () => {
    setRun(null);
    setToday(0);
    setProp(0);
    setDec(0);
    setCounted(false);
  };

  const busy = run !== null;
  const hint = counted
    ? 'A flow is the shortest path from goal to done, with its decisions visible.'
    : dec === 3
    ? 'The exceptions are now drawn as decisions, not discovered at 03:40.'
    : prop === 4
    ? 'Same goal in 4 steps. What could go wrong on the way? Think in silence.'
    : today === 9
    ? 'The red steps are where it hurts. Could the goal be reached in fewer steps?'
    : today > 0
    ? 'Building today’s flow, one step at a time…'
    : 'Think in silence: how many steps does it take today for a change to reach every station?';

  const decShown = (i: number) => dec > i;
  // Decisions order along the lane: D1, D2 after step 1; D3 after step 3.
  const dividerArrow = (shown: boolean) => (
    <div className="flex-shrink-0 transition-all duration-300 overflow-hidden" style={{ width: shown ? 26 : 0, opacity: shown ? 1 : 0 }}>
      <Arrow w={26} />
    </div>
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
      {/* Controls */}
      <div className="flex-shrink-0 h-[64px] flex items-center gap-3">
        <div className="text-[30px] font-bold text-[#222222] flex-shrink-0 pr-2">Flow: “Handle a late change”</div>
        <div className="flex-1" />
        <button onClick={() => setRun('today')} disabled={busy || today > 0} className={PRIMARY}>
          1 · Show today
        </button>
        <button onClick={() => setRun('prop')} disabled={busy || today < 9 || prop > 0} className={PRIMARY}>
          2 · Show proposed
        </button>
        <button onClick={() => setRun('dec')} disabled={busy || prop < 4 || dec > 0} className={PRIMARY}>
          <Plus className="w-6 h-6" />3 · Add the decisions
        </button>
        <button onClick={() => setCounted(true)} disabled={busy || dec < 3 || counted} className={PRIMARY}>
          <Scale className="w-6 h-6" />4 · Count
        </button>
        <button onClick={reset} className={SECONDARY}>
          <RotateCcw className="w-6 h-6" />
          Reset
        </button>
      </div>

      {/* TODAY lane */}
      <div className="flex-shrink-0 h-[186px] flex gap-3 bg-white border border-[#E8E2D9] rounded-2xl px-3 pt-4">
        <div className="w-[150px] flex-shrink-0 flex flex-col">
          <div className="text-[28px] font-bold text-[#C92B10] leading-[1.1]">TODAY</div>
          {counted ? (
            <div className="text-[22px] leading-[1.15] text-[#222222] font-semibold">
              <div className="text-[30px] font-bold text-[#C92B10]">9 steps</div>
              <div>3 pain points</div>
              <div>about 10 min</div>
            </div>
          ) : (
            <div className="text-[22px] text-[#6E6D70] leading-[1.15]">how it works now</div>
          )}
        </div>
        <div className="flex-1 min-w-0 flex items-start">
          {TODAY.map((s, i) => (
            <React.Fragment key={i}>
              <StepBox n={i + 1} s={s} w={158} tone={s.pain ? 'pain' : 'plain'} shown={today > i} />
              {i < TODAY.length - 1 && (
                <div className="flex-shrink-0 h-[150px] flex items-center justify-center transition-opacity duration-300" style={{ width: 22, opacity: today > i + 1 ? 1 : 0 }}>
                  <ArrowRight className="w-5 h-5 text-[#6E6D70]" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* PROPOSED lane */}
      <div className="flex-shrink-0 h-[298px] flex gap-3 bg-white border border-[#E8E2D9] rounded-2xl px-3 pt-4">
        <div className="w-[150px] flex-shrink-0 flex flex-col">
          <div className="text-[28px] font-bold text-emerald-700 leading-[1.1]">PROPOSED</div>
          {counted ? (
            <div className="text-[22px] leading-[1.15] text-[#222222] font-semibold">
              <div className="text-[30px] font-bold text-emerald-700">4 steps</div>
              <div>+ 3 decisions</div>
              <div>under 1 min</div>
            </div>
          ) : (
            <div className="text-[22px] text-[#6E6D70] leading-[1.15]">the new flow</div>
          )}
        </div>
        <div className="flex-1 min-w-0 flex items-start">
          <div className="w-2 flex-shrink-0" /><StepBox n={1} s={PROPOSED[0]} tone="good" shown={prop > 0} />
          {/* D1 and D2 follow step 1 */}
          {dividerArrow(decShown(0))}
          <Diamond d={DECISIONS[0]} open={decShown(0)} />
          {dividerArrow(decShown(1))}
          <Diamond d={DECISIONS[1]} open={decShown(1)} />
          <div className="flex-shrink-0 transition-opacity duration-300" style={{ opacity: prop > 1 ? 1 : 0 }}>
            <Arrow w={26} color="#059669" />
          </div>
          <StepBox n={2} s={PROPOSED[1]} tone="good" shown={prop > 1} />
          <div className="flex-shrink-0 transition-opacity duration-300" style={{ opacity: prop > 2 ? 1 : 0 }}>
            <Arrow w={26} color="#059669" />
          </div>
          <StepBox n={3} s={PROPOSED[2]} tone="good" shown={prop > 2} />
          {dividerArrow(decShown(2))}
          <Diamond d={DECISIONS[2]} open={decShown(2)} />
          <div className="flex-shrink-0 transition-opacity duration-300" style={{ opacity: prop > 3 ? 1 : 0 }}>
            <Arrow w={26} color="#059669" />
          </div>
          <StepBox n={4} s={PROPOSED[3]} tone="good" shown={prop > 3} />
        </div>
      </div>

      {/* Hint / comparison */}
      <div
        className={`flex-1 min-h-0 rounded-2xl border-2 px-5 flex items-center gap-4 ${counted ? 'border-[#E5391C] bg-red-50' : 'border-[#E8E2D9] bg-white'}`}
      >
        {!counted && <Eye className="w-8 h-8 text-[#E5391C] flex-shrink-0" />}
        <div className="flex-1 min-w-0 text-[28px] font-bold leading-[1.1] text-[#222222]">{hint}</div>
        {counted && (
          <div className="flex-shrink-0 w-[620px] flex flex-col gap-1">
            <div className="flex items-center gap-3 text-[22px] font-bold leading-none">
              <span className="w-[100px] text-[#C92B10]">Today</span>
              <div className="h-5 rounded bg-[#E5391C] w-[240px]" />
              <span className="text-[#222222] whitespace-nowrap">about 10 min</span>
            </div>
            <div className="flex items-center gap-3 text-[22px] font-bold leading-none">
              <span className="w-[100px] text-emerald-700">Proposed</span>
              <div className="h-5 rounded bg-emerald-600 w-[32px]" />
              <span className="text-[#222222]">under 1 min</span>
              <span className="text-[#6E6D70] font-semibold">(illustrative)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
