import React, { useEffect, useState } from 'react';
import { Check, Clock, Hash, Keyboard, Lock, Minus, Play, Plus, RotateCcw, ShieldCheck, X } from 'lucide-react';

/*
 * ConstraintsDemo (Session 6, slide 16).
 * Entering a changed quantity, "+60 baguettes" for shop 14, with four controls:
 *   1 free text, 2 numbers only, 3 stepper (max 500, steps of 10), 4 stepper + check (above twice the usual quantity, Hassan must tick).
 * "Run 40 entries" replays the same 40 attempts on all four at once. Scripted slips (illustrative, in our case):
 * errors in 40 entries: 7, 3, 1, 0. Caught slips are shown in amber (the control refused or asked), accepted wrong amounts in red.
 * A clock toggle shows the business rule: after 03:30 the form is locked with "Needs Hassan's approval".
 * AHA: the best error message is a design that makes the error impossible.
 */

type Kind = 'ok' | 'blocked' | 'flag' | 'error';
interface Entry {
  val: string;
  kind: Kind;
  msg: string;
}

const N = 40;
const SLIPS: Record<number, string> = { 3: '600', 7: 'sixty', 12: '6O', 17: '600', 22: 'sixty', 28: '6O', 34: '600' };
const HELD = 31; // a baker holds "+" too long: 300 instead of 60 (only possible on a stepper)

function entry(v: number, i: number): Entry {
  if (i === HELD) {
    if (v === 2) return { val: '300', kind: 'error', msg: '300 accepted: wrong amount' };
    if (v === 3) return { val: '300', kind: 'flag', msg: "Above 120: waits for Hassan's tick" };
    return { val: '60', kind: 'ok', msg: 'OK: 60' };
  }
  const slip = SLIPS[i];
  if (!slip) return { val: '60', kind: 'ok', msg: 'OK: 60' };
  const letters = slip !== '600';
  if (v === 0) {
    const why = slip === '600' ? '10 times too many' : slip === 'sixty' ? 'not a number' : 'letter O, not zero';
    return { val: slip, kind: 'error', msg: `"${slip}" accepted: ${why}` };
  }
  if (v === 1) {
    return letters ? { val: slip, kind: 'blocked', msg: 'Letters refused: retype' } : { val: '600', kind: 'error', msg: '600 accepted: 10 times too many' };
  }
  return letters ? { val: '60', kind: 'blocked', msg: 'No keyboard: nothing to mistype' } : { val: '500', kind: 'blocked', msg: 'Stops at the maximum, 500' };
}

const VARIANTS = [
  { name: 'Free text', cap: 'Any key is accepted', Icon: Keyboard },
  { name: 'Numbers only', cap: 'Letters are refused', Icon: Hash },
  { name: 'Stepper', cap: 'Maximum 500, steps of 10', Icon: Plus },
  { name: 'Stepper + check', cap: 'Above twice the usual: Hassan ticks', Icon: ShieldCheck },
];

