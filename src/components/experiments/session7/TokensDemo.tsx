import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

/*
 * TokensDemo (Session 7, slide 44).
 * Left: the named design choices (tokens) of the Fresh Batch Board. Right: three small screens (NOW, ORDERS, PACKING) that use them.
 * Three buttons change ONE token each (color-late amber -> orange, size-body 40 -> 48, space-between 24 -> 32).
 * View "Tokens": every place that uses the token follows (one edit). View "Typed everywhere": the value was copied by hand into
 * every place; only some places are edited, the others keep the old value and are outlined in red (2 forgotten per token).
 * Each token is used in 9 places (3 per screen), counted from the mock-up itself. Numbers are illustrative, in our case.
 * AHA: name each design choice once, use it everywhere; consistency comes from reuse.
 * The mock-ups are drawn at half size (body 40 -> 20 px on the mock-up); they are the subject, not the demo's own UI.
 */

type Tok = 'late' | 'body' | 'gap';
type View = 'tokens' | 'typed';
type Status = 'plain' | 'ok' | 'forgot';

const OLD = { late: '#F59E0B', body: 20, gap: 12 };
const NEW = { late: '#EA580C', body: 24, gap: 16 };
// places are numbered 0-2 NOW, 3-5 ORDERS, 6-8 PACKING; in the typed view these two per token are forgotten
const FORGOT: Record<Tok, number[]> = { late: [4, 8], body: [2, 7], gap: [3, 8] };
const PLACES = 9;

const CHANGES: { tok: Tok; label: string }[] = [
  { tok: 'late', label: 'color-late: amber → orange' },
  { tok: 'body', label: 'size-body 40 → 48' },
  { tok: 'gap', label: 'space-between 24 → 32' },
];

