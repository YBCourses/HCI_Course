import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Check, User, Hand, HelpCircle, Sparkles } from 'lucide-react';

// AHA: a gulf is a GAP between what the person wants and what the screen tells them.
// Execution gulf = "can I tell HOW to do it?" (person -> screen). Evaluation gulf = "can I tell WHAT HAPPENED?" (screen -> person).
// Same task ("Confirm a change was seen"), two screens: on BAD the gaps are drawn wide and red, on GOOD they close and turn green.
// Mock-ups of the bakery board for ILLUSTRATION ONLY (not the design students must produce). Case: session6-case.md.

type Version = 'bad' | 'good';
type GulfState = 'idle' | 'wide' | 'narrow';

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

const css = `
@keyframes gfTap { 0%,100% { transform: translate(0,0) scale(1); } 40% { transform: translate(-6px,-8px) scale(.92); } 60% { transform: translate(-6px,-8px) scale(.92); } }
.gf-tap { animation: gfTap 1100ms ease-in-out 2; }
@keyframes gfPop { 0% { opacity: 0; transform: translateY(8px) scale(.9); } 100% { opacity: 1; transform: none; } }
.gf-pop { animation: gfPop 420ms cubic-bezier(.2,.9,.3,1.2) both; }
@keyframes gfPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(220,38,38,.45); } 50% { box-shadow: 0 0 0 10px rgba(220,38,38,0); } }
.gf-pulse { animation: gfPulse 1400ms ease-in-out infinite; }
`;

const GULF_TEXT: Record<GulfState, string> = { idle: 'Not judged yet', wide: 'Wide gap', narrow: 'Narrow gap' };

// One gulf drawn as a track between the person and the screen. The green bridge covers part of the distance, the red dashed zone is the gap.
const Gulf: React.FC<{ kind: 'exec' | 'eval'; state: GulfState }> = ({ kind, state }) => {
  const exec = kind === 'exec';
  // how much of the distance the screen covers for the person
  const pct = state === 'narrow' ? 100 : state === 'wide' ? (exec ? 15 : 0) : 0;
  const tone = state === 'narrow' ? 'text-emerald-700' : state === 'wide' ? 'text-red-600' : 'text-[#6E6D70]';
  const Arrow = exec ? ArrowRight : ArrowLeft;
  const gap = 100 - pct;
  return (
    <div className="flex flex-col gap-1">
      <div className="text-[22px] font-bold tracking-wide text-[#222222] leading-tight">{exec ? 'EXECUTION GULF' : 'EVALUATION GULF'}</div>
      <div className="text-[22px] leading-tight text-[#525254]">{exec ? 'Can I tell HOW to do it?' : 'Can I tell WHAT HAPPENED?'}</div>
      <div className={`h-12 w-full flex ${exec ? '' : 'flex-row-reverse'} rounded-lg overflow-hidden border ${state === 'idle' ? 'border-dashed border-[#C9C3B8] bg-[#FAF9F6]' : state === 'wide' ? 'border-red-300 bg-red-50' : 'border-emerald-400 bg-emerald-50'}`}>
        <div
          className={`h-full flex items-center ${exec ? 'justify-end' : 'justify-start'} transition-all duration-700 overflow-hidden ${state === 'narrow' ? 'bg-emerald-500 text-white' : 'bg-[#C9C3B8] text-white'}`}
          style={{ width: `${pct}%` }}
        >
          {pct >= 15 && <Arrow className="w-7 h-7 mx-1 flex-shrink-0" />}
        </div>
        <div className="h-full flex items-center justify-center transition-all duration-700 overflow-hidden" style={{ width: `${gap}%` }}>
          {gap > 0 && (
            <span className={`text-[28px] font-bold ${state === 'wide' ? 'text-red-600' : 'text-[#B5B0A8]'}`}>{state === 'wide' ? '? ? ?' : '?'}</span>
          )}
        </div>
      </div>
      <div className={`text-[24px] font-bold leading-tight ${tone}`}>
        {GULF_TEXT[state]}
      </div>
    </div>
  );
};

