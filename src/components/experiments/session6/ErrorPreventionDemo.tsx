import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trash2, Undo2, ShieldQuestion, Hand, Ban, MousePointerClick } from 'lucide-react';

// AHA: undo beats asking. People click through "Are you sure?" when they are rushed (34 of 40 slips still lost),
// while undo lets a slip be fixed in one tap (4 lost) with no interruption. All numbers are illustrative, "in our case".
// Source: session6-case.md, "Protections compared": 40 slips in 400 actions; none 40, confirm 34, undo 4, hold 6.

type P = 'none' | 'confirm' | 'undo' | 'hold';
interface Prot { id: P; name: string; short: string; lost: number; verdict: string; effort: string; icon: React.ReactNode }

const PROTS: Prot[] = [
  { id: 'none', name: 'No protection', short: 'None', lost: 40, verdict: 'Nothing stops a slip: every one costs a line.', effort: 'no extra effort', icon: <Ban className="w-7 h-7" /> },
  { id: 'confirm', name: '“Are you sure?”', short: 'Dialog', lost: 34, verdict: 'Rushed people click “Yes” without reading: 34 still lost.', effort: '400 pop-ups to dismiss', icon: <ShieldQuestion className="w-7 h-7" /> },
  { id: 'undo', name: 'Undo for 8 s', short: 'Undo', lost: 4, verdict: 'A slip is fixed in one tap: only 4 lost, no interruption.', effort: 'no interruption', icon: <Undo2 className="w-7 h-7" /> },
  { id: 'hold', name: 'Hold 1 s to delete', short: 'Hold', lost: 6, verdict: 'Hard to do by accident: 6 lost, but every real delete takes 1 s.', effort: '+1 s on every real delete', icon: <Hand className="w-7 h-7" /> },
];

const N = 400, SLIPS = 40;
// 40 fixed slip positions among the 400 actions (one in each block of ten).
const SLIP_AT = Array.from({ length: SLIPS }, (_, k) => k * 10 + ((k * 7 + 3) % 10));
const SLIP_RANK = new Map<number, number>(SLIP_AT.map((idx, k) => [idx, (k * 17) % SLIPS])); // fixed order: which slips get lost

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