const BTN = 'rounded-xl px-4 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[64px] border-2';
const SEL = `${BTN} bg-[#222222] border-[#222222] text-white`;
const OFF = `${BTN} bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;

export const TokensDemo: React.FC = () => {
  const [view, setView] = useState<View>('tokens');
  const [ap, setAp] = useState<Record<Tok, boolean>>({ late: false, body: false, gap: false });

  const reset = () => {
    setView('tokens');
    setAp({ late: false, body: false, gap: false });
  };

  const status = (tok: Tok, idx: number): Status => {
    if (!ap[tok]) return 'plain';
    return view === 'tokens' || !FORGOT[tok].includes(idx) ? 'ok' : 'forgot';
  };
  const ring = (s: Status) => (s === 'ok' ? '0 0 0 3px #16A34A' : s === 'forgot' ? '0 0 0 3px #DC2626' : 'none');
  const late = (i: number) => (status('late', i) === 'ok' ? NEW.late : OLD.late);
  const body = (i: number) => (status('body', i) === 'ok' ? NEW.body : OLD.body);
  const gapPx = (i: number) => (status('gap', i) === 'ok' ? NEW.gap : OLD.gap);

  // counting straight from the places
  const active = (Object.keys(ap) as Tok[]).filter((t) => ap[t]);
  let changed = 0;
  let forgotten = 0;
  active.forEach((t) => {
    for (let i = 0; i < PLACES; i++) (status(t, i) === 'ok' ? changed++ : forgotten++);
  });
  const total = active.length * PLACES;

  // small building blocks
  const Gap: React.FC<{ i: number }> = ({ i }) => {
    const s = status('gap', i);
    return (
      <div
        className="shrink-0 rounded-sm transition-all duration-500"
        style={{ height: gapPx(i), background: s === 'ok' ? 'rgba(22,163,74,0.35)' : s === 'forgot' ? 'rgba(220,38,38,0.35)' : 'transparent' }}
      />
    );
  };
  const Txt: React.FC<{ i: number; bold?: boolean; children: React.ReactNode }> = ({ i, bold, children }) => (
    <span className={`rounded-md px-1 transition-all duration-500 ${bold ? 'font-bold' : ''}`} style={{ fontSize: body(i), boxShadow: ring(status('body', i)) }}>
      {children}
    </span>
  );
  const Chip: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => (
    <span className="rounded-full px-3 py-0.5 text-[16px] font-bold text-[#222222] transition-all duration-500" style={{ background: late(i), boxShadow: ring(status('late', i)) }}>
      {children}
    </span>
  );
  const Frame: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="flex flex-col min-w-0 flex-1 min-h-0">
      <div className="text-[24px] font-bold text-[#525254] h-[34px]">{title}</div>
      <div className="flex-1 min-h-0 rounded-xl border-[3px] border-[#222222] bg-white flex flex-col overflow-hidden" style={{ padding: 14 }}>{children}</div>
    </div>
  );
  const Head: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="font-bold text-[26px] h-[30px] leading-[30px] shrink-0">{children}</div>
  );

  const card = (n: number, i: number, product: string, timer: string, isLate: boolean) => {
    const sLate = status('late', 0);
    return (
      <div
        className="shrink-0 rounded-xl flex items-center justify-between transition-all duration-500"
        style={{ height: 58, padding: '0 10px', border: `3px solid ${isLate ? late(0) : '#222222'}`, boxShadow: isLate ? ring(sLate) : 'none' }}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[16px] text-[#6E6D70] font-bold leading-none">
            Oven {n}
            {isLate && <Chip i={1}>LATE</Chip>}
          </div>
          <div className="mt-0.5 whitespace-nowrap"><Txt i={i}>{product}</Txt></div>
        </div>
        <span
          className="text-[24px] font-bold rounded-md px-1 transition-all duration-500"
          style={{ color: '#222222', background: isLate ? late(2) : 'transparent', boxShadow: isLate ? ring(status('late', 2)) : 'none' }}
        >
          {timer}
        </span>
      </div>
    );
  };

  const order = (i: number, text: string, isLate: boolean) => {
    const base = 3 + i; // body place index
    return (
      <div
        className="shrink-0 rounded-xl flex items-center gap-2 transition-all duration-500 overflow-hidden"
        style={{ height: 56, border: `3px solid ${isLate ? late(5) : '#222222'}`, boxShadow: isLate ? ring(status('late', 5)) : 'none' }}
      >
        <div className="self-stretch transition-all duration-500" style={{ width: 12, background: isLate ? late(3) : '#E8E2D9', boxShadow: isLate ? ring(status('late', 3)) : 'none' }} />
        <div className="flex-1 min-w-0 whitespace-nowrap"><Txt i={base}>{text}</Txt></div>
        {isLate && <span className="pr-2"><Chip i={4}>LATE</Chip></span>}
      </div>
    );
  };

  const crate = (n: number, i: number, text: string, isLate: boolean) => (
    <div
      className="shrink-0 rounded-xl flex items-center gap-2 transition-all duration-500"
      style={{ height: 56, padding: '0 8px', border: `3px solid ${isLate ? late(8) : '#222222'}`, boxShadow: isLate ? ring(status('late', 8)) : 'none' }}
    >
      <span
        className="rounded-full flex items-center justify-center text-[22px] font-bold shrink-0 transition-all duration-500"
        style={{ width: 34, height: 34, background: isLate ? late(6) : '#222222', color: isLate ? '#222222' : '#FFFFFF', boxShadow: isLate ? ring(status('late', 6)) : 'none' }}
      >
        {n}
      </span>
      <div className="flex-1 min-w-0 whitespace-nowrap"><Txt i={i}>{text}</Txt></div>
      {isLate && <Chip i={7}>LATE</Chip>}
    </div>
  );

  // the token list
  const tokenRows: { name: string; swatch?: string; glyph?: string; value: string; live?: Tok }[] = [
    { name: 'color-text', swatch: '#222222', value: '#222222' },
    { name: 'color-background', swatch: '#FFFFFF', value: '#FFFFFF' },
    { name: 'color-main', swatch: '#E5391C', value: '#E5391C' },
    { name: 'color-ready', swatch: '#16A34A', value: '#16A34A' },
    { name: 'color-late', swatch: ap.late ? NEW.late : OLD.late, value: ap.late ? 'orange (was amber)' : 'amber', live: 'late' },
    { name: 'color-change', swatch: '#DC2626', value: '#DC2626' },
    { name: 'size-label', glyph: 'Aa', value: '32 px' },
    { name: 'size-body', glyph: 'Aa', value: ap.body ? '48 px (was 40)' : '40 px', live: 'body' },
    { name: 'size-title', glyph: 'Aa', value: '50 px' },
    { name: 'space-inside', glyph: '▭', value: '8 px' },
    { name: 'space-between', glyph: '↔', value: ap.gap ? '32 px (was 24)' : '24 px', live: 'gap' },
    { name: 'radius', glyph: '◜', value: '16 px' },
  ];
  const typed = view === 'typed';

  const anyActive = active.length > 0;
  const msg = !anyActive
    ? 'Think in silence: if we change ONE design choice, in how many places must we edit it?'
    : typed
      ? 'Values copied by hand: the red places were forgotten and keep the old value.'
      : 'One name, one value: change it once and all three screens follow.';

  return (
    <div className="flex-1 min-h-0 flex gap-5 p-4 text-[#222222]">
      {/* LEFT: the tokens */}
      <div className="shrink-0 flex flex-col rounded-xl border border-[#E8E2D9] bg-white px-4 py-2" style={{ width: 600 }}>
        <div className="flex items-baseline justify-between h-[40px]">
          <span className="text-[26px] font-bold">Design tokens (named choices)</span>
          <span className="text-[22px] text-[#525254]">{typed ? 'not used here' : 'defined once'}</span>
        </div>
        <div className="flex-1 min-h-0 flex flex-col justify-between">
          {tokenRows.map((r) => {
            const hot = !!r.live && ap[r.live];
            return (
              <div
                key={r.name}
                className={`flex items-center gap-3 rounded-lg px-2 transition-colors duration-500 ${hot ? (typed ? 'bg-stone-100' : 'bg-emerald-50 border-2 border-emerald-600') : 'border-2 border-transparent'}`}
                style={{ height: 46, opacity: typed && !hot ? 0.55 : 1 }}
              >
                <span className="w-[34px] h-[34px] rounded-md border border-stone-300 flex items-center justify-center text-[24px] font-bold shrink-0" style={r.swatch ? { background: r.swatch } : undefined}>
                  {r.glyph}
                </span>
                <span className="font-mono text-[24px] font-bold flex-1 truncate">{r.name}</span>
                <span className="text-[22px] text-[#525254] whitespace-nowrap">{r.value}</span>
              </div>
            );
          })}
        </div>
        <div className="text-[22px] text-[#525254] leading-snug pt-1">Rule: color-change is only for a change that needs action now.</div>
      </div>

      {/* RIGHT: controls, three screens, counter */}
      <div className="flex flex-col min-h-0 min-w-0 flex-1 gap-2">
        <div className="grid gap-2" style={{ gridTemplateColumns: '1fr 1fr 220px' }}>
          <button className={view === 'tokens' ? SEL : OFF} onClick={() => setView('tokens')}>Tokens (defined once)</button>
          <button className={view === 'typed' ? SEL : OFF} onClick={() => setView('typed')}>Typed everywhere</button>
          <button className={OFF} onClick={reset}><RotateCcw size={22} /> Reset</button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {CHANGES.map((c) => (
            <button key={c.tok} className={ap[c.tok] ? SEL : OFF} onClick={() => setAp({ ...ap, [c.tok]: !ap[c.tok] })}>
              {ap[c.tok] && <Check size={24} />}
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex-1 min-h-0 flex gap-4">
          <Frame title="NOW">
            <Head>NOW</Head>
            <div className="h-[10px] shrink-0" />
            <div className="shrink-0 rounded-xl bg-[#DC2626] text-white text-[18px] font-bold flex items-center px-3" style={{ height: 36 }}>NEW · Shop 14 · Baguette +60</div>
            <Gap i={0} />
            {card(1, 0, 'Baguette 240', '6 min', false)}
            <Gap i={1} />
            {card(2, 1, 'Croissant 120', '14 min', false)}
            <Gap i={2} />
            {card(3, 2, 'Brioche 90', '+4 min', true)}
          </Frame>
          <Frame title="ORDERS">
            <Head>ORDERS</Head>
            <Gap i={3} />
            {order(0, 'Shop 14 · Baguette +60', false)}
            <Gap i={4} />
            {order(1, 'Shop 22 · Brioche 90', true)}
            <Gap i={5} />
            {order(2, 'Shop 3 · Pain 80', false)}
          </Frame>
          <Frame title="PACKING">
            <Head>PACKING</Head>
            <Gap i={6} />
            {crate(1, 6, 'Shop 14 · 6 crates', false)}
            <Gap i={7} />
            {crate(2, 7, 'Shop 22 · 4 crates', true)}
            <Gap i={8} />
            {crate(3, 8, 'Shop 3 · 5 crates', false)}
          </Frame>
        </div>

        <div className="rounded-xl border border-[#E8E2D9] bg-[#FAF9F6] px-4 py-2 shrink-0" style={{ height: 122 }}>
          {anyActive ? (
            <div className="flex items-center gap-5">
              {typed ? (
                <span className="text-[30px] font-bold">
                  Places to fix: <span className="text-emerald-700">{changed} of {total} changed</span>, <span className="text-red-700">{forgotten} forgotten</span>
                </span>
              ) : (
                <span className="text-[30px] font-bold">
                  Edits made: <span className="text-emerald-700">{active.length} (the token{active.length > 1 ? 's' : ''})</span>, <span className="text-emerald-700">{total} of {total} places follow</span>
                </span>
              )}
            </div>
          ) : null}
          <div className={`text-[24px] leading-snug ${anyActive ? 'text-[#525254]' : 'text-[#525254] pt-1'}`}>{msg}</div>
          {anyActive && (
            <div className="text-[22px] text-[#525254]">
              <span className="text-emerald-700 font-bold">Green</span> = follows the new value · <span className="text-red-700 font-bold">Red</span> = forgotten, old value kept
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
