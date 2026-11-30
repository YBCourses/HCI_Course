import React, { useState } from 'react';
import { Eye, RotateCcw, Check, Clock, Footprints, Sparkles, Timer } from 'lucide-react';

// AHA: a signifier tells you THAT you can act (this is pressable) and, in version D, also WHEN (greyed with "12 min left", then lit).
// Same task, "Mark batch done", four looks, seen from 3 metres by a baker with floury hands (Salma). Recognition numbers are
// illustrative, in our case (12 bakers, from session6-case.md). Mock-ups for ILLUSTRATION ONLY.

type Dist = 3 | 2 | 1;
const SCALE: Record<Dist, number> = { 3: 0.65, 2: 0.82, 1: 1 };

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

const css = `
@keyframes sgPop { 0% { opacity: 0; transform: translateY(10px) scale(.85); } 100% { opacity: 1; transform: none; } }
.sg-pop { animation: sgPop 450ms cubic-bezier(.2,.9,.3,1.2) both; }
@keyframes sgGlow { 0%,100% { box-shadow: 0 0 0 0 rgba(5,150,105,.5); } 50% { box-shadow: 0 0 0 12px rgba(5,150,105,0); } }
.sg-glow { animation: sgGlow 1500ms ease-in-out infinite; }
`;

type V = {
  key: 'A' | 'B' | 'C' | 'D';
  title: string;
  look: string;
  verdict: 'No' | 'Maybe' | 'Yes';
  verdictLine: string;
  n: number;
};

const VERSIONS: V[] = [
  { key: 'A', title: 'A flat grey word', look: 'Looks like a label', verdict: 'No', verdictLine: 'Pressable? No, it looks like text', n: 3 },
  { key: 'B', title: 'An outlined box', look: 'Looks pressable', verdict: 'Maybe', verdictLine: 'Pressable? Maybe', n: 8 },
  { key: 'C', title: 'Big button, check icon', look: 'Clear action', verdict: 'Yes', verdictLine: 'Pressable? Yes', n: 12 },
  { key: 'D', title: 'C plus a state', look: 'Says WHEN too', verdict: 'Yes', verdictLine: 'Pressable? Yes, and when', n: 12 },
];

const VERDICT_STYLE = {
  No: 'bg-red-50 border-red-300 text-red-700',
  Maybe: 'bg-amber-50 border-amber-300 text-amber-800',
  Yes: 'bg-emerald-50 border-emerald-300 text-emerald-800',
} as const;
const BAR_STYLE = { No: 'bg-red-500', Maybe: 'bg-amber-500', Yes: 'bg-emerald-600' } as const;

// the control itself, drawn at its real size (34px text) and scaled for the viewing distance
const Control: React.FC<{ v: V['key']; ready: boolean }> = ({ v, ready }) => {
  if (v === 'A') return <span className="text-[34px] text-[#A9A49B] font-normal">done</span>;
  if (v === 'B') return <span className="text-[34px] text-[#525254] border-2 border-[#9A958C] rounded-md px-5 py-1 inline-block">Done</span>;
  if (v === 'C')
    return (
      <span className="inline-flex items-center gap-3 rounded-2xl bg-emerald-600 text-white text-[34px] font-bold px-7 py-4">
        <Check className="w-9 h-9" strokeWidth={3} />Batch done
      </span>
    );
  return ready ? (
    <span className="sg-glow inline-flex items-center gap-3 rounded-2xl bg-emerald-600 text-white text-[34px] font-bold px-7 py-4 transition-colors">
      <Check className="w-9 h-9" strokeWidth={3} />Batch done
    </span>
  ) : (
    <span className="inline-flex items-center gap-3 rounded-2xl bg-stone-200 text-stone-500 text-[34px] font-bold px-7 py-4 transition-colors">
      <Clock className="w-9 h-9" />12 min left
    </span>
  );
};

