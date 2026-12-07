import React, { useState } from 'react';
import { Table2, EyeOff, RotateCcw, Sparkles, Check, Loader2, WifiOff, Inbox, RefreshCw, Eye, HelpCircle } from 'lucide-react';

// AHA: MID fidelity is where the Interaction Pack's six states become VISIBLE (real words, sizes, hierarchy);
// in LOW they are just a rectangle with a state name. And a state nobody designed (offline) shows up as a blank screen.
// Texts come from session6-case.md (state table of "I saw it"). The framed station screen is the subject (own sizes).

type StateKey = 'ready' | 'working' | 'done' | 'failed' | 'offline' | 'empty';
const STATES: { key: StateKey; label: string; sees: string; does: string; says: string }[] = [
  { key: 'ready', label: 'Ready', sees: 'big button "I saw it"', does: 'press it', says: '(nothing)' },
  { key: 'working', label: 'Working', sees: 'button greyed, spinner, "Sending…"', does: 'wait (pressing again does nothing)', says: '"Sending…"' },
  { key: 'done', label: 'Done', sees: 'green "Seen 03:41" (grey here)', does: 'nothing (it is done)', says: '"Seen 03:41" and "3 of 4 stations"' },
  { key: 'failed', label: 'Failed', sees: '"Not sent. Will try again" with a retry button', does: 'retry', says: '"Weak connection. We keep trying."' },
  { key: 'offline', label: 'Offline', sees: '"Offline: showing the plan from 03:12"', does: 'read the plan', says: 'the last plan is still visible (R7)' },
  { key: 'empty', label: 'Empty', sees: '"No changes right now"', does: 'nothing', says: 'calm message (not a blank screen)' },
];
const MISSING: StateKey = 'offline';

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;

const G = { d: '#4A4A4A', m: '#8C8C8C', l: '#D6D6D6', xl: '#EDEDED' };

const css = `
@keyframes spPop { 0% { opacity: 0; transform: translateY(8px); } 100% { opacity: 1; transform: none; } }
.sp-pop { animation: spPop 350ms ease-out both; }
@keyframes spSpin { to { transform: rotate(360deg); } }
.sp-spin { animation: spSpin 1s linear infinite; }
`;

const Rect: React.FC<{ h: number; label: string; dark?: boolean; dashed?: boolean }> = ({ h, label, dark, dashed }) => (
  <div
    className="rounded-lg flex items-center justify-center text-[24px] text-[#4A4A4A]"
    style={{ height: h, background: dark ? '#BDBDBD' : '#E4E4E4', border: `2px ${dashed ? 'dashed' : 'solid'} #9A968F` }}
  >
    {label}
  </div>
);

const LowFrame: React.FC<{ s: StateKey }> = ({ s }) => (
  <div className="flex flex-col gap-3 h-full">
    {s === 'offline' && <Rect h={52} label="strip" />}
    {s !== 'empty' && s !== 'offline' && <Rect h={70} label="banner" />}
    <Rect h={s === 'empty' ? 110 : 96} label="oven card" />
    <div className="flex-1" />
    <Rect h={110} label={s} dark />
  </div>
);

