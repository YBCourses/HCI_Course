import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
  Wrench,
  Search,
  Hash,
  Type,
  Ban,
} from 'lucide-react';

/*
 * AHA: a good error message answers three questions: WHAT happened? WHY? WHAT do I do now?
 * The bad message leaves the three slots empty (flagged red); the good one fills every slot in plain words,
 * with real numbers and no codes. Case: Fresh Batch (teacher/session6-case.md, "Errors and recovery").
 */

interface Msg {
  bad: string;
  title: string; // where the message appears
  happened: string;
  why: string;
  todo: string;
}

const MSGS: Msg[] = [
  {
    bad: 'Error 42: invalid input',
    title: 'Hassan enters "+600 baguettes" for shop 14',
    happened: 'You typed 600.',
    why: 'The amount must be between 1 and 500.',
    todo: 'Change it, or ask Hassan to approve it.',
  },
  {
    bad: 'Network error',
    title: 'A baker taps "I saw it" at Oven 3',
    happened: 'Not sent.',
    why: 'The connection is weak near the ovens.',
    todo: 'We will try again; your plan is still showing.',
  },
  {
    bad: 'Operation failed',
    title: 'Nadia saves a change for shop 14',
    happened: 'The change for shop 14 was not saved.',
    why: 'The screen is offline: it shows the plan from 03:12.',
    todo: 'Keep working from this plan. We send it when the connection is back.',
  },
];

