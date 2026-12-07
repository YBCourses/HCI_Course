import React, { useEffect, useRef, useState } from 'react';
import { Play, Square, MousePointer2, MousePointerClick, RotateCcw, Sparkles, Check, X, ClipboardCheck, Plus } from 'lucide-react';

// AHA: a quick test is ONE task + a few NUMBERS (time, clicks, wrong clicks, completed) + a SHORT LIST of problems
// ranked by severity (0 none, 1 cosmetic, 2 minor, 3 major, 4 blocker). Nobody opines: we write what we saw.
// Example numbers are illustrative ("in our case"); the lecturer clicks every step, nothing is filled before.

const TASK = 'A change just arrived. Find out what it is and tell the board you saw it.';
const LIMIT = 10; // success rule (session8-case.md): tapped "I saw it" within 10 s with no wrong tap

type Result = { time: number; clicks: number; wrong: number };
const NAMES = ['Tester A', 'Tester B', 'Tester C'];
// illustrative example run, in our case
const EXAMPLE: Result[] = [
  { time: 7.4, clicks: 2, wrong: 0 },
  { time: 9.1, clicks: 3, wrong: 1 },
  { time: 12.6, clicks: 4, wrong: 2 },
];

const OBS = [
  { id: 0, text: 'Hesitated at the banner', of: 2 },
  { id: 1, text: 'Tapped the banner', of: 1 },
  { id: 2, text: 'Could not read the amount', of: 1 },
  { id: 3, text: 'Thought "Seen" was pressable', of: 1 },
];
const SEV = ['none', 'cosmetic', 'minor', 'major', 'blocker'];
const SEV_COLOR = ['#6E6D70', '#2E6BD6', '#B26A00', '#C0261B', '#7A0F0F'];

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;
const DARK = `${BTN} bg-[#222222] hover:bg-black text-white disabled:opacity-40`;

const css = `
@keyframes tsPop { 0% { opacity: 0; transform: translateY(8px); } 100% { opacity: 1; transform: none; } }
.ts-pop { animation: tsPop 350ms ease-out both; }
`;