const Mock: React.FC<{ p: P }> = ({ p }) => {
  const line = (
    <div className="rounded-xl border-2 border-[#E8E2D9] bg-white px-3 py-2.5 flex items-center gap-2 text-[22px] font-semibold text-[#222222]">
      <span className="flex-1 min-w-0 truncate">Shop 14: +60 baguettes</span>
      <span className="rounded-lg bg-emerald-600 text-white px-3 py-1.5 text-[22px] font-bold">Done</span>
      <span className="rounded-lg bg-red-100 text-red-700 border border-red-300 px-3 py-1.5 text-[22px] font-bold flex items-center gap-1"><Trash2 className="w-5 h-5" />Delete</span>
    </div>
  );
  return (
    <div className="flex flex-col gap-2 h-full" key={p}>
      <style>{`@keyframes epBar{from{width:100%}to{width:0%}} @keyframes epFill{0%{width:0%}70%{width:100%}100%{width:100%}}`}</style>
      <div className="text-[22px] text-[#525254]">Salma’s sleeve touches “Delete” instead of “Done”:</div>
      {p === 'none' && (
        <>
          {line}
          <div className="rounded-xl border-2 border-dashed border-red-400 bg-red-50 px-3 py-4 text-[24px] font-bold text-red-700 text-center line-through decoration-2">Shop 14: +60 baguettes</div>
          <div className="text-[24px] font-bold text-red-700">The line is gone. No way back.</div>
        </>
      )}
      {p === 'confirm' && (
        <>
          {line}
          <div className="rounded-xl border-2 border-[#222222] bg-white p-3 flex flex-col gap-2 shadow-lg">
            <div className="text-[26px] font-bold text-[#222222]">Are you sure?</div>
            <div className="flex gap-2">
              <span className="flex-1 rounded-lg border border-[#E8E2D9] bg-white py-2 text-center text-[24px] font-bold text-[#525254]">Cancel</span>
              <span className="flex-1 rounded-lg bg-red-600 py-2 text-center text-[24px] font-bold text-white">Yes, delete</span>
            </div>
          </div>
          <div className="text-[22px] text-[#525254]">Shown on every delete, wanted or not.</div>
        </>
      )}
      {p === 'undo' && (
        <>
          <div className="rounded-xl border-2 border-dashed border-[#E8E2D9] bg-[#FAF9F6] px-3 py-2.5 text-[22px] text-[#6E6D70] line-through">Shop 14: +60 baguettes</div>
          <div className="rounded-xl bg-[#222222] text-white p-3 flex flex-col gap-2">
            <div className="flex items-center gap-3 text-[24px] font-bold">
              <span className="flex-1">Line deleted</span>
              <span className="rounded-lg bg-white text-[#222222] px-3 py-1.5 flex items-center gap-1"><Undo2 className="w-5 h-5" />Undo</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/25 overflow-hidden"><div className="h-full bg-amber-400" style={{ animation: 'epBar 8s linear infinite' }} /></div>
            <div className="text-[22px] text-stone-300">8 seconds to change your mind</div>
          </div>
        </>
      )}
      {p === 'hold' && (
        <>
          <div className="rounded-xl border-2 border-[#E8E2D9] bg-white px-3 py-2.5 flex items-center gap-2 text-[22px] font-semibold text-[#222222]">
            <span className="flex-1 min-w-0 truncate">Shop 14: +60 baguettes</span>
            <span className="rounded-lg bg-emerald-600 text-white px-3 py-1.5 font-bold">Done</span>
          </div>
          <div className="relative rounded-xl border-2 border-red-400 bg-red-50 overflow-hidden h-[64px] flex items-center justify-center text-[24px] font-bold text-red-800">
            <div className="absolute inset-y-0 left-0 bg-red-300" style={{ animation: 'epFill 2.2s linear infinite' }} />
            <span className="relative flex items-center gap-2"><Hand className="w-6 h-6" />Hold 1 s to delete</span>
          </div>
          <div className="text-[22px] text-[#525254]">A quick brush with a sleeve does nothing.</div>
        </>
      )}
    </div>
  );
};

