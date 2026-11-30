import React, { useEffect, useRef, useState } from 'react';
import { Eye, RotateCcw, Footprints, Sparkles, Timer, Ruler } from 'lucide-react';

// AHA: whether a line is read at 3 m is decided by size, weight AND contrast together. Size alone is not enough:
// version D is as large and bold as C, but pale on a flour haze, and only 4 of 12 bakers read it.
// The same NOW line ("Oven 2: Croissant 120, 14 min") in four looks (session7-case.md; 12 bakers, illustrative, in our case).
// The station-screen mock-up is the SUBJECT: its own text sizes are the thing being compared, so they are not on the UI scale.

type Dist = 1 | 3 | 5;
const SCALE: Record<Dist, number> = { 1: 1, 3: 0.5, 5: 0.3 };
const MIN_MM: Record<Dist, string> = { 1: '2.5', 3: '8', 5: '12.5' }; // about 25 mm per 10 m, bare minimum

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

const css = `
@keyframes rdPop { 0% { opacity: 0; transform: translateY(10px) scale(.9); } 100% { opacity: 1; transform: none; } }
.rd-pop { animation: rdPop 450ms cubic-bezier(.2,.9,.3,1.2) both; }
`;

type Key = 'A' | 'B' | 'C' | 'D';
type V = { key: Key; title: string; look: string; mm: number; verdict: 'No' | 'Some' | 'Yes'; verdictLine: string; n: number };

const VERSIONS: V[] = [
  { key: 'A', title: 'Small, grey', look: 'Letters about 6 mm, light grey on white', mm: 6, verdict: 'No', verdictLine: 'Not readable', n: 1 },
  { key: 'B', title: 'Medium, dark', look: 'Letters about 15 mm, dark on white', mm: 15, verdict: 'Some', verdictLine: 'Only some read it', n: 7 },
  { key: 'C', title: 'Large, bold, very dark', look: 'Letters about 30 mm, very dark on white', mm: 30, verdict: 'Yes', verdictLine: 'Readable', n: 12 },
  { key: 'D', title: 'Large, bold, pale + haze', look: 'Letters about 30 mm, pale grey, flour haze', mm: 30, verdict: 'No', verdictLine: 'Not readable', n: 4 },
];

const VERDICT_STYLE = {
  No: 'bg-red-50 border-red-300 text-red-700',
  Some: 'bg-amber-50 border-amber-300 text-amber-800',
  Yes: 'bg-emerald-50 border-emerald-300 text-emerald-800',
} as const;
const BAR_STYLE = { No: 'bg-red-500', Some: 'bg-amber-500', Yes: 'bg-emerald-600' } as const;

const LINE_STYLE: Record<Key, React.CSSProperties> = {
  A: { fontSize: 15, color: '#BDBDBD', fontWeight: 400 },
  B: { fontSize: 24, color: '#3A3A3A', fontWeight: 400 },
  C: { fontSize: 34, color: '#111111', fontWeight: 800 },
  D: { fontSize: 34, color: '#CFCAC1', fontWeight: 800 },
};

type Phase = 'idle' | 'flash' | 'covered';