const MidFrame: React.FC<{ s: StateKey }> = ({ s }) => (
  <div className="flex flex-col gap-3 h-full" style={{ fontFamily: 'system-ui, sans-serif', color: '#2B2B2B' }}>
    {s === 'offline' && (
      <div className="rounded-lg px-4 flex items-center gap-3 text-[26px] font-bold" style={{ background: G.l, border: `2px solid ${G.m}`, height: 58 }}>
        <WifiOff className="w-7 h-7" />Offline: showing the plan from 03:12
      </div>
    )}
    {s !== 'empty' && s !== 'offline' && (
      <div className="rounded-lg px-4 flex items-center text-[30px] font-bold" style={{ background: G.d, color: '#fff', height: 66 }}>
        NEW: shop 14, Baguette +60
      </div>
    )}
    <div className="rounded-lg px-4 flex items-center justify-between" style={{ background: G.xl, border: `2px solid ${G.l}`, height: 100 }}>
      <div>
        <div className="text-[22px]" style={{ color: '#5A5A5A' }}>Oven 2</div>
        <div className="text-[34px] font-bold leading-[1.1]">Croissant</div>
      </div>
      <div className="text-[58px] font-bold leading-none">120</div>
      <div className="text-[34px] font-bold">14 min</div>
    </div>
    <div className="flex-1 flex flex-col items-center justify-end gap-2">
      {s === 'empty' && (
        <div className="flex-1 w-full flex flex-col items-center justify-center gap-2 text-[34px] font-bold" style={{ color: '#5A5A5A' }}>
          <Inbox className="w-12 h-12" />No changes right now
        </div>
      )}
      {s === 'done' && <div className="text-[28px] font-bold" style={{ color: '#4A4A4A' }}>3 of 4 stations have seen it</div>}
      {s === 'failed' && <div className="text-[28px] font-bold" style={{ color: '#2B2B2B' }}>Not sent. Will try again</div>}
      {s !== 'empty' && (
        <div
          className="w-full rounded-xl flex items-center justify-center gap-3 font-bold"
          style={{
            height: 84,
            fontSize: 42,
            background: s === 'ready' ? G.d : s === 'done' ? G.m : s === 'failed' ? '#fff' : G.l,
            color: s === 'ready' || s === 'done' ? '#fff' : s === 'failed' ? G.d : '#7A7A7A',
            border: s === 'failed' ? `4px solid ${G.d}` : `2px solid ${s === 'ready' ? G.d : G.m}`,
          }}
        >
          {s === 'working' && <><Loader2 className="w-10 h-10 sp-spin" />Sending…</>}
          {s === 'done' && <><Check className="w-11 h-11" strokeWidth={3.5} />Seen 03:41</>}
          {s === 'failed' && <><RefreshCw className="w-9 h-9" strokeWidth={3} />Retry</>}
          {(s === 'ready' || s === 'offline') && 'I saw it'}
        </div>
      )}
    </div>
  </div>
);

