import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Check, CheckCircle2, Loader2, WifiOff, Inbox, RefreshCw, TriangleAlert, LayoutGrid, Zap } from 'lucide-react';

// AHA: design every state, not only the happy one. One control ("I saw it") lives through six states;
// each state needs a look, a possible action and a message. The failure and offline states are where
// trust is won or lost (a blank or frozen screen is the worst answer).
// Source: session6-case.md, "States of the control 'I saw it'" (all wording kept exactly).

type S = 'ready' | 'working' | 'done' | 'failed' | 'offline' | 'empty';
interface Row { id: S; name: string; sees: string; can: string; says: string; rule: string }

const ROWS: Row[] = [
  { id: 'ready', name: 'Ready', sees: 'big button “I saw it”, blue', can: 'press it', says: '(nothing)', rule: 'Obvious and pressable: one press.' },
  { id: 'working', name: 'Working', sees: 'button greyed, spinner, “Sending…”', can: 'wait (pressing again does nothing)', says: '“Sending…”', rule: 'Show it is working; ignore extra taps.' },
  { id: 'done', name: 'Done', sees: 'green “Seen 03:41”', can: 'nothing (it is done)', says: '“Seen 03:41” and “3 of 4 stations”', rule: 'Confirm what happened, with the time.' },
  { id: 'failed', name: 'Failed', sees: 'red “Not sent. Will try again” with a retry button', can: 'retry', says: '“Weak connection. We keep trying.”', rule: 'Say what happened and keep trying.' },
  { id: 'offline', name: 'Offline', sees: 'grey “Offline: showing the plan from 03:12”', can: 'read the plan', says: 'the last plan is still visible (R7)', rule: 'Keep the last plan visible.' },
  { id: 'empty', name: 'Empty', sees: '“No changes right now”', can: 'nothing', says: 'calm message (not a blank screen)', rule: 'A calm message, never a blank screen.' },
];

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white`;

const Control: React.FC<{ s: S }> = ({ s }) => {
  const base = 'w-full min-h-[84px] rounded-2xl flex items-center justify-center gap-3 px-4 text-center';
  switch (s) {
    case 'ready':
      return <div className={`${base} bg-blue-600 text-white text-[34px] font-bold`}><Check className="w-9 h-9" strokeWidth={3} />I saw it</div>;
    case 'working':
      return <div className={`${base} bg-stone-200 text-stone-500 text-[34px] font-bold`}><Loader2 className="w-9 h-9 animate-spin" />Sending…</div>;
    case 'done':
      return <div className={`${base} bg-emerald-600 text-white text-[34px] font-bold`}><CheckCircle2 className="w-9 h-9" />Seen 03:41</div>;
    case 'failed':
      return (
        <div className={`${base} bg-red-50 border-2 border-red-500 text-red-700 text-[24px] font-bold justify-between`}>
          <span className="flex items-center gap-2 text-left leading-[1.15]"><TriangleAlert className="w-8 h-8 flex-shrink-0" />Not sent. Will try again</span>
          <span className="rounded-xl bg-red-600 text-white px-4 py-2.5 flex items-center gap-2 flex-shrink-0"><RefreshCw className="w-6 h-6" />Retry</span>
        </div>
      );
    case 'offline':
      return <div className={`${base} bg-stone-300 text-stone-700 text-[24px] font-bold`}><WifiOff className="w-8 h-8 flex-shrink-0" /><span className="leading-[1.15] text-left">Offline: showing the plan from 03:12</span></div>;
    case 'empty':
      return <div className={`${base} bg-[#FAF9F6] border-2 border-dashed border-[#E8E2D9] text-[#525254] text-[28px] font-bold`}><Inbox className="w-9 h-9" />No changes right now</div>;
  }
};

const PLAN = ['Oven 1 · baking', 'Oven 2 · baking', 'Oven 3 · free'];