export const SignifierDemo: React.FC = () => {
  const [dist, setDist] = useState<Dist>(3);
  const [revealed, setRevealed] = useState(false);
  const [dReady, setDReady] = useState(false);
  const reset = () => { setDist(3); setRevealed(false); setDReady(false); };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <span className="flex items-center gap-2 text-[26px] text-[#525254]"><Footprints className="w-7 h-7" />Walk closer:</span>
        {([3, 2, 1] as Dist[]).map((d) => (
          <button key={d} onClick={() => setDist(d)} className={`${BTN} ${dist === d ? 'bg-[#222222] text-white border border-[#222222]' : 'bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}>{d} m</button>
        ))}
        <button onClick={() => setRevealed(true)} disabled={revealed} className={`${PRIMARY} ml-3`}><Eye className="w-6 h-6" />Reveal</button>
        <button onClick={() => setDReady((r) => !r)} className={SECONDARY}><Timer className="w-6 h-6" />{dReady ? 'Back to 12 min left' : 'Time passes: bake ends'}</button>
        <div className="flex-1" />
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-4 gap-4">
        {VERSIONS.map((v) => (
          <div key={v.key} className="rounded-2xl border-2 border-[#E8E2D9] bg-white flex flex-col min-h-0 overflow-hidden">
            <div className="h-[64px] flex-shrink-0 px-4 flex items-center gap-3 bg-[#F5F2ED] border-b border-[#E8E2D9]">
              <span className="w-11 h-11 rounded-full bg-[#222222] text-white text-[28px] font-bold flex items-center justify-center flex-shrink-0">{v.key}</span>
              <div className="leading-tight min-w-0">
                <div className="text-[26px] font-bold text-[#222222] truncate">{v.title}</div>
              </div>
            </div>
            <div className="p-3 flex flex-col gap-2 flex-1 min-h-0">
              {/* the oven panel, seen from the chosen distance */}
              <div className="h-[150px] flex-shrink-0 rounded-xl border-2 border-[#222222] bg-white flex flex-col overflow-hidden">
                <div className="bg-[#222222] text-white px-3 py-1 text-[22px] flex items-center justify-between">
                  <span className="font-bold">Oven 2: croissants</span><span className="text-stone-300">{dist} m</span>
                </div>
                <div className="flex-1 flex items-center justify-center overflow-hidden">
                  <div style={{ transform: `scale(${SCALE[dist]})`, transition: 'transform 500ms ease' }}>
                    <Control v={v.key} ready={dReady} />
                  </div>
                </div>
              </div>
              {v.key === 'D' ? (
                <div className={`text-[22px] leading-tight font-bold ${dReady ? 'text-emerald-700' : 'text-[#525254]'}`}>
                  {dReady ? 'Lit: the bake has ended' : 'Greyed until the bake ends'}
                </div>
              ) : (
                <div className="text-[22px] leading-tight text-[#525254]">{v.look}</div>
              )}

              {/* result after Reveal */}
              <div className="flex-1 min-h-0 flex flex-col justify-end gap-2">
                {revealed ? (
                  <div className="sg-pop flex flex-col gap-2" style={{ animationDelay: `${VERSIONS.indexOf(v) * 150}ms` }}>
                    <div className={`rounded-xl border-2 px-3 py-1.5 text-[26px] font-bold leading-tight ${VERDICT_STYLE[v.verdict]}`}>{v.verdictLine}</div>
                    <div className="text-[22px] text-[#525254] leading-tight">Knew it can be pressed, from 3 m:</div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-9 rounded-lg bg-stone-100 border border-[#E8E2D9] overflow-hidden">
                        <div className={`h-full ${BAR_STYLE[v.verdict]} transition-all duration-1000`} style={{ width: `${(v.n / 12) * 100}%` }} />
                      </div>
                      <div className="text-[28px] font-bold text-[#222222] w-[140px] text-right whitespace-nowrap">{v.n} of 12</div>
                    </div>
                    {v.key === 'D' && <div className="text-[22px] font-bold text-emerald-700 leading-tight">0 early presses: it also says WHEN.</div>}
                  </div>
                ) : (
                  <div className="rounded-xl border-2 border-dashed border-[#E8E2D9] px-3 py-2 text-[26px] text-[#B5B0A8] font-bold">Pressable? ?</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`h-[72px] flex-shrink-0 rounded-2xl border px-6 flex items-center gap-4 text-[28px] leading-[1.2] ${revealed ? 'border-[#FAD6CF] bg-[#FDF5F3] text-[#222222]' : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#525254]'}`}>
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        {revealed ? (
          <span>A <b>signifier</b> tells you THAT you can act, and in D also WHEN. <span className="text-[24px] text-[#525254]">(Illustrative, in our case: 12 bakers.)</span></span>
        ) : (
          <span><b className="text-[#E5391C]">Think in silence:</b> from 3 metres, which of these tell you they can be pressed?</span>
        )}
      </div>
    </div>
  );
};