export const TestSheetDemo: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // seconds
  const [clicks, setClicks] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [active, setActive] = useState(0);
  const [results, setResults] = useState<(Result | null)[]>([null, null, null]);
  const [problems, setProblems] = useState<number[]>([]); // observation ids, in the order added
  const [sev, setSev] = useState<Record<number, number>>({});
  const t0 = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((performance.now() - t0.current) / 1000), 100);
    return () => window.clearInterval(id);
  }, [running]);

  const start = () => {
    t0.current = performance.now();
    setElapsed(0);
    setClicks(0);
    setWrong(0);
    setRunning(true);
  };
  const stop = () => {
    const time = (performance.now() - t0.current) / 1000;
    setRunning(false);
    setElapsed(time);
    setResults((r) => r.map((x, i) => (i === active ? { time: Math.round(time * 10) / 10, clicks, wrong } : x)));
    const next = results.findIndex((x, i) => i !== active && x === null);
    if (next >= 0) setActive(next);
  };
  const example = () => {
    setRunning(false);
    setResults(EXAMPLE);
    setActive(2);
    setElapsed(0);
    setClicks(0);
    setWrong(0);
  };
  const reset = () => {
    setRunning(false);
    setElapsed(0);
    setClicks(0);
    setWrong(0);
    setActive(0);
    setResults([null, null, null]);
    setProblems([]);
    setSev({});
  };

  const done = results.filter((r): r is Result => r !== null);
  const sorted = done.map((r) => r.time).sort((a, b) => a - b);
  const median = sorted.length === 0 ? null : sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
  const rated = problems.filter((id) => sev[id] !== undefined);
  const top = rated.length === 0 ? null : [...rated].sort((a, b) => sev[b] - sev[a] || OBS[b].of - OBS[a].of)[0];
  const cur = results[active];

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>

      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <div className="flex-1 min-w-0 rounded-xl bg-[#222222] text-white px-5 h-16 flex items-center gap-3 text-[28px] leading-[1.15]">
          <ClipboardCheck className="w-8 h-8 flex-shrink-0 text-[#FFB300]" />
          <span className="truncate"><b className="text-[#FFB300]">Task:</b> {TASK}</span>
        </div>
        <button onClick={example} className={SECONDARY}><Sparkles className="w-6 h-6" />Example run</button>
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 grid gap-3" style={{ gridTemplateColumns: '430px 1fr 620px' }}>
        {/* stopwatch and counters */}
        <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white p-4 flex flex-col gap-2 min-h-0">
          <div className="text-[24px] font-bold text-[#222222]">Stopwatch for {NAMES[active]}</div>
          <div className={`text-[58px] leading-[1] font-bold tabular-nums ${running ? 'text-[#E5391C]' : 'text-[#222222]'}`}>{elapsed.toFixed(1)} s</div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={start} disabled={running} className={PRIMARY}><Play className="w-6 h-6" />Start</button>
            <button onClick={stop} disabled={!running} className={DARK}><Square className="w-6 h-6" />Stop</button>
          </div>
          <div className="grid grid-cols-1 gap-2 mt-1">
            <button onClick={() => setClicks((c) => c + 1)} disabled={!running} className={SECONDARY}><MousePointer2 className="w-6 h-6" />Click</button>
            <button onClick={() => { setClicks((c) => c + 1); setWrong((w) => w + 1); }} disabled={!running} className={`${SECONDARY} !border-[#C0261B] !text-[#C0261B]`}><MousePointerClick className="w-6 h-6" />Wrong click</button>
          </div>
          <div className="flex items-baseline justify-between text-[24px] text-[#525254] mt-1">
            <span>clicks <b className="text-[#222222] text-[34px]">{clicks}</b></span>
            <span>wrong clicks <b className={`text-[34px] ${wrong > 0 ? 'text-[#C0261B]' : 'text-[#222222]'}`}>{wrong}</b></span>
          </div>
          <div className="text-[22px] leading-[1.2] text-[#525254]">Success: tapped "I saw it" within {LIMIT} s with no wrong tap. A wrong click also counts as a click.</div>
        </div>

        {/* three tester columns */}
        <div className="grid grid-cols-3 gap-3 min-h-0 min-w-0">
          {NAMES.map((n, i) => {
            const r = results[i];
            const ok = r !== null && r.time <= LIMIT && r.wrong === 0;
            const isActive = active === i;
            return (
              <button
                key={n}
                onClick={() => !running && setActive(i)}
                className={`rounded-2xl border-2 p-3 flex flex-col gap-2 text-left min-h-0 ${isActive ? 'border-[#E5391C] bg-[#FFF8F6]' : 'border-[#E8E2D9] bg-white'}`}
              >
                <div className="text-[28px] font-bold text-[#222222]">{n}</div>
                {r === null ? (
                  <div className="text-[24px] text-[#6E6D70]">{isActive ? (running ? 'Testing now...' : 'Next to test') : 'Not tested yet'}</div>
                ) : (
                  <div key={`${r.time}-${r.clicks}`} className="ts-pop flex flex-col gap-1 text-[24px] text-[#525254]">
                    <div>time <b className="text-[34px] text-[#222222]">{r.time.toFixed(1)} s</b></div>
                    <div>clicks <b className="text-[#222222]">{r.clicks}</b></div>
                    <div>wrong clicks <b className={r.wrong > 0 ? 'text-[#C0261B]' : 'text-[#222222]'}>{r.wrong}</b></div>
                    <div className="flex items-center gap-1 font-bold text-[#1B7F4B]"><Check className="w-6 h-6" strokeWidth={3} />Completed</div>
                    <div className={`flex items-center gap-1 font-bold ${ok ? 'text-[#1B7F4B]' : 'text-[#C0261B]'}`}>
                      {ok ? <Check className="w-6 h-6" strokeWidth={3} /> : <X className="w-6 h-6" strokeWidth={3} />}
                      {ok ? 'Success' : 'Not clean'}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* problem list */}
        <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white p-4 flex flex-col gap-2 min-h-0">
          <div className="text-[24px] font-bold text-[#222222]">Problems seen: add, then rate 0 to 4</div>
          <div className="flex-1 min-h-0 flex flex-col justify-between">
            {OBS.map((o) => {
              const id = o.id;
              const added = problems.includes(id);
              return (
                <div key={id} className="flex items-center gap-2 border-t border-[#F0EBE3] pt-1">
                  <div className="w-[200px] flex-shrink-0 text-[22px] leading-[1.15] text-[#222222]">
                    <b>{o.text}</b>
                    {added && <div className="text-[#525254]">{o.of} of 3 testers</div>}
                  </div>
                  {!added ? (
                    <button
                      onClick={() => setProblems((p) => [...p, id])}
                      className="h-[56px] flex-1 rounded-xl border-2 border-dashed border-[#9A958B] bg-[#FAF9F6] hover:bg-stone-100 text-[24px] font-bold text-[#222222] flex items-center justify-center gap-2"
                    >
                      <Plus className="w-6 h-6" />Add to the list
                    </button>
                  ) : (
                    <>
                      <div className="ts-pop flex gap-1">
                        {SEV.map((s, k) => {
                          const on = sev[id] === k;
                          return (
                            <button
                              key={s}
                              onClick={() => setSev((m) => ({ ...m, [id]: k }))}
                              aria-label={`severity ${k} ${s}`}
                              className="w-[56px] h-[56px] rounded-xl border-2 text-[28px] font-bold"
                              style={on ? { backgroundColor: SEV_COLOR[k], borderColor: SEV_COLOR[k], color: '#fff' } : { backgroundColor: '#fff', borderColor: '#E8E2D9', color: '#525254' }}
                            >
                              {k}
                            </button>
                          );
                        })}
                      </div>
                      <div className="text-[22px] font-bold" style={{ color: sev[id] !== undefined ? SEV_COLOR[sev[id]] : '#9A958B' }}>{sev[id] !== undefined ? SEV[sev[id]] : '?'}</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className={`h-[72px] flex-shrink-0 rounded-2xl border px-6 flex items-center gap-4 text-[28px] leading-[1.2] ${done.length > 0 ? 'border-[#FAD6CF] bg-[#FDF5F3] text-[#222222]' : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#525254]'}`}>
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        {done.length === 0 ? (
          <span><b className="text-[#E5391C]">Think in silence:</b> what would you write down while a tester does the task, and what not?</span>
        ) : (
          <span className="truncate">
            Tested <b>{done.length}</b> · completed <b>{done.length} of {done.length}</b> · median time <b>{median!.toFixed(1)} s</b> · top problem:{' '}
            <b>{top === null ? 'not rated yet' : `${OBS[top].text} (${SEV[sev[top]]})`}</b>
            {done.length === 3 && results === EXAMPLE && <span className="text-[22px] text-[#525254]"> (illustrative)</span>}
          </span>
        )}
      </div>
    </div>
  );
};