const SLOTS = [
  { key: 'happened' as const, q: 'What happened?', Icon: Search },
  { key: 'why' as const, q: 'Why?', Icon: HelpCircle },
  { key: 'todo' as const, q: 'What do I do now?', Icon: Wrench },
];

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40 disabled:hover:bg-white`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

export const ErrorMessageDemo: React.FC = () => {
  const [i, setI] = useState(0);
  const [steps, setSteps] = useState<number[]>(MSGS.map(() => 0));
  const [view, setView] = useState<'before' | 'after'>('before');
  const m = MSGS[i];
  const step = steps[i];
  const after = step >= 2 && view === 'after';

  const setStep = (s: number) => {
    setSteps((p) => p.map((v, k) => (k === i ? s : v)));
    setView(s >= 2 ? 'after' : 'before');
  };
  const go = (n: number) => {
    setI(n);
    setView(steps[n] >= 2 ? 'after' : 'before');
  };
  const reset = () => {
    setSteps(MSGS.map(() => 0));
    setI(0);
    setView('before');
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <div className="h-12 flex items-center justify-between flex-shrink-0">
        <div className="text-[28px] font-bold text-[#222222]">
          Message {i + 1} of {MSGS.length} <span className="font-medium text-[#6E6D70]">· {m.title}</span>
        </div>
        {step === 0 && (
          <div className="flex items-center gap-2 text-[28px] text-[#525254]">
            <Lightbulb className="w-7 h-7 text-amber-500" />
            Think in silence: what happened? Why? What do I do?
          </div>
        )}
      </div>

      <div className="flex-1 min-h-0 flex gap-6">
        {/* The message as the person sees it */}
        <div className="w-[760px] flex-shrink-0 flex flex-col gap-3">
          <div className="flex items-center gap-3 h-14 flex-shrink-0">
            <div className="text-[28px] font-bold text-[#6E6D70]">The screen says</div>
            <div className="flex-1" />
            {step >= 2 && (
              <div className="flex rounded-xl border border-[#E8E2D9] bg-white overflow-hidden">
                <button
                  onClick={() => setView('before')}
                  className={`px-5 h-14 text-[24px] font-bold ${view === 'before' ? 'bg-red-100 text-red-800' : 'text-[#525254] hover:bg-stone-100'}`}
                >
                  Before
                </button>
                <button
                  onClick={() => setView('after')}
                  className={`px-5 h-14 text-[24px] font-bold border-l border-[#E8E2D9] ${view === 'after' ? 'bg-emerald-100 text-emerald-800' : 'text-[#525254] hover:bg-stone-100'}`}
                >
                  After
                </button>
              </div>
            )}
          </div>
          <div
            className={`flex-1 min-h-0 rounded-3xl border-2 px-8 py-6 flex flex-col justify-center gap-4 transition-colors duration-500 ${
              after ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-red-400'
            }`}
          >
            <div className={`flex items-center gap-3 text-[28px] font-bold ${after ? 'text-emerald-700' : 'text-red-700'}`}>
              {after ? <CheckCircle2 className="w-9 h-9" /> : <XCircle className="w-9 h-9" />}
              {after ? 'A message that helps' : 'A message that blocks'}
            </div>
            <div className="text-[34px] leading-[1.3] font-bold text-[#222222]">
              {after ? `“${m.happened} ${m.why} ${m.todo}”` : `“${m.bad}”`}
            </div>
            {step >= 2 && (
              <div className="flex flex-wrap gap-2">
                {[
                  { Icon: Type, t: 'Plain words' },
                  { Icon: Hash, t: 'Real numbers' },
                  { Icon: Ban, t: 'No codes' },
                ].map(({ Icon, t }) => (
                  <span
                    key={t}
                    className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-[24px] font-bold ${
                      after ? 'bg-white border-emerald-400 text-emerald-800' : 'bg-white border-[#E8E2D9] text-[#6E6D70] line-through'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* The three questions */}
        <div className="flex-1 min-w-0 flex flex-col gap-3">
          <div className="h-14 flex items-center text-[28px] font-bold text-[#6E6D70] flex-shrink-0">
            {step === 0 ? 'The three questions' : step === 1 ? 'The bad message answers none of them' : 'The good message answers all three'}
          </div>
          <div className="flex-1 min-h-0 flex flex-col gap-3">
            {SLOTS.map(({ key, q, Icon }) => {
              const filled = step >= 2;
              const flagged = step === 1;
              return (
                <div
                  key={key}
                  className={`flex-1 min-h-0 rounded-2xl border-2 px-6 py-3 flex flex-col justify-center transition-colors duration-500 ${
                    filled
                      ? 'bg-emerald-50 border-emerald-500'
                      : flagged
                        ? 'bg-[#FFF3EF] border-dashed border-[#E5391C]'
                        : 'bg-[#FAF9F6] border-dashed border-[#E8E2D9]'
                  }`}
                >
                  <div className={`flex items-center gap-2 text-[28px] font-bold ${filled ? 'text-emerald-700' : flagged ? 'text-[#E5391C]' : 'text-[#6E6D70]'}`}>
                    <Icon className="w-7 h-7" />
                    {q}
                    {flagged && (
                      <span className="ml-auto flex items-center gap-2 text-[24px]">
                        <AlertTriangle className="w-6 h-6" />
                        Missing
                      </span>
                    )}
                  </div>
                  {filled && <div className="text-[28px] leading-[1.25] text-[#222222] mt-1">{m[key]}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="h-16 flex items-center gap-3 flex-shrink-0">
        <button onClick={() => go(i - 1)} disabled={i === 0} className={SECONDARY}>
          <ChevronLeft className="w-6 h-6" />
          Previous
        </button>
        <button onClick={() => go(i + 1)} disabled={i === MSGS.length - 1} className={SECONDARY}>
          Next
          <ChevronRight className="w-6 h-6" />
        </button>
        <div className="flex-1" />
        <button onClick={() => setStep(1)} disabled={step >= 1} className={PRIMARY}>
          Reveal 1: what is missing
        </button>
        <button onClick={() => setStep(2)} disabled={step !== 1} className={PRIMARY}>
          Reveal 2: build the good message
        </button>
        <button onClick={reset} className={SECONDARY}>
          <RotateCcw className="w-6 h-6" />
          Reset
        </button>
      </div>
    </div>
  );
};