const TONE: Record<Kind, string> = {
  ok: 'border-emerald-600 bg-emerald-50 text-emerald-800',
  blocked: 'border-amber-500 bg-amber-50 text-amber-800',
  flag: 'border-amber-500 bg-amber-50 text-amber-800',
  error: 'border-red-600 bg-red-50 text-red-700',
};
const DOT: Record<Kind, string> = { ok: 'bg-emerald-500', blocked: 'bg-amber-400', flag: 'bg-amber-400', error: 'bg-red-600' };

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40 disabled:hover:bg-white`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

export const ConstraintsDemo: React.FC = () => {
  const [n, setN] = useState(0); // entries replayed so far
  const [running, setRunning] = useState(false);
  const [late, setLate] = useState(false); // after 03:30

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setN((x) => {
        if (x >= N) return x;
        return x + 1;
      });
    }, 290);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (n >= N) setRunning(false);
  }, [n]);

  const entries = VARIANTS.map((_, v) => Array.from({ length: N }, (_, i) => entry(v, i)));
  const errors = entries.map((e) => e.slice(0, n).filter((x) => x.kind === 'error').length);
  const caught = entries.map((e) => e.slice(0, n).filter((x) => x.kind === 'blocked' || x.kind === 'flag').length);
  const finished = n >= N;

  const run = () => {
    setLate(false);
    setN(1);
    setRunning(true);
  };
  const reset = () => {
    setN(0);
    setRunning(false);
    setLate(false);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 p-4 text-[#222222]">
      <div className="grid grid-cols-4 gap-3 flex-1 min-h-0">
        {VARIANTS.map((vr, v) => {
          const cur: Entry = n > 0 ? entries[v][n - 1] : { val: '60', kind: 'ok', msg: 'Ready' };
          const idle = n === 0;
          const stepper = v >= 2;
          return (
            <div key={vr.name} className="relative rounded-2xl border border-[#E8E2D9] bg-white p-3 flex flex-col gap-2 min-h-0">
              <div className="flex items-center gap-2">
                <span className="w-[40px] h-[40px] rounded-full bg-[#E5391C] text-white flex items-center justify-center text-[26px] font-bold shrink-0">{v + 1}</span>
                <span className="text-[30px] font-bold truncate">{vr.name}</span>
              </div>
              <div className="text-[24px] text-[#525254] flex items-center gap-2 truncate">
                <vr.Icon size={24} className="shrink-0 text-[#E5391C]" /> {vr.cap}
              </div>

              {/* mock-up of the control */}
              <div className="rounded-xl bg-[#FAF9F6] border border-[#E8E2D9] px-3 py-2.5">
                <div className="text-[22px] text-[#525254] mb-1.5">Extra baguettes, shop 14</div>
                {stepper ? (
                  <div className="flex items-center gap-2">
                    <div className="w-[56px] h-[56px] rounded-xl border-2 border-[#222222] bg-white flex items-center justify-center">
                      <Minus size={30} />
                    </div>
                    <div
                      key={`${v}-${n}`}
                      className={`flex-1 h-[56px] rounded-xl border-2 flex items-center justify-center text-[34px] font-bold bg-white ${
                        !idle && cur.kind === 'blocked' ? 'border-amber-500 text-amber-700' : !idle && cur.kind === 'flag' ? 'border-amber-500 text-amber-700' : 'border-[#222222]'
                      }`}
                    >
                      {cur.val}
                    </div>
                    <div className={`w-[56px] h-[56px] rounded-xl border-2 flex items-center justify-center ${!idle && cur.val === '500' ? 'border-stone-300 bg-stone-100 text-stone-400' : 'border-[#222222] bg-white'}`}>
                      <Plus size={30} />
                    </div>
                  </div>
                ) : (
                  <div
                    key={`${v}-${n}`}
                    className={`h-[56px] rounded-xl border-2 bg-white px-3 flex items-center justify-between text-[34px] font-bold ${
                      !idle && cur.kind === 'blocked' ? 'border-amber-500 text-amber-700 line-through' : !idle && cur.kind === 'error' ? 'border-red-600 text-red-700' : 'border-[#222222]'
                    }`}
                  >
                    <span className="truncate">{cur.val}</span>
                    <span className="text-[22px] font-normal text-[#6E6D70] no-underline">{v === 1 ? '0-9 only' : 'ABC abc 123'}</span>
                  </div>
                )}
                {v === 3 && (
                  <div className="mt-1.5 flex items-center gap-2 text-[22px] text-[#525254]">
                    <ShieldCheck size={22} className={cur.kind === 'flag' ? 'text-amber-600' : 'text-[#6E6D70]'} />
                    Usual 60: above 120 needs a tick
                  </div>
                )}
                {v === 2 && <div className="mt-1.5 text-[22px] text-[#525254]">Hold + : stops at 500</div>}
                {v < 2 && <div className="mt-1.5 text-[22px] text-[#525254]">{v === 0 ? 'Whatever is typed goes through' : 'Keyboard shows digits only'}</div>}
              </div>

              {/* outcome */}
              <div
                key={`o-${v}-${n}`}
                className={`rounded-xl border-2 px-3 py-2 min-h-[72px] flex items-center gap-2 text-[24px] font-bold leading-tight ${idle ? 'border-[#E8E2D9] bg-white text-[#6E6D70]' : TONE[cur.kind]}`}
              >
                {!idle && (cur.kind === 'ok' ? <Check size={28} className="shrink-0" /> : cur.kind === 'error' ? <X size={28} className="shrink-0" /> : <ShieldCheck size={28} className="shrink-0" />)}
                {idle ? 'Waiting for the entries' : cur.msg}
              </div>

              {/* the last slip, kept on screen */}
              {(() => {
                let li = -1;
                for (let i = n - 1; i >= 0; i--) {
                  if (entries[v][i].kind !== 'ok') {
                    li = i;
                    break;
                  }
                }
                const last = li >= 0 ? entries[v][li] : null;
                return (
                  <div className={`rounded-xl border-2 border-dashed px-3 py-1.5 flex-1 min-h-0 overflow-hidden ${last ? TONE[last.kind] : 'border-[#E8E2D9] text-[#6E6D70]'}`}>
                    <div className="text-[22px] font-bold">Last slip (entry {li >= 0 ? li + 1 : '-'})</div>
                    <div className="text-[24px] leading-tight">{last ? `${last.val}: ${last.kind === 'error' ? 'got through' : 'stopped'}` : 'none yet'}</div>
                  </div>
                );
              })()}

              {/* 40 entries strip + counter */}
              <div className="flex gap-[2px]">
                {Array.from({ length: N }, (_, i) => (
                  <span key={i} className={`h-[20px] flex-1 rounded-sm ${i < n ? DOT[entries[v][i].kind] : 'bg-stone-200'}`} />
                ))}
              </div>
              <div className="flex items-baseline justify-between mt-auto">
                <span className="text-[28px] font-bold">
                  Errors: <span className={errors[v] === 0 && n > 0 ? 'text-emerald-700' : errors[v] > 0 ? 'text-red-700' : ''}>{n === 0 ? '?' : errors[v]}</span> of {n === 0 ? 40 : n}
                </span>
                <span className="text-[22px] text-[#525254]">{n > 0 ? `${caught[v]} caught` : ''}</span>
              </div>

              {late && (
                <div className="absolute inset-0 rounded-2xl bg-[#222222] text-white flex flex-col items-center justify-center gap-3 text-center px-4">
                  <Lock size={56} className="text-[#FFB4A6]" />
                  <div className="text-[30px] font-bold">Needs Hassan's approval</div>
                  <div className="text-[24px] text-stone-300">After 03:30 the shop cannot change the order alone.</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* bottom: reading, clock, buttons */}
      <div className="shrink-0 flex items-stretch gap-3 h-[84px]">
        <div className="flex-1 min-w-0 rounded-xl border border-[#E8E2D9] bg-[#FAF9F6] px-4 flex items-center text-[26px] leading-snug">
          {finished && !late ? (
            <span className="font-bold">
              Errors in 40 entries: {errors.join(', ')} (illustrative). The best error message is a design that makes the error impossible.
            </span>
          ) : late ? (
            <span className="font-bold">A business rule is a constraint too: after 03:30 the form cannot be used without Hassan.</span>
          ) : n > 0 ? (
            <span className="text-[#525254]">Red: a wrong amount got through. Amber: the control stopped it. Same 40 entries on all four.</span>
          ) : (
            <span className="text-[#525254]">Think in silence: which control lets the most wrong amounts through?</span>
          )}
        </div>
        <button className={`${late ? 'bg-[#222222] text-white' : SECONDARY} ${BTN} border border-[#E8E2D9] w-[260px]`} onClick={() => setLate(!late)}>
          <Clock size={24} /> {late ? 'It is 03:40' : 'It is 03:20'}
        </button>
        <button className={`${PRIMARY} w-[270px]`} onClick={run} disabled={running}>
          <Play size={22} /> Run 40 entries
        </button>
        <button className={`${SECONDARY} w-[170px]`} onClick={reset}>
          <RotateCcw size={22} /> Reset
        </button>
      </div>
    </div>
  );
};