export const StatesProtoDemo: React.FC = () => {
  const [state, setState] = useState<StateKey>('ready');
  const [fid, setFid] = useState<'low' | 'mid'>('low');
  const [table, setTable] = useState(false);
  const [missing, setMissing] = useState(false);

  const reset = () => { setState('ready'); setFid('low'); setTable(false); setMissing(false); };
  const toggleMissing = () => {
    if (!missing) { setMissing(true); setState(MISSING); setTable(false); } else setMissing(false);
  };
  const isGap = missing && state === MISSING;
  const cur = STATES.find((x) => x.key === state)!;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>

      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <div className="flex rounded-xl border-2 border-[#E8E2D9] overflow-hidden bg-white">
          {(['low', 'mid'] as const).map((f) => (
            <button key={f} onClick={() => setFid(f)} className={`min-h-[56px] px-6 text-[24px] font-bold ${fid === f ? 'bg-[#222222] text-white' : 'text-[#525254] hover:bg-stone-100'}`}>
              {f === 'low' ? 'Low fidelity' : 'Mid fidelity'}
            </button>
          ))}
        </div>
        <button onClick={() => setTable((t) => !t)} className={`${BTN} border ${table ? 'bg-[#222222] text-white border-[#222222]' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}>
          <Table2 className="w-6 h-6" />{table ? 'Back to the screen' : 'States table'}
        </button>
        <button onClick={toggleMissing} className={`${BTN} border ${missing ? 'bg-[#C0261B] text-white border-[#C0261B]' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}>
          {missing ? <Eye className="w-6 h-6" /> : <EyeOff className="w-6 h-6" />}{missing ? 'Put the state back' : 'Missing state'}
        </button>
        <div className="flex-1" />
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 flex gap-4">
        {/* state selector */}
        <div className="w-[300px] flex-shrink-0 rounded-2xl border-2 border-[#E8E2D9] bg-white p-3 flex flex-col gap-2 justify-center">
          <div className="text-[22px] font-bold text-[#525254] px-1">State of "I saw it"</div>
          {STATES.map((s) => {
            const gone = missing && s.key === MISSING;
            const on = state === s.key && !table;
            return (
              <button
                key={s.key}
                onClick={() => { setState(s.key); setTable(false); }}
                className={`min-h-[56px] rounded-xl px-4 text-[26px] font-bold text-left flex items-center justify-between ${gone ? 'border-2 border-dashed border-[#C0261B] text-[#C0261B] bg-[#FDF5F3]' : on ? 'bg-[#E5391C] text-white' : 'bg-[#F5F2ED] text-[#222222] hover:bg-stone-200'}`}
              >
                <span>{s.label}</span>
                {gone && <span className="text-[22px]">not designed</span>}
              </button>
            );
          })}
        </div>

        {table ? (
          <div className="flex-1 min-w-0 rounded-2xl border-2 border-[#E8E2D9] bg-white overflow-hidden flex flex-col sp-pop">
            <div className="h-[44px] flex-shrink-0 flex items-center gap-3 px-4 bg-[#F5F2ED] border-b border-[#E8E2D9] text-[22px] font-bold text-[#525254]">
              <div className="w-[130px]">State</div><div className="flex-1">What the user sees</div><div className="w-[300px]">What the user can do</div><div className="w-[320px]">What the system says</div>
            </div>
            <div className="flex-1 min-h-0 grid grid-rows-6">
              {STATES.map((s) => {
                const gone = missing && s.key === MISSING;
                return (
                  <div key={s.key} className={`flex items-center gap-3 px-4 border-b border-[#F0EBE3] last:border-b-0 text-[22px] leading-[1.15] min-h-0 ${gone ? 'bg-[#FDF5F3]' : ''}`}>
                    <div className="w-[130px] font-bold text-[24px] text-[#222222]">{s.label}</div>
                    {gone ? (
                      <div className="flex-1 font-bold text-[#C0261B]">Nobody wrote this row: the screen stays blank.</div>
                    ) : (
                      <>
                        <div className="flex-1 text-[#222222]">{s.sees}</div>
                        <div className="w-[300px] text-[#525254]">{s.does}</div>
                        <div className="w-[320px] text-[#525254]">{s.says}</div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            <div className="flex-shrink-0 flex flex-col items-center justify-center gap-1">
              <div className="text-[22px] font-bold text-[#525254]">Station screen, {fid === 'low' ? 'low fidelity' : 'mid fidelity'}: state "{cur.key}"</div>
              <div className="rounded-2xl p-4 bg-white" style={{ width: 640, height: 430, border: isGap ? '4px dashed #C0261B' : '4px solid #222222' }}>
                {isGap ? (
                  <div className="h-full flex flex-col items-center justify-center gap-3 sp-pop">
                    <HelpCircle className="w-16 h-16 text-[#C0261B]" />
                    <div className="text-[34px] font-bold text-[#C0261B]">Blank</div>
                  </div>
                ) : fid === 'low' ? <LowFrame s={state} /> : <MidFrame s={state} />}
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col gap-3 justify-center">
              {isGap ? (
                <div className="rounded-2xl border-2 border-[#C0261B] bg-[#FDF5F3] px-6 py-5 text-[30px] leading-[1.25] text-[#222222] sp-pop">
                  <b className="text-[#C0261B]">What does the user see when it is offline?</b>
                  <div className="mt-2">Nothing. This state was never designed, so the baker faces a blank screen next to the ovens.</div>
                </div>
              ) : fid === 'low' ? (
                <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white px-6 py-5 text-[30px] leading-[1.25] text-[#222222]">
                  <b>Low fidelity</b> gives only rectangles and the name of the state: "{cur.key}".
                  <div className="mt-2 text-[26px] text-[#525254]">What does the user actually read? Switch to Mid to see the words.</div>
                </div>
              ) : (
                <>
                  <div className="text-[24px] font-bold text-[#525254]">In the table: "{cur.label}"</div>
                  {[['The user sees', cur.sees], ['The user can', cur.does], ['The system says', cur.says]].map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-white border-2 border-[#E8E2D9] px-5 py-3">
                      <div className="text-[22px] font-bold text-[#525254]">{k}</div>
                      <div className="text-[28px] leading-[1.2] text-[#222222]">{v}</div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </>
        )}
      </div>

      <div className="h-[72px] flex-shrink-0 rounded-2xl border border-[#FAD6CF] bg-[#FDF5F3] px-6 flex items-center gap-4 text-[28px] leading-[1.2] text-[#222222]">
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        {isGap ? (
          <span>The states you forgot show up at <b>mid fidelity</b>: list them all, then draw each one.</span>
        ) : fid === 'low' ? (
          <span><b className="text-[#E5391C]">Think in silence:</b> what does the user see when it fails? <span className="text-[24px] text-[#525254]">Low only gives a name. Switch to Mid.</span></span>
        ) : (
          <span><b>Mid fidelity</b> makes each state visible: real words, sizes, a clear first thing to read.</span>
        )}
      </div>
    </div>
  );
};