const StationScreen: React.FC<{ version: Version; step: number }> = ({ version, step }) => {
  const tapped = step >= 2;
  const bad = version === 'bad';
  return (
    <div className="h-full rounded-2xl border-[3px] border-[#222222] bg-white flex flex-col overflow-hidden relative">
      <div className="flex items-center justify-between bg-[#222222] text-white px-4 py-1.5">
        <span className="text-[24px] font-bold">Oven 2</span>
        <span className="text-[22px] text-stone-300">03:20</span>
      </div>
      <div className="flex-1 min-h-0 p-3 flex flex-col gap-2">
        <div className="rounded-xl border-2 border-amber-400 bg-amber-50 px-3 py-2 relative">
          <span className="inline-block rounded-md bg-[#E5391C] text-white text-[22px] font-bold px-2 mr-2">NEW</span>
          <span className="text-[26px] font-bold text-[#222222]">Shop 14: +60 baguettes</span>
          {bad && (
            <span className={`absolute right-2 bottom-1 text-[22px] ${tapped ? 'text-[#B5B0A8]' : 'text-[#B5B0A8]'}`} style={{ letterSpacing: 0 }}>
              ack
            </span>
          )}
        </div>
        {bad ? (
          <div className="flex-1 min-h-0 flex flex-col justify-center gap-2 text-[22px] text-[#525254]">
            <div className="flex items-center gap-2 relative">
              <span className="text-[#B5B0A8]">Croissants, 40 min cycle</span>
              {step >= 2 && (
                <span className="gf-tap absolute right-[8px] -bottom-2 text-[#222222]"><Hand className="w-9 h-9" /></span>
              )}
            </div>
            <div className="h-[56px] flex items-center">
              {step >= 2 ? (
                <span className="gf-pop rounded-lg border-2 border-dashed border-red-300 bg-red-50 px-2 py-1 text-[22px] text-red-600 font-bold">Nothing changed on screen.</span>
              ) : (
                <span className="text-[#B5B0A8]">Oven 2: croissants</span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col gap-2 justify-center">
            <div className="relative">
              <div
                className={`rounded-2xl flex items-center justify-center gap-3 h-[84px] text-[34px] font-bold text-white transition-colors duration-500 ${tapped ? 'bg-emerald-600' : 'bg-blue-600'}`}
              >
                <Check className="w-9 h-9" strokeWidth={3} />
                {tapped ? <span className="gf-pop">Seen 03:41</span> : 'I saw it'}
              </div>
              {tapped && <span className="gf-tap absolute right-[30px] top-[44px] text-[#222222] drop-shadow"><Hand className="w-9 h-9" /></span>}
            </div>
            <div className="h-[72px] flex flex-col items-center justify-center gap-1">
              {tapped ? (
                <>
                  <span className="flex gap-1.5">
                    {['O1', 'O2', 'O3', 'Pack'].map((s, i) => (
                      <span key={s} className={`gf-pop rounded-md px-1.5 text-[22px] font-bold ${i < 3 ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-500'}`} style={{ animationDelay: `${i * 120}ms` }}>{s}</span>
                    ))}
                  </span>
                  <span className="text-[22px] font-bold text-emerald-700 gf-pop">3 of 4 stations have seen it</span>
                </>
              ) : (
                <span className="text-[22px] text-[#6E6D70]">Press once when you have seen it.</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const THINK: Record<Version, Record<number, string>> = {
  bad: {
    1: 'Where do I press? Is that even a button?',
    2: 'Did it count? I cannot tell. Tap again?',
  },
  good: {
    1: 'A big button: "I saw it". I press it.',
    2: 'Done. And Hassan can see it too.',
  },
};

const Column: React.FC<{ version: Version; step: number }> = ({ version, step }) => {
  const bad = version === 'bad';
  const exec: GulfState = step < 1 ? 'idle' : bad ? 'wide' : 'narrow';
  const evalG: GulfState = step < 2 ? 'idle' : bad ? 'wide' : 'narrow';
  const bubble = step >= 1 ? THINK[version][Math.min(step, 2)] : null;
  return (
    <div className={`rounded-2xl border-2 bg-white flex flex-col min-h-0 overflow-hidden ${bad ? 'border-red-200' : 'border-emerald-300'}`}>
      <div className={`h-12 flex-shrink-0 px-4 flex items-center gap-3 ${bad ? 'bg-red-50' : 'bg-emerald-50'}`}>
        <span className={`rounded-full px-3 text-[22px] font-bold text-white ${bad ? 'bg-red-600' : 'bg-emerald-600'}`}>{bad ? 'BAD' : 'GOOD'}</span>
        <span className="text-[26px] font-bold text-[#222222]">{bad ? 'A tiny grey "ack"' : 'A big "I saw it" button'}</span>
        {step >= 3 && (
          <span className={`ml-auto text-[24px] font-bold ${bad ? 'text-red-600' : 'text-emerald-700'}`}>{bad ? '2 wide gulfs' : '2 narrow gulfs'}</span>
        )}
      </div>
      <div className="flex-1 min-h-0 p-3 flex items-stretch gap-4">
        {/* the person */}
        <div className="w-[196px] flex-shrink-0 flex flex-col items-center gap-2">
          <div className="w-[84px] h-[84px] rounded-full bg-blue-50 border-2 border-blue-300 flex items-center justify-center text-blue-700"><User className="w-12 h-12" /></div>
          <div className="text-center leading-tight">
            <div className="text-[26px] font-bold text-[#222222]">Salma</div>
            <div className="text-[22px] text-[#525254]">oven baker, floury hands</div>
          </div>
          <div className="flex-1 min-h-0 w-full flex items-start">
            {bubble ? (
              <div key={`${version}${step}`} className={`gf-pop w-full rounded-2xl border-2 px-2.5 py-2 text-[24px] leading-[1.15] font-bold ${bad ? 'border-red-300 bg-red-50 text-red-800' : 'border-emerald-300 bg-emerald-50 text-emerald-800'}`}>
                {bubble}
              </div>
            ) : (
              <div className="w-full rounded-2xl border-2 border-dashed border-[#E8E2D9] px-2.5 py-2 text-[24px] leading-[1.15] text-[#6E6D70] flex items-center gap-2"><HelpCircle className="w-6 h-6 flex-shrink-0" />She wants to say "seen".</div>
            )}
          </div>
        </div>
        {/* the two gulfs */}
        <div className="w-[230px] flex-shrink-0 flex flex-col justify-around">
          <Gulf kind="exec" state={exec} />
          <Gulf kind="eval" state={evalG} />
        </div>
        {/* the screen */}
        <div className="flex-1 min-w-0">
          <StationScreen version={version} step={step} />
        </div>
      </div>
    </div>
  );
};

const STEPS = [
  { head: 'Step 1', text: 'A change has just arrived at Oven 2. Salma must confirm it. Think in silence: on each screen, where would you press?' },
  { head: 'Step 2', text: 'She looks. On the left the way to act is hidden: the execution gulf is wide. On the right it is narrow.' },
  { head: 'Step 3', text: 'She taps. Left: no answer, so the evaluation gulf is wide. Right: an instant answer, so it is narrow.' },
  { head: 'Step 4', text: 'A gulf is the gap between what the person wants and what the screen tells them: HOW to act, and WHAT happened.' },
];

export const GulfsDemo: React.FC = () => {
  const [step, setStep] = useState(0);
  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className={SECONDARY}><ArrowLeft className="w-6 h-6" />Back</button>
        <button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={step === STEPS.length - 1} className={PRIMARY}><ArrowRight className="w-6 h-6" />Next</button>
        <div className="text-[28px] font-bold text-[#222222] ml-2">{step + 1} <span className="text-[#6E6D70] font-normal">of {STEPS.length}</span></div>
        <div className="flex-1 text-[26px] text-[#525254] px-4 truncate">Task: <b className="text-[#222222]">Confirm that a change was seen</b></div>
        <button onClick={() => setStep(0)} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>
      <div className="flex-1 min-h-0 grid grid-cols-2 gap-4">
        <Column version="bad" step={step} />
        <Column version="good" step={step} />
      </div>
      <div className={`h-[84px] flex-shrink-0 rounded-2xl border px-6 flex items-center gap-4 text-[28px] leading-[1.2] ${step === 3 ? 'border-[#FAD6CF] bg-[#FDF5F3] text-[#222222]' : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#222222]'}`}>
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        <span><b className="text-[#E5391C]">{STEPS[step].head}.</b> {STEPS[step].text}</span>
      </div>
    </div>
  );
};