export const ReadingDistanceDemo: React.FC = () => {
  const [dist, setDist] = useState<Dist>(3);
  const [phase, setPhase] = useState<Phase>('idle');
  const [left, setLeft] = useState(3);
  const [revealed, setRevealed] = useState(false);
  const timer = useRef<number | null>(null);

  const clear = () => { if (timer.current !== null) { window.clearInterval(timer.current); timer.current = null; } };
  useEffect(() => clear, []);

  const flash = () => {
    clear();
    setPhase('flash');
    setLeft(3);
    let n = 3;
    timer.current = window.setInterval(() => {
      n -= 1;
      if (n <= 0) { clear(); setPhase('covered'); } else setLeft(n);
    }, 1000);
  };
  const pickDist = (d: Dist) => { clear(); setDist(d); setPhase('idle'); };
  const reset = () => { clear(); setDist(3); setPhase('idle'); setRevealed(false); };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <span className="flex items-center gap-2 text-[26px] text-[#525254]"><Footprints className="w-7 h-7" />Reader stands at:</span>
        {([1, 3, 5] as Dist[]).map((d) => (
          <button key={d} onClick={() => pickDist(d)} className={`${BTN} ${dist === d ? 'bg-[#222222] text-white border border-[#222222]' : 'bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}>{d} m</button>
        ))}
        <button onClick={flash} disabled={phase === 'flash'} className={`${SECONDARY} ml-3`}><Timer className="w-6 h-6" />{phase === 'flash' ? `${left}...` : '3 seconds'}</button>
        <button onClick={() => setRevealed(true)} disabled={revealed} className={PRIMARY}><Eye className="w-6 h-6" />Reveal</button>
        <div className="flex-1" />
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-4 gap-4">
        {VERSIONS.map((v, i) => (
          <div key={v.key} className="rounded-2xl border-2 border-[#E8E2D9] bg-white flex flex-col min-h-0 overflow-hidden">
            <div className="h-[60px] flex-shrink-0 px-4 flex items-center gap-3 bg-[#F5F2ED] border-b border-[#E8E2D9]">
              <span className="w-11 h-11 rounded-full bg-[#222222] text-white text-[28px] font-bold flex items-center justify-center flex-shrink-0">{v.key}</span>
              <div className="text-[26px] font-bold text-[#222222] truncate">{v.title}</div>
            </div>
            <div className="p-3 flex flex-col gap-2 flex-1 min-h-0">
              {/* framed station screen, seen from the chosen distance */}
              <div className="h-[168px] flex-shrink-0 rounded-xl border-[6px] border-[#222222] bg-white relative overflow-hidden flex items-center justify-center">
                <div className="absolute top-0 left-0 right-0 bg-[#222222] text-white text-[22px] px-3 leading-[30px] flex justify-between z-10">
                  <span>Station screen</span><span className="text-stone-300">looks {Math.round(SCALE[dist] * 100)}% size</span>
                </div>
                {v.key === 'D' && (
                  <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 30% 40%, rgba(244,240,232,.9), rgba(244,240,232,.55) 60%), repeating-radial-gradient(circle at 70% 60%, rgba(255,255,255,.35) 0 6px, rgba(255,255,255,0) 6px 14px)' }} />
                )}
                {phase === 'covered' ? (
                  <div className="text-[26px] font-bold text-[#6E6D70] text-center px-3">Covered.<br />What did you read?</div>
                ) : (
                  <div style={{ transform: `scale(${SCALE[dist]})`, transition: 'transform 500ms ease', width: 400, flexShrink: 0, paddingTop: 22 }} className="text-center relative">
                    <div style={{ ...LINE_STYLE[v.key], lineHeight: 1.25 }}>Oven 2: Croissant 120, 14 min</div>
                  </div>
                )}
              </div>
              <div className="text-[22px] leading-tight text-[#525254]">{v.look}</div>

              <div className="flex-1 min-h-0 flex flex-col justify-end gap-1.5">
                {revealed ? (
                  <div className="rd-pop flex flex-col gap-1.5" style={{ animationDelay: `${i * 150}ms` }}>
                    <div className={`rounded-xl border-2 px-3 py-1 text-[26px] font-bold leading-tight ${VERDICT_STYLE[v.verdict]}`}>{v.verdictLine}</div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-9 rounded-lg bg-stone-100 border border-[#E8E2D9] overflow-hidden">
                        <div className={`h-full ${BAR_STYLE[v.verdict]} transition-all duration-1000`} style={{ width: `${(v.n / 12) * 100}%` }} />
                      </div>
                      <div className="text-[28px] font-bold text-[#222222] w-[130px] text-right whitespace-nowrap">{v.n} of 12</div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border-2 border-dashed border-[#E8E2D9] px-3 py-1 text-[26px] text-[#B5B0A8] font-bold">Readable? ?</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`h-[104px] flex-shrink-0 rounded-2xl border px-6 py-2 flex flex-col justify-center gap-1 ${revealed ? 'border-[#FAD6CF] bg-[#FDF5F3] text-[#222222]' : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#525254]'}`}>
        <div className="flex items-center gap-4 text-[28px] leading-[1.2]">
          <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
          {revealed ? (
            <span><b>Size, weight and contrast together</b> decide. D is as big as C, but pale in the haze: size alone is not enough. <span className="text-[24px] text-[#525254]">(Illustrative, in our case: 12 bakers.)</span></span>
          ) : (
            <span><b className="text-[#E5391C]">Think in silence:</b> from {dist} m, in 3 seconds, which of these could you read?</span>
          )}
        </div>
        <div className="flex items-center gap-4 text-[22px] leading-[1.2] text-[#525254]">
          <Ruler className="w-7 h-7 flex-shrink-0" />
          <span>Rule of thumb: about 25 mm of letter height per 10 m is a bare minimum. At {dist} m: about {MIN_MM[dist]} mm; for quick reading in glare, several times more.</span>
        </div>
      </div>
    </div>
  );
};