const Screen: React.FC<{ s: S }> = ({ s }) => {
  const row = ROWS.find((r) => r.id === s)!;
  const counter = s === 'done' ? '3 of 4 stations have seen it' : null;
  return (
    <div className="h-full rounded-2xl border-2 border-[#222222] bg-white flex flex-col overflow-hidden" style={{ animation: 'stFade 450ms ease' }}>
      <div className="h-[52px] flex-shrink-0 bg-[#222222] text-white px-4 flex items-center justify-between text-[24px] font-bold">
        <span>Oven 2 station</span>
        <span className={`flex items-center gap-2 ${s === 'offline' ? 'text-amber-300' : 'text-emerald-300'}`}>
          {s === 'offline' ? <WifiOff className="w-6 h-6" /> : <Zap className="w-6 h-6" />}{s === 'offline' ? 'no signal' : 'online'}
        </span>
      </div>
      <div className="flex-1 min-h-0 p-4 flex flex-col gap-3">
        {s === 'empty' ? (
          <div className="rounded-xl border border-[#E8E2D9] bg-[#FAF9F6] px-4 py-3 text-[24px] text-[#525254]">Plan: all lines up to date</div>
        ) : (
          <div className="rounded-xl border-2 border-[#E5391C] bg-red-50 px-4 py-3 flex items-center gap-3 text-[26px] font-bold text-[#222222]">
            <span className="rounded-lg bg-[#E5391C] text-white px-2 text-[22px]">NEW</span>Shop 14: +60 baguettes
          </div>
        )}
        <Control s={s} />
        <div className="min-h-[34px] text-[24px] text-[#222222] font-semibold leading-[1.2]">
          {s === 'working' && 'Sending…'}
          {s === 'done' && counter}
          {s === 'failed' && 'Weak connection. We keep trying.'}
          {s === 'offline' && 'The last plan is still visible:'}
          {s === 'ready' && <span className="text-[#6E6D70] font-normal">(the system says nothing yet)</span>}
          {s === 'empty' && <span className="text-[#6E6D70] font-normal">Calm message, not a blank screen</span>}
        </div>
        {s === 'offline' && (
          <div className="flex flex-col gap-2 opacity-70">
            {PLAN.map((p) => <div key={p} className="rounded-lg border border-[#E8E2D9] bg-stone-100 px-3 py-1.5 text-[22px] text-[#525254]">{p}</div>)}
          </div>
        )}
        <div className="flex-1" />
        <div className="text-[22px] text-[#6E6D70]">State: <b className="text-[#222222]">{row.name}</b></div>
      </div>
    </div>
  );
};

export const StatesDemo: React.FC = () => {
  const [i, setI] = useState(0); // 0..5 = state, 6 = all six
  const all = i === 6;
  const cur = ROWS[Math.min(i, 5)];

  const next = () => setI((v) => (v >= 6 ? 6 : v + 1));
  const failure = () => setI((v) => (v === 3 ? 4 : 3));

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{`@keyframes stFade{from{opacity:.2;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <button onClick={next} disabled={all} className={`${PRIMARY} disabled:opacity-40 disabled:hover:bg-[#E5391C]`}>
          <ArrowRight className="w-6 h-6" />Next state
        </button>
        <button onClick={failure} className={SECONDARY}>
          <TriangleAlert className="w-6 h-6 text-red-600" />{i === 3 ? 'Weak Wi-Fi: go offline' : 'Trigger a failure'}
        </button>
        <button onClick={() => setI(6)} className={SECONDARY}><LayoutGrid className="w-6 h-6" />All six</button>
        <div className="flex-1 text-[24px] text-[#525254] text-right pr-2">
          {all ? 'Six states, six rules' : <>State <b className="text-[#222222]">{i + 1} of 6</b>: {cur.name}</>}
        </div>
        <button onClick={() => setI(0)} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      {all ? (
        <div className="flex-1 min-h-0 grid grid-cols-3 grid-rows-2 gap-3">
          {ROWS.map((r, k) => (
            <div key={r.id} className="min-h-0 rounded-2xl border-2 border-[#E8E2D9] bg-white p-3 flex flex-col gap-2" style={{ animation: `stFade 450ms ease ${k * 90}ms both` }}>
              <div className="flex items-center gap-2 text-[26px] font-bold text-[#222222]">
                <span className="rounded-lg bg-[#E5391C] text-white px-2.5 text-[24px]">{k + 1}</span>{r.name}
              </div>
              <Control s={r.id} />
              <div className="text-[24px] text-[#525254] leading-[1.2]">{r.rule}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex gap-4">
          <div className="w-[540px] flex-shrink-0 min-h-0"><Screen key={cur.id} s={cur.id} /></div>
          <div className="flex-1 min-w-0 min-h-0 flex flex-col rounded-2xl border-2 border-[#E8E2D9] bg-white overflow-hidden">
            <div className="h-[46px] flex-shrink-0 grid grid-cols-[130px_1fr_1fr_1fr] gap-3 px-4 items-center bg-[#FAF9F6] border-b border-[#E8E2D9] text-[22px] font-bold text-[#525254]">
              <span>State</span><span>What the user sees</span><span>What the user can do</span><span>What the system says</span>
            </div>
            {ROWS.map((r, k) => {
              const on = r.id === cur.id;
              return (
                <div key={r.id} className={`flex-1 min-h-0 grid grid-cols-[130px_1fr_1fr_1fr] gap-3 px-4 items-center text-[22px] leading-[1.2] border-b last:border-b-0 border-[#E8E2D9] transition-colors duration-500 ${on ? 'bg-red-50 border-l-4 border-l-[#E5391C] text-[#222222]' : k < i ? 'text-[#525254]' : 'text-[#6E6D70]'}`}>
                  <span className={`text-[24px] font-bold ${on ? 'text-[#E5391C]' : ''}`}>{k + 1}. {r.name}</span>
                  <span className={on ? 'font-semibold' : ''}>{r.sees}</span>
                  <span className={on ? 'font-semibold' : ''}>{r.can}</span>
                  <span className={on ? 'font-semibold' : ''}>{r.says}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
