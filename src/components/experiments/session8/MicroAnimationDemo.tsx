import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Sparkles, Timer, Hand, Zap, Ban } from 'lucide-react';

// AHA: an animation is FEEDBACK: it must be short and useful. A long or bouncy one makes the baker wait,
// so he taps again (extra taps, maybe a duplicate "I saw it"); reduced motion replaces movement by a simple change.
// Everything on screen is driven by one number p (0 to 1, eased progress) computed from the controls, so the
// button, the timeline bar and the baker's counter always agree. Numbers are illustrative ("in our case").

type Ease = 'ease-out' | 'ease-in' | 'linear';
const EASE_FN: Record<Ease, (t: number) => number> = {
  'ease-out': (t) => 1 - Math.pow(1 - t, 3),
  'ease-in': (t) => t * t * t,
  linear: (t) => t,
};
const DURATIONS = [100, 200, 500, 1500];
const EASES: Ease[] = ['ease-out', 'ease-in', 'linear'];
const PATIENCE = 1000; // ms after which the baker thinks nothing happened and taps again (illustrative)
const SCALE_MS = 2000; // the timeline bar covers 0 to 2 s

const ORANGE: [number, number, number] = [229, 57, 28];
const GREEN: [number, number, number] = [27, 127, 75];
const mixc = (t: number) => `rgb(${ORANGE.map((o, i) => Math.round(o + (GREEN[i] - o) * t)).join(',')})`;

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white`;
const chip = (on: boolean) =>
  `rounded-xl px-4 min-h-[56px] text-[24px] font-bold border-2 flex items-center justify-center gap-2 ${on ? 'bg-[#222222] border-[#222222] text-white' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`;

const css = `
@keyframes maTap { 0% { opacity: .9; transform: scale(.6); } 100% { opacity: 0; transform: scale(1.5); } }
.ma-tap { animation: maTap 600ms ease-out both; }
`;

type Run = { id: number; label: string; ms: number; taps: number };

export const MicroAnimationDemo: React.FC = () => {
  const [dur, setDur] = useState(200);
  const [ease, setEase] = useState<Ease>('ease-out');
  const [bounce, setBounce] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'run' | 'done'>('idle');
  const [t, setT] = useState(0);
  const [runTaps, setRunTaps] = useState(0);
  const [totalTaps, setTotalTaps] = useState(0);
  const [tapKey, setTapKey] = useState(0);
  const [runs, setRuns] = useState<Run[]>([]);
  const raf = useRef<number | null>(null);

  const eff = reduced ? 0 : dur; // movement time actually used
  const stop = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  };
  useEffect(() => stop, []);

  const labelOf = () =>
    reduced ? 'Reduced motion' : dur === 0 ? 'No animation' : bounce ? `Bouncy ${dur / 1000} s` : `${dur} ms, ${ease}`;

  const play = () => {
    stop();
    const d = eff;
    const label = labelOf();
    if (d <= 0) {
      setT(0);
      setRunTaps(0);
      setPhase('done');
      setRuns((r) => [...r.slice(-4), { id: Date.now(), label, ms: 0, taps: 0 }]);
      return;
    }
    setPhase('run');
    setT(0);
    setRunTaps(0);
    const t0 = performance.now();
    let taps = 0;
    const loop = (now: number) => {
      const el = now - t0;
      // the baker taps again each full second he waits while nothing has finished
      const want = Math.floor(el / PATIENCE);
      if (want > taps && el < d) {
        taps = want;
        setRunTaps(taps);
        setTotalTaps((x) => x + 1);
        setTapKey((k) => k + 1);
      }
      if (el >= d) {
        setT(d);
        setPhase('done');
        setRuns((r) => [...r.slice(-4), { id: Date.now(), label, ms: d, taps }]);
        raf.current = null;
        return;
      }
      setT(el);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
  };

  const reset = () => {
    stop();
    setDur(200);
    setEase('ease-out');
    setBounce(false);
    setReduced(false);
    setPhase('idle');
    setT(0);
    setRunTaps(0);
    setTotalTaps(0);
    setRuns([]);
  };

  const preset = (d: number, e: Ease, b: boolean) => {
    stop();
    setDur(d);
    setEase(e);
    setBounce(b);
    setPhase('idle');
    setT(0);
    setRunTaps(0);
  };
  const touch = () => {
    stop();
    setPhase('idle');
    setT(0);
    setRunTaps(0);
  };

  const prog = phase === 'idle' ? 0 : phase === 'done' ? 1 : EASE_FN[ease](Math.min(1, t / Math.max(1, eff)));
  const lin = phase === 'run' ? Math.min(1, t / Math.max(1, eff)) : 1;
  const scale = phase === 'run' && bounce ? 1 + 0.18 * Math.sin(lin * Math.PI * 6) * (1 - lin) : 1;
  const seen = prog >= 0.5;
  const waited = phase === 'run' ? t : phase === 'done' ? eff : 0;
  const isNone = dur === 0 && !reduced;
  const isQuick = dur === 200 && ease === 'ease-out' && !bounce && !reduced;
  const isLong = dur === 1500 && bounce && !reduced;

  const verdict = () => {
    if (phase === 'idle') return null;
    if (phase === 'run') return <span>Look at the button and the baker: <b>how long is he waiting?</b></span>;
    if (reduced) return <span><b>Reduced motion:</b> no movement, the colour and the words just change at once. Same information, no discomfort.</span>;
    if (eff === 0) return <span><b>No animation:</b> the change is instant, but nothing shows <i>that</i> something happened. A short check draw helps.</span>;
    if (runTaps > 0)
      return <span><b className="text-[#C0261B]">Too slow:</b> the baker waited {(eff / 1000).toFixed(1)} s and tapped again {runTaps} time{runTaps > 1 ? 's' : ''}. Feedback must not make people wait.</span>;
    return <span><b className="text-[#1B7F4B]">Short and useful:</b> the answer is there in {eff} ms, no extra tap. It tells him: yes, I saw it.</span>;
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>

      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <button onClick={play} className={PRIMARY}><Play className="w-6 h-6" />Play</button>
        <div className="w-px h-10 bg-[#E8E2D9] mx-1" />
        <button onClick={() => preset(0, 'linear', false)} className={chip(isNone)}><Ban className="w-6 h-6" />None</button>
        <button onClick={() => preset(200, 'ease-out', false)} className={chip(isQuick)}><Zap className="w-6 h-6" />Quick check (200 ms)</button>
        <button onClick={() => preset(1500, 'ease-out', true)} className={chip(isLong)}><Hand className="w-6 h-6" />Long and bouncy (1.5 s)</button>
        <div className="flex-1" />
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 grid gap-3" style={{ gridTemplateColumns: '440px 1fr 500px' }}>
        {/* controls */}
        <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white p-4 flex flex-col gap-3 min-h-0">
          <div>
            <div className="text-[24px] font-bold text-[#222222] mb-1">Duration</div>
            <div className="grid grid-cols-4 gap-2">
              {DURATIONS.map((d) => (
                <button key={d} onClick={() => { setDur(d); setBounce(false); touch(); }} className={chip(dur === d && !bounce)}>{d}<span className="text-[22px] font-medium">ms</span></button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[24px] font-bold text-[#222222] mb-1">Easing</div>
            <div className="grid grid-cols-3 gap-2">
              {EASES.map((e) => (
                <button key={e} onClick={() => { setEase(e); touch(); }} className={`${chip(ease === e)} !px-2`}>{e}</button>
              ))}
            </div>
            <div className="mt-2 text-[22px] leading-[1.2] text-[#525254]">
              {ease === 'ease-out' ? 'Starts fast, settles: for things that appear.' : ease === 'ease-in' ? 'Starts slow, ends fast: for things that leave.' : 'Same speed all the way: feels mechanical.'}
            </div>
          </div>
          <div>
            <div className="text-[24px] font-bold text-[#222222] mb-1">Reduced motion</div>
            <button onClick={() => { setReduced((r) => !r); touch(); }} className={`${chip(reduced)} w-full`}>
              Reduced motion: {reduced ? 'ON' : 'OFF'}
            </button>
            <div className="mt-2 text-[22px] leading-[1.2] text-[#525254]">Some people feel sick from movement: it is a setting on their device.</div>
          </div>
        </div>

        {/* stage + timeline */}
        <div className="rounded-2xl border-2 border-[#E8E2D9] bg-[#FAF9F6] p-4 flex flex-col gap-3 min-h-0 min-w-0">
          <div className="text-[22px] font-bold text-[#525254]">The station screen, Oven 2</div>
          <div className="rounded-xl border-2 border-[#222222] bg-white p-4 flex flex-col items-center gap-3">
            <div className="w-full rounded-lg bg-[#FDECEA] border border-[#F3B7AE] px-4 py-2 text-[28px] font-bold text-[#C0261B] text-center">NEW: shop 14, Baguette +60</div>
            <div className="relative">
              {tapKey > 0 && (
                <span key={tapKey} className="ma-tap absolute inset-0 rounded-2xl border-4 border-[#222222] pointer-events-none" />
              )}
              <div
                className="rounded-2xl text-white font-bold flex items-center justify-center gap-3 select-none"
                style={{ width: 420, height: 100, fontSize: 40, backgroundColor: mixc(prog), transform: `scale(${scale})` }}
              >
                <svg width="44" height="44" viewBox="0 0 36 36" fill="none" style={{ opacity: prog > 0 ? 1 : 0 }}>
                  <path d="M5 19 L14 28 L31 8" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog} />
                </svg>
                {seen ? 'Seen 03:41' : 'I saw it'}
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-0 flex flex-col justify-end gap-1">
            <div className="flex items-center gap-2 text-[24px] font-bold text-[#222222]"><Timer className="w-6 h-6" />Timeline: {reduced ? '0 ms, the change is instant' : dur === 0 ? '0 ms, no animation' : `${dur} ms`}</div>
            <div className="relative h-[44px] rounded-lg bg-white border border-[#E8E2D9]">
              <div className="absolute inset-y-0 left-0 rounded-lg border-2 border-dashed border-[#9A958B]" style={{ width: `${(eff / SCALE_MS) * 100}%` }} />
              <div className="absolute inset-y-1 left-1 rounded-md bg-[#1B7F4B]" style={{ width: `calc(${(eff / SCALE_MS) * prog * 100}% - 4px)`, minWidth: prog > 0 && eff === 0 ? 0 : undefined }} />
              <div className="absolute inset-y-[-6px] w-1 bg-[#C0261B]" style={{ left: `${(PATIENCE / SCALE_MS) * 100}%` }} />
            </div>
            <div className="relative h-[30px] text-[22px] text-[#525254]">
              <span className="absolute left-0">0</span>
              <span className="absolute text-[#C0261B] font-bold -translate-x-1/2 whitespace-nowrap" style={{ left: '50%' }}>1 s: he taps again</span>
              <span className="absolute right-0">2 s</span>
            </div>
          </div>
        </div>

        {/* baker and runs */}
        <div className="flex flex-col gap-3 min-h-0">
          <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white p-4 flex flex-col gap-2">
            <div className="text-[24px] font-bold text-[#222222]">A baker waits for the answer</div>
            <div className="relative h-[28px] rounded-full bg-[#F0EBE3] overflow-hidden">
              <div className={`absolute inset-y-0 left-0 ${waited >= PATIENCE && phase === 'run' ? 'bg-[#C0261B]' : 'bg-[#B26A00]'}`} style={{ width: `${Math.min(1, waited / PATIENCE) * 100}%` }} />
            </div>
            <div className="flex items-baseline justify-between text-[24px]">
              <span className="text-[#525254]">Waited <b className="text-[#222222] text-[34px]">{(waited / 1000).toFixed(1)} s</b></span>
              <span className="text-[#525254]">Extra taps <b className={`text-[34px] ${runTaps > 0 ? 'text-[#C0261B]' : 'text-[#222222]'}`}>{runTaps}</b></span>
            </div>
            <div className="text-[22px] text-[#525254]">Total extra taps so far: <b className="text-[#222222]">{totalTaps}</b></div>
          </div>
          <div className="flex-1 min-h-0 rounded-2xl border-2 border-[#E8E2D9] bg-white p-4 flex flex-col gap-1 overflow-hidden">
            <div className="text-[24px] font-bold text-[#222222]">Runs so far</div>
            {runs.length === 0 ? (
              <div className="text-[22px] text-[#6E6D70]">Press Play to compare the versions.</div>
            ) : (
              runs.map((r) => (
                <div key={r.id} className="flex items-center justify-between text-[22px] leading-[1.2] border-b border-[#F0EBE3] last:border-0 py-0.5">
                  <span className="text-[#222222] truncate">{r.label}</span>
                  <span className={`font-bold whitespace-nowrap ml-2 ${r.taps > 0 ? 'text-[#C0261B]' : 'text-[#1B7F4B]'}`}>{r.taps} extra tap{r.taps === 1 ? '' : 's'}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className={`h-[72px] flex-shrink-0 rounded-2xl border px-6 flex items-center gap-4 text-[28px] leading-[1.2] ${phase === 'idle' ? 'border-[#E8E2D9] bg-[#FAF9F6] text-[#525254]' : 'border-[#FAD6CF] bg-[#FDF5F3] text-[#222222]'}`}>
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        {phase === 'idle' ? (
          <span><b className="text-[#E5391C]">Think in silence:</b> how long should a tap take to feel answered?</span>
        ) : (
          verdict()
        )}
      </div>
    </div>
  );
};
