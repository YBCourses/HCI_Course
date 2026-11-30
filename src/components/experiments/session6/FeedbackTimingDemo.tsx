import React, { useEffect, useRef, useState } from 'react';
import { Check, Clock, Eye, Hand, Loader2, RotateCcw, User } from 'lucide-react';

/*
 * FeedbackTimingDemo (Session 6, slide 30).
 * The same tap on "I saw it", answered four different ways, side by side on ONE shared real-time clock (0 to 10 s):
 *   A answer after 0.1 s · B "Sending..." then answer after 1 s · C nothing for 10 s · D 10 s but with a progress bar.
 * The baker's behaviour follows from what the screen shows: calm, or tapping again (four duplicate marks).
 * AHA: feedback speed AND presence decide whether people trust, wait or repeat. Silence is read as "it did not work".
 * Numbers are illustrative ("in our case"). Nothing plays before the lecturer clicks Tap.
 */

type Kind = 'A' | 'B' | 'C' | 'D';

const END = 11; // seconds simulated (real time)
const C_TAPS = [0, 2.5, 5, 7.5];

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40 disabled:hover:bg-white`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

interface Variant {
  kind: Kind;
  head: string;
  sub: string;
}

const VARIANTS: Variant[] = [
  { kind: 'A', head: 'Answer in 0.1 s', sub: 'Feels instant' },
  { kind: 'B', head: 'Answer in 1 s', sub: 'Says “Sending…” meanwhile' },
  { kind: 'C', head: 'Answer in 10 s', sub: 'Nothing on screen meanwhile' },
  { kind: 'D', head: 'Answer in 10 s', sub: 'With a progress bar meanwhile' },
];

const tapsOf = (k: Kind, t: number, started: boolean): number[] => {
  if (!started) return [];
  const all = k === 'C' ? C_TAPS : [0];
  return all.filter((x) => t >= x);
};

type Status = 'ready' | 'sending' | 'progress' | 'done';

const statusOf = (k: Kind, t: number, started: boolean): Status => {
  if (!started) return 'ready';
  if (k === 'A') return t >= 0.1 ? 'done' : 'ready';
  if (k === 'B') return t >= 1 ? 'done' : t >= 0.1 ? 'sending' : 'ready';
  if (k === 'C') return t >= 10 ? 'done' : 'ready';
  return t >= 10 ? 'done' : t >= 0.1 ? 'progress' : 'ready';
};

const patienceOf = (k: Kind, t: number, started: boolean): number => {
  if (!started) return 100;
  if (k === 'A') return 100;
  if (k === 'B') return t >= 1 ? 100 : 94;
  if (k === 'C') return t >= 10 ? 8 : Math.max(8, 100 - t * 10);
  return t >= 10 ? 100 : 100 - t * 1.5;
};

const behaviourOf = (k: Kind, t: number, started: boolean): { text: string; tone: 'n' | 'g' | 'a' | 'r' } => {
  if (!started) return { text: 'About to tap', tone: 'n' };
  if (k === 'A') return t >= 0.1 ? { text: 'Calm: it worked at once', tone: 'g' } : { text: 'Taps', tone: 'n' };
  if (k === 'B') {
    if (t < 0.1) return { text: 'Taps', tone: 'n' };
    return t < 1 ? { text: 'Calm: “Sending…”', tone: 'g' } : { text: 'Calm: it worked', tone: 'g' };
  }
  if (k === 'C') {
    if (t < 1) return { text: 'Taps', tone: 'n' };
    if (t < 2.5) return { text: 'Waits. Did it work?', tone: 'a' };
    if (t < 5) return { text: 'Taps again', tone: 'a' };
    if (t < 7.5) return { text: 'Taps again, harder', tone: 'r' };
    if (t < 10) return { text: 'Taps again!', tone: 'r' };
    return { text: 'Four taps, four marks', tone: 'r' };
  }
  if (t < 0.1) return { text: 'Taps', tone: 'n' };
  return t < 10 ? { text: 'Calm: “Still sending”', tone: 'g' } : { text: 'Calm: it worked', tone: 'g' };
};

const CHIP: Record<'n' | 'g' | 'a' | 'r', string> = {
  n: 'bg-stone-100 text-[#525254]',
  g: 'bg-emerald-100 text-emerald-800',
  a: 'bg-amber-100 text-amber-800',
  r: 'bg-red-100 text-[#C92B10]',
};

export const FeedbackTimingDemo: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [t, setT] = useState(0);
  const startRef = useRef(0);

  const finished = started && t >= END;

  useEffect(() => {
    if (!started || finished) return;
    const id = window.setInterval(() => {
      setT(Math.min(END, (Date.now() - startRef.current) / 1000));
    }, 50);
    return () => window.clearInterval(id);
  }, [started, finished]);

  const tap = () => {
    startRef.current = Date.now();
    setT(0);
    setStarted(true);
  };
  const reset = () => {
    setStarted(false);
    setT(0);
  };

  const cursor = Math.min(10, t) / 10;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      {/* Clock + axis + controls */}
      <div className="flex-shrink-0 h-[84px] flex items-center gap-5 bg-white border border-[#E8E2D9] rounded-2xl px-5">
        <div className="flex items-center gap-2 text-[#E5391C] flex-shrink-0 w-[340px] whitespace-nowrap">
          <Clock className="w-8 h-8" />
          <span className="text-[34px] font-bold font-mono">{t.toFixed(1)} s</span>
          <span className="text-[22px] text-[#6E6D70] font-semibold">since the tap</span>
        </div>
        <div className="flex-1 min-w-0 relative h-[60px]">
          <div className="absolute left-0 right-0 top-[10px] h-3 rounded-full bg-stone-200" />
          <div className="absolute left-0 top-[10px] h-3 rounded-full bg-[#E5391C]" style={{ width: `${cursor * 100}%` }} />
          {[
            { v: 0.1, l: '0.1 s' },
            { v: 1, l: '1 s' },
            { v: 10, l: '10 s' },
          ].map((m) => (
            <div key={m.l} className="absolute top-0 flex flex-col" style={{ left: `${(m.v / 10) * 100}%`, transform: m.v === 10 ? 'translateX(-100%)' : 'translateX(-50%)', alignItems: m.v === 10 ? 'flex-end' : 'center' }}>
              <div className="w-[3px] h-[32px] bg-[#222222]/60" />
              <div className="text-[22px] font-bold text-[#222222] leading-[26px] whitespace-nowrap">{m.l}</div>
            </div>
          ))}
        </div>
        <button onClick={tap} disabled={started} className={`${PRIMARY} w-[260px] flex-shrink-0`}>
          <Hand className="w-6 h-6" />
          Tap “I saw it”
        </button>
        <button onClick={reset} className={`${SECONDARY} flex-shrink-0`}>
          <RotateCcw className="w-6 h-6" />
          Reset
        </button>
      </div>

      {/* Four stations */}
      <div className="flex-1 min-h-0 flex gap-3">
        {VARIANTS.map((v) => (
          <Station key={v.kind} v={v} t={t} started={started} />
        ))}
      </div>

      {/* Hint / lesson */}
      <div
        className={`flex-shrink-0 h-[64px] rounded-2xl border-2 px-5 flex items-center gap-3 text-[28px] font-bold leading-[1.1] ${
          finished ? 'border-[#E5391C] bg-red-50 text-[#222222]' : 'border-[#E8E2D9] bg-white text-[#222222]'
        }`}
      >
        {finished ? (
          <span>Fast answer or visible progress: people wait. Silence: people tap again and break the data.</span>
        ) : (
          <>
            <Eye className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
            <span>Think in silence: what does a baker do if nothing happens for 10 seconds?</span>
          </>
        )}
      </div>
    </div>
  );
};

const Station: React.FC<{ v: Variant; t: number; started: boolean }> = ({ v, t, started }) => {
  const k = v.kind;
  const status = statusOf(k, t, started);
  const taps = tapsOf(k, t, started);
  const lastTap = taps.length ? taps[taps.length - 1] : -1;
  const pressed = started && lastTap >= 0 && t - lastTap < 0.3;
  const patience = patienceOf(k, t, started);
  const beh = behaviourOf(k, t, started);
  const marks = status === 'done' ? (k === 'C' ? 4 : 1) : 0;
  const bad = k === 'C' && marks === 4;
  const pColor = patience > 60 ? '#059669' : patience > 30 ? '#d97706' : '#E5391C';
  const pLabel = patience > 60 ? 'Calm' : patience > 30 ? 'Losing patience' : 'Patience gone';
  const progress = k === 'D' && status === 'progress' ? Math.min(0.75, (t / 10) * 0.75) : 0;

  return (
    <div className={`flex-1 min-w-0 min-h-0 bg-white border-2 rounded-2xl p-3 flex flex-col gap-2 overflow-hidden transition-colors ${bad ? 'border-[#E5391C]' : 'border-[#E8E2D9]'}`}>
      <div>
        <div className="text-[30px] font-bold text-[#222222] leading-[1.1]">{v.head}</div>
        <div className="text-[22px] text-[#525254] leading-[1.2]">{v.sub}</div>
      </div>

      {/* Station screen */}
      <div className="rounded-xl border-[3px] border-[#222222] bg-[#FAF9F6] p-3 flex flex-col gap-2 h-[230px] flex-shrink-0">
        <div className="flex items-center justify-between text-[22px] text-[#525254] font-semibold">
          <span>Oven 2 station</span>
          <span className="bg-emerald-600 text-white rounded px-2 font-bold">NEW</span>
        </div>
        <div className="text-[24px] font-bold text-[#222222] leading-[1.1]">Shop 14: +60 baguettes</div>

        {status === 'done' ? (
          <div className="h-[64px] rounded-xl bg-emerald-600 text-white text-[28px] font-bold flex items-center justify-center gap-2">
            <Check className="w-8 h-8" />
            Seen 03:41
          </div>
        ) : status === 'sending' ? (
          <div className="h-[64px] rounded-xl bg-stone-300 text-[#525254] text-[28px] font-bold flex items-center justify-center gap-2">
            <Loader2 className="w-7 h-7 animate-spin" />
            Sending…
          </div>
        ) : status === 'progress' ? (
          <div className="h-[64px] rounded-xl bg-stone-300 text-[#525254] relative overflow-hidden flex items-center justify-center gap-2">
            <div className="absolute left-0 top-0 bottom-0 bg-blue-300 transition-all duration-100" style={{ width: `${progress * 100}%` }} />
            <span className="relative text-[24px] font-bold flex items-center gap-2">
              <Loader2 className="w-6 h-6 animate-spin" />
              Still sending
            </span>
          </div>
        ) : (
          <div
            className={`h-[64px] rounded-xl bg-blue-600 text-white text-[28px] font-bold flex items-center justify-center gap-2 transition-transform duration-100 ${pressed ? 'scale-95 bg-blue-800' : ''}`}
          >
            <Check className="w-8 h-8" />I saw it
          </div>
        )}

        <div className="text-[22px] leading-[1.2] font-semibold min-h-[54px]">
          {status === 'progress' && <span className="text-blue-700">Still sending, 3 of 4 reached</span>}
          {status === 'sending' && <span className="text-[#525254]">Telling the other stations…</span>}
          {status === 'done' && k !== 'C' && <span className="text-emerald-700">3 of 4 stations have seen it</span>}
          {status === 'done' && k === 'C' && <span className="text-[#C92B10]">Four “seen” marks arrived at once</span>}
          {status === 'ready' && started && k === 'C' && <span className="text-[#6E6D70]">(the screen looks the same)</span>}
          {status === 'ready' && !started && <span className="text-[#6E6D70]">Waiting for a tap</span>}
        </div>
      </div>

      {/* Baker */}
      <div className="flex items-center gap-3">
        <div className="relative w-[60px] h-[60px] rounded-full border-[3px] border-[#E8E2D9] bg-white text-[#525254] flex items-center justify-center flex-shrink-0">
          <User className="w-8 h-8" />
          {pressed && <span className="absolute -right-2 -top-3 w-9 h-9 rounded-full bg-[#E5391C] text-white flex items-center justify-center"><Hand className="w-5 h-5" /></span>}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[22px] text-[#6E6D70] font-semibold leading-[1.1]">Baker · taps: {taps.length}</div>
          <div className={`inline-block rounded-full px-3 text-[22px] font-bold leading-[1.4] ${CHIP[beh.tone]}`}>{beh.text}</div>
        </div>
      </div>

      {/* Meters */}
      <div className="mt-auto flex flex-col gap-1">
        <div className="flex items-center justify-between text-[22px] font-semibold leading-[1.1]">
          <span className="text-[#525254]">Patience</span>
          <span style={{ color: pColor }} className="font-bold">{pLabel}</span>
        </div>
        <div className="h-4 rounded-full bg-stone-100 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-100" style={{ width: `${patience}%`, background: pColor }} />
        </div>
        <div className={`text-[24px] font-bold leading-[1.1] ${bad ? 'text-[#C92B10]' : 'text-[#222222]'}`}>
          Marks recorded: {marks}
          {bad && <span className="text-[22px]"> (should be 1)</span>}
        </div>
      </div>
    </div>
  );
};
