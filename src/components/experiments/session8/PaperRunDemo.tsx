import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, RotateCcw, User, Monitor, ClipboardList, Hand, Wand2, StickyNote, Megaphone } from 'lucide-react';

/*
 * PaperRunDemo (Session 8, slide 14).
 * A paper-prototype session, step by step. Three role chips: USER (Salma), COMPUTER (a team member who swaps the paper cards), OBSERVER
 * (writes where the user hesitates). Four paper cards = the four "Handle a late change" screens. The facilitator reads the task script.
 *   1 facilitator reads the task   2 the user points at "I saw it" on card 2   3 the computer swaps to card 3
 *   4 the observer notes "hesitated 4 s on the banner"   5 the computer shows "4 of 4 seen"   6 illustrative results.
 * "Wizard of Oz" toggle: the computer secretly plays the system, and "4 of 4 seen" is a sticky note written by hand.
 * Source: session8-case.md ("Paper prototyping and Wizard of Oz", "Illustrative results"). The 4 s hesitation and the notes are illustrative.
 * AHA: you can test a flow with paper and a person before anything exists.
 */

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[64px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

const HAND = "'Bradley Hand','Segoe Print','Segoe Script','Comic Sans MS','Chalkboard SE',cursive";
const INK = '#27348B';

type Role = 'user' | 'computer' | 'observer';

const TASK = 'A change just arrived. Find out what it is and tell the board you saw it.';

interface StepInfo { text: string; role: Role | 'facilitator' | null; }
const STEPS: StepInfo[] = [
  { text: 'Think in silence: what do you need to test a flow before anything exists?', role: null },
  { text: `The facilitator reads the task: “${TASK}”`, role: 'facilitator' },
  { text: 'The USER points at “I saw it” on card 2, with a finger. No tapping a real screen.', role: 'user' },
  { text: 'The COMPUTER swaps to card 3: the button now says “Seen 03:41”.', role: 'computer' },
  { text: 'The OBSERVER writes down where Salma hesitated. Notes, not opinions.', role: 'observer' },
  { text: 'The COMPUTER shows what Hassan’s station would say: “4 of 4 seen”.', role: 'computer' },
  { text: 'In our case, 6 testers (illustrative): 6 of 6 complete; 2 confused by the order of the cards. A flow issue found for free, before anything exists.', role: null },
];

const NOTES = ['Hesitated 4 s on the banner', 'Read the amount aloud: “sixty”', 'Asked: “which card comes next?”'];
const NOTE_AT = [4, 5, 6]; // the step at which each note appears

/* ---- paper cards (their own text sizes are the subject) ---- */
const rough = (i: number): React.CSSProperties => ({
  border: `3px solid ${INK}`,
  borderRadius: ['2% 5% 3% 6% / 5% 2% 6% 3%', '5% 2% 6% 3% / 3% 6% 2% 5%', '3% 6% 2% 5% / 6% 3% 5% 2%'][i % 3],
});

const Line: React.FC<{ children: React.ReactNode; i?: number; w?: string; style?: React.CSSProperties }> = ({ children, i = 0, style }) => (
  <div style={{ ...rough(i), padding: '2px 10px', fontSize: 24, lineHeight: '30px', fontWeight: 700, ...style }}>{children}</div>
);

const OVEN_LINES = ['Oven 1 · Baguette 200 · 06 min', 'Oven 2 · Croissant 120 · 14 min', 'Oven 3 · Brioche 90 · 33 min'];

const PaperCard: React.FC<{ n: 1 | 2 | 3 | 4; pointing?: boolean; sticky?: boolean }> = ({ n, pointing, sticky }) => (
  <div className="relative" style={{ width: 640, height: 372, background: '#FFFCF0', color: INK, fontFamily: HAND, ...rough(1), border: `4px solid ${INK}`, padding: 14, display: 'flex', flexDirection: 'column', gap: 8, transform: 'rotate(-0.6deg)', boxShadow: '4px 6px 0 #D9D3C8', boxSizing: 'border-box' }}>
    <div style={{ position: 'absolute', right: 14, top: 6, fontSize: 22, fontWeight: 700, opacity: 0.7 }}>card {n}</div>
    {n === 1 ? (
      <>
        <Line i={0} style={{ fontSize: 30, width: 250, alignSelf: 'flex-start' }}>ORDERS: New change</Line>
        <Line i={1}>shop 14</Line>
        <Line i={2}>Baguette</Line>
        <Line i={0}>amount: [ − ]  60  [ + ]</Line>
        <div style={{ flex: 1 }} />
        <Line i={1} style={{ textAlign: 'center', fontSize: 30, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Send change</Line>
      </>
    ) : (
      <>
        <Line i={1} style={{ fontSize: 30, textAlign: 'center', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 20, background: n === 2 ? '#FFE9A8' : undefined }}>NEW: shop 14, Baguette +60</Line>
        {OVEN_LINES.map((l, i) => <Line key={l} i={i}>{l}</Line>)}
        {n >= 3 && (
          <div style={{ fontSize: 26, fontWeight: 700, textAlign: 'center' }}>{n === 3 ? '3 of 4 stations have seen it' : 'Undo (8 s)'}</div>
        )}
        <div style={{ flex: 1 }} />
        <Line i={2} style={{ textAlign: 'center', fontSize: 30, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', background: n >= 3 ? '#CDEBD7' : undefined }}>
          {n === 2 ? 'I saw it' : '✓ Seen 03:41'}
        </Line>
      </>
    )}
    {pointing && (
      <div className="absolute" style={{ right: 200, bottom: 8 }}>
        <span className="absolute -inset-3 rounded-full border-4 border-[#E5391C] animate-ping" />
        <Hand className="w-14 h-14 text-[#E5391C] relative" style={{ transform: 'rotate(-20deg)' }} strokeWidth={2.5} />
      </div>
    )}
    {sticky && (
      <div className="absolute" style={{ right: -26, top: -18, width: 230, background: '#FFE66B', color: '#222', fontFamily: HAND, fontSize: 30, fontWeight: 700, padding: '10px 14px', transform: 'rotate(4deg)', boxShadow: '3px 4px 0 rgba(0,0,0,0.18)', textAlign: 'center', lineHeight: '34px' }}>
        4 of 4 seen
      </div>
    )}
  </div>
);

const MiniCard: React.FC<{ n: number; name: string; on: boolean; seen: boolean }> = ({ n, name, on, seen }) => (
  <div
    className="rounded-xl border-[3px] flex flex-col items-center justify-center transition-all duration-300"
    style={{
      height: 112,
      background: on ? '#FFFCF0' : '#F4F0E6',
      borderColor: on ? '#E5391C' : '#D9D3C8',
      transform: on ? 'translateY(-8px) rotate(-1deg)' : `rotate(${n % 2 ? 1 : -1}deg)`,
      boxShadow: on ? '0 8px 0 #E5391C33' : undefined,
      opacity: seen || on ? 1 : 0.7,
      fontFamily: HAND,
      color: INK,
    }}
  >
    <div className="text-[30px] leading-[34px] font-bold">{n}</div>
    <div className="text-[22px] leading-[26px] font-bold">{name}</div>
  </div>
);

const RoleChip: React.FC<{ role: Role; active: boolean }> = ({ role, active }) => {
  const meta = {
    user: { label: 'USER', sub: 'Salma', Icon: User, c: '#2563EB' },
    computer: { label: 'COMPUTER', sub: 'swaps the cards', Icon: Monitor, c: '#7C3AED' },
    observer: { label: 'OBSERVER', sub: 'notes hesitations', Icon: ClipboardList, c: '#B26A00' },
  }[role];
  return (
    <div
      className="rounded-xl border-[3px] px-4 flex items-center gap-3 transition-colors duration-300"
      style={{ height: 64, borderColor: meta.c, background: active ? meta.c : '#fff', color: active ? '#fff' : meta.c }}
    >
      <meta.Icon className="w-8 h-8 flex-shrink-0" />
      <span className="text-[28px] leading-[30px] font-bold">{meta.label}</span>
      <span className="text-[24px] leading-[28px] font-medium" style={{ opacity: 0.9 }}>{meta.sub}</span>
    </div>
  );
};

export const PaperRunDemo: React.FC = () => {
  const [step, setStep] = useState(0);
  const [woz, setWoz] = useState(false);
  const info = STEPS[step];

  // which card lies in front of the user
  let table: 1 | 2 | 3 | 4 | null = null;
  if (step >= 1) table = 2;
  if (step >= 3) table = 3;
  if (step >= 5 && !woz) table = 4;
  const sticky = woz && step >= 5;
  const current = table as number | null;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <button onClick={() => setStep((s) => Math.min(6, s + 1))} disabled={step === 6} className={PRIMARY}>
          <ArrowRight className="w-6 h-6" />
          Next step
        </button>
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className={SECONDARY}>
          <ArrowLeft className="w-6 h-6" />
          Back
        </button>
        <button onClick={() => { setStep(0); setWoz(false); }} className={SECONDARY}>
          <RotateCcw className="w-6 h-6" />
          Reset
        </button>
        <button
          onClick={() => setWoz((w) => !w)}
          className={`${BTN} !py-3 border-2 ${woz ? 'bg-[#7C3AED] border-[#7C3AED] text-white' : 'bg-white border-[#7C3AED] text-[#7C3AED] hover:bg-[#F5F0FF]'}`}
        >
          <Wand2 className="w-6 h-6" />
          Wizard of Oz: {woz ? 'on' : 'off'}
        </button>
        <div className="flex-1" />
        <div className="text-[28px] text-[#525254]">{step === 0 ? 'Not started' : <b className="text-[#222222]">Step {step} of 6</b>}</div>
      </div>

      {/* what happens now */}
      <div className="flex-shrink-0 rounded-xl border border-[#E8E2D9] bg-white px-4 flex items-center gap-3" style={{ height: 76 }}>
        {info.role === 'facilitator' && <Megaphone className="w-8 h-8 text-[#222222] flex-shrink-0" />}
        <div className={`leading-[34px] ${step === 0 ? 'text-[30px] text-[#525254] w-full text-center' : step === 6 ? 'text-[26px] leading-[32px] font-bold text-[#222222]' : 'text-[30px] font-bold text-[#222222]'}`}>{info.text}</div>
      </div>

      <div className="flex-1 min-h-0 flex gap-3">
        {/* USER */}
        <div className="flex flex-col gap-2 rounded-2xl border border-[#E8E2D9] bg-[#FAF9F6] p-3 overflow-hidden" style={{ width: 712 }}>
          <div className="flex-shrink-0"><RoleChip role="user" active={info.role === 'user'} /></div>
          <div className="flex-1 min-h-0 flex items-center justify-center" style={{ minHeight: 0 }}>
            {table ? (
              <div style={{ transform: 'scale(0.96)' }}><PaperCard n={table} pointing={step === 2} sticky={sticky} /></div>
            ) : (
              <div className="text-[28px] text-[#6E6D70] text-center px-6">The table is empty.<br />The paper cards are with the COMPUTER.</div>
            )}
          </div>
        </div>

        {/* COMPUTER */}
        <div className="flex flex-col gap-2 rounded-2xl border border-[#E8E2D9] bg-[#FAF9F6] p-3" style={{ width: 530 }}>
          <div className="flex-shrink-0"><RoleChip role="computer" active={info.role === 'computer'} /></div>
          <div className="text-[24px] leading-[28px] text-[#525254] flex-shrink-0">The 4 paper cards, one per screen</div>
          <div className="grid grid-cols-2 gap-3 pt-2 flex-shrink-0">
            <MiniCard n={1} name="ORDERS" on={current === 1} seen={false} />
            <MiniCard n={2} name="NOW" on={current === 2} seen={step >= 2} />
            <MiniCard n={3} name="NOW: Seen" on={current === 3} seen={step >= 3} />
            <MiniCard n={4} name="NOW: 4 of 4" on={current === 4} seen={step >= 5} />
          </div>
          <div className="flex-1 min-h-0 flex items-center">
            {woz ? (
              <div className="w-full rounded-xl border-2 border-dashed border-[#7C3AED] bg-[#F5F0FF] px-3 py-2 flex items-center gap-3">
                <StickyNote className="w-9 h-9 text-[#7C3AED] flex-shrink-0" />
                <div className="text-[24px] leading-[28px] text-[#222222]">
                  <b>Wizard of Oz:</b> the computer plays the system in secret.{' '}
                  {step >= 5 ? '“4 of 4 seen” is a sticky note, written by hand.' : 'Salma thinks the system answers.'}
                </div>
              </div>
            ) : (
              <div className="text-[24px] leading-[28px] text-[#525254]">The computer only swaps cards. It says nothing that helps.</div>
            )}
          </div>
        </div>

        {/* OBSERVER */}
        <div className="flex-1 min-w-0 flex flex-col gap-2 rounded-2xl border border-[#E8E2D9] bg-[#FAF9F6] p-3">
          <div className="flex-shrink-0"><RoleChip role="observer" active={info.role === 'observer'} /></div>
          <div className="text-[24px] leading-[28px] text-[#525254] flex-shrink-0">Notes of hesitations (not opinions)</div>
          <div className="flex-1 min-h-0 rounded-xl bg-white border border-[#E8E2D9] p-3 flex flex-col gap-2 overflow-hidden">
            {NOTES.map((n, i) =>
              step >= NOTE_AT[i] ? (
                <div key={n} className="rounded-lg border-2 px-3 py-1.5 text-[26px] leading-[30px] font-bold" style={{ borderColor: '#B26A00', background: '#FFF6E5', color: INK, fontFamily: HAND }}>
                  {i + 1}. {n}
                </div>
              ) : (
                <div key={n} className="h-[44px] border-b-2 border-dashed border-[#E8E2D9]" />
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