export const ErrorPreventionDemo: React.FC = () => {
  const [sel, setSel] = useState<P>('none');
  const [n, setN] = useState(0);               // actions played for the selected protection
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<Partial<Record<P, boolean>>>({});
  const timer = useRef<number | undefined>(undefined);

  const prot = PROTS.find((x) => x.id === sel)!;
  const ran = !!results[sel];
  const shown = ran ? N : n;

  useEffect(() => () => window.clearInterval(timer.current), []);

  const choose = (p: P) => { if (running) return; setSel(p); setN(0); };
  const run = () => {
    if (running) return;
    setN(0); setRunning(true);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      setN((v) => {
        const nv = Math.min(N, v + 5);
        if (nv >= N) { window.clearInterval(timer.current); setRunning(false); setResults((r) => ({ ...r, [sel]: true })); }
        return nv;
      });
    }, 30);
  };
  const reset = () => { window.clearInterval(timer.current); setRunning(false); setN(0); setResults({}); setSel('none'); };

  const isLost = (idx: number) => (SLIP_RANK.get(idx) ?? 99) < prot.lost;
  let slipsSoFar = 0, lostSoFar = 0;
  SLIP_AT.forEach((idx) => { if (idx < shown) { slipsSoFar++; if (isLost(idx)) lostSoFar++; } });
  const started = shown > 0;
  const interruptions = sel === 'confirm' ? shown : 0;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        {PROTS.map((p) => (
          <button key={p.id} onClick={() => choose(p.id)} disabled={running && p.id !== sel}
            className={`${BTN} border-2 disabled:opacity-40 ${sel === p.id ? 'bg-red-50 border-[#E5391C] text-[#222222]' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}>
            {p.icon}{p.name}
            {results[p.id] && <span className="rounded-md bg-stone-200 text-[#222222] px-2 text-[22px]">{p.lost}</span>}
          </button>
        ))}
        <div className="flex-1" />
        <button onClick={run} disabled={running} className={PRIMARY}><Play className="w-6 h-6" />Run 400 actions</button>
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 flex gap-4">
        {/* the protection, drawn */}
        <div className="w-[520px] flex-shrink-0 rounded-2xl border-2 border-[#E8E2D9] bg-[#FAF9F6] p-4 flex flex-col gap-2">
          <div className="text-[28px] font-bold text-[#222222]">{prot.name}</div>
          <div className="flex-1 min-h-0"><Mock p={sel} /></div>
        </div>

        {/* 400 actions */}
        <div className="w-[470px] flex-shrink-0 rounded-2xl border-2 border-[#E8E2D9] bg-white p-4 flex flex-col gap-2">
          <div className="text-[26px] font-bold text-[#222222]">400 actions, 40 slips</div>
          <div className="grid gap-[4px] self-center" style={{ gridTemplateColumns: 'repeat(20, 18px)' }}>
            {Array.from({ length: N }, (_, idx) => {
              const slip = SLIP_RANK.has(idx);
              let cls = 'bg-stone-100 border border-stone-200';
              if (idx < shown) {
                if (!slip) cls = 'bg-stone-400';
                else cls = isLost(idx) ? 'bg-[#E5391C] scale-125' : 'bg-emerald-500 scale-125';
              }
              return <div key={idx} className={`w-[18px] h-[18px] rounded-full transition-all duration-200 ${cls}`} />;
            })}
          </div>
          <div className="text-[22px] text-[#525254] leading-[1.25]">
            <span className="inline-block w-3.5 h-3.5 rounded-full bg-stone-400 mr-1.5" />as intended
            <span className="inline-block w-3.5 h-3.5 rounded-full bg-[#E5391C] mx-1.5 ml-4" />slip: line lost
            <span className="inline-block w-3.5 h-3.5 rounded-full bg-emerald-500 mx-1.5 ml-4" />slip: caught
          </div>
        </div>

        {/* counters + comparison */}
        <div className="flex-1 min-w-0 flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white px-4 py-2">
              <div className="text-[22px] text-[#525254]">Lines lost</div>
              <div className="text-[34px] font-bold text-[#E5391C]">{lostSoFar}<span className="text-[22px] text-[#6E6D70] font-normal"> of {slipsSoFar} slips</span></div>
            </div>
            <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white px-4 py-2">
              <div className="text-[22px] text-[#525254]">Interruptions</div>
              <div className="text-[34px] font-bold text-[#222222]">{interruptions}</div>
            </div>
            <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white px-4 py-2">
              <div className="text-[22px] text-[#525254]">Extra effort</div>
              <div className="text-[22px] font-bold text-[#222222] leading-[1.15] pt-1">{started ? prot.effort : '—'}</div>
            </div>
          </div>

          <div className="flex-1 min-h-0 rounded-2xl border-2 border-[#E8E2D9] bg-white p-3 flex flex-col gap-1.5">
            <div className="text-[24px] font-bold text-[#222222]">Lines lost out of 40 slips (illustrative)</div>
            {PROTS.map((p) => {
              const done = !!results[p.id];
              return (
                <div key={p.id} className={`flex-1 min-h-0 flex items-center gap-3 rounded-lg px-2 ${p.id === sel ? 'bg-red-50' : ''}`}>
                  <span className="w-[130px] text-[22px] font-bold text-[#222222]">{p.short}</span>
                  <div className="flex-1 h-6 rounded-full bg-stone-100 overflow-hidden">
                    <div className="h-full rounded-full bg-[#E5391C] transition-all duration-700" style={{ width: done ? `${(p.lost / 40) * 100}%` : '0%' }} />
                  </div>
                  <span className="w-[50px] text-right text-[26px] font-bold text-[#222222]">{done ? p.lost : '?'}</span>
                </div>
              );
            })}
            <div className="text-[24px] font-semibold leading-[1.2] min-h-[58px] flex items-center gap-2 text-[#222222]">
              {ran ? <>{prot.verdict}</> : <span className="text-[#6E6D70] font-normal flex items-center gap-2"><MousePointerClick className="w-6 h-6 flex-shrink-0" />Think in silence: how many of the 40 slips will this save?</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
