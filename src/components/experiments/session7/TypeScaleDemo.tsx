import React, { useState } from 'react';
import { RotateCcw, Shuffle, Sparkles, Check } from 'lucide-react';

// AHA: a type scale gives a FEW sizes with a CLEAR, constant step (here x1.25), so the hierarchy looks deliberate;
// random sizes (29, 33, 41, 47, 69) have uneven steps, so the ranking looks accidental.
// Case: base 32 px, ratio 1.25 -> Label 32, Body 40, Title 50, Display 63, Number 78 (session7-case.md).
// The two mock-ups (type samples at half size, the NOW screen at 1920 x 1080 shown at 40%) are the SUBJECT: their own
// text sizes are what is compared. Oven 1 and 3 values are illustrative, in our case.

const BASES = [24, 32, 40] as const;
const RATIOS: { r: number; name: string }[] = [
  { r: 1.125, name: 'major second' },
  { r: 1.2, name: 'minor third' },
  { r: 1.25, name: 'major third' },
  { r: 1.333, name: 'perfect fourth' },
  { r: 1.5, name: 'perfect fifth' },
];
const ROLES = [
  { role: 'Label', word: 'Oven 2', use: 'oven names' },
  { role: 'Body', word: 'Croissant', use: 'products' },
  { role: 'Title', word: 'NEW change', use: 'the banner' },
  { role: 'Display', word: '14 min', use: 'timers' },
  { role: 'Number', word: '120', use: 'quantities' },
] as const;
const RANDOM = [29, 33, 41, 47, 69];

const BTN = 'rounded-xl px-5 py-3 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;
const on = (active: boolean) => `${BTN} ${active ? 'bg-[#222222] text-white border border-[#222222]' : 'bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`;

const SAMPLE = 0.5; // type samples are drawn at half size
const SCREEN = 760 / 1920; // the 1920 x 1080 screen is shown at about 40%

export const TypeScaleDemo: React.FC = () => {
  const [base, setBase] = useState<number>(32);
  const [ratio, setRatio] = useState<number>(1.25);
  const [random, setRandom] = useState(false);
  const reset = () => { setBase(32); setRatio(1.25); setRandom(false); };

  const sizes = random
    ? RANDOM.map((s) => Math.round((s * base) / 32))
    : ROLES.map((_, i) => Math.round(base * Math.pow(ratio, i)));
  const [lab, body, title, disp, num] = sizes;
  const ratioName = RATIOS.find((x) => x.r === ratio)?.name ?? '';
  const steps = sizes.slice(1).map((s, i) => (random ? s / sizes[i] : ratio));

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <span className="text-[26px] text-[#525254]">Base size</span>
        {BASES.map((b) => (
          <button key={b} onClick={() => setBase(b)} className={`${on(base === b)} w-[84px]`}>{b}</button>
        ))}
        <span className="text-[26px] text-[#525254] ml-4">Ratio</span>
        {RATIOS.map((x) => (
          <button key={x.r} onClick={() => { setRatio(x.r); setRandom(false); }} className={`${on(!random && ratio === x.r)} w-[104px]`}>{x.r}</button>
        ))}
        <button onClick={() => setRandom((r) => !r)} className={`${random ? 'bg-[#E5391C] text-white border border-[#E5391C]' : 'bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100'} ${BTN} ml-3`}><Shuffle className="w-6 h-6" />Random sizes</button>
        <div className="flex-1" />
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 grid gap-4" style={{ gridTemplateColumns: '1fr 892px' }}>
        {/* LEFT: the five sizes as labelled rows */}
        <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white flex flex-col min-h-0 overflow-hidden">
          <div className="h-[48px] flex-shrink-0 px-4 flex items-center justify-between bg-[#F5F2ED] border-b border-[#E8E2D9] text-[24px]">
            <b className="text-[#222222]">{random ? 'Random sizes (made up)' : `Scale: base ${base} x ${ratio} (${ratioName})`}</b>
            <span className="text-[#525254]">samples drawn at half size</span>
          </div>
          <div className="flex-1 min-h-0 flex flex-col justify-around px-4 py-2">
            {ROLES.map((r, i) => (
              <div key={r.role} className="flex items-center gap-4 border-b border-dashed border-[#E8E2D9] last:border-b-0 py-1" style={{ minHeight: 56 }}>
                <div className="w-[330px] flex-shrink-0 leading-tight">
                  <div className="text-[26px] font-bold text-[#222222]">{r.role} <span className="text-[#E5391C]">{sizes[i]} px</span></div>
                  <div className="text-[22px] text-[#525254]">
                    {i === 0 ? `the base, for ${r.use}` : (
                      <>
                        <span className={random ? 'text-amber-700 font-bold' : 'text-emerald-700 font-bold'}>
                          x{steps[i - 1].toFixed(2)} (+{sizes[i] - sizes[i - 1]} px)
                        </span>{` ${r.use}`}
                      </>
                    )}
                  </div>
                </div>
                <div className="flex-1 min-w-0 whitespace-nowrap text-[#222222] font-bold" style={{ fontSize: sizes[i] * SAMPLE, lineHeight: 1.25, fontVariantNumeric: 'tabular-nums' }}>{r.word}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: the NOW screen set in that scale */}
        <div className="rounded-2xl border-2 border-[#E8E2D9] bg-white flex flex-col min-h-0 overflow-hidden">
          <div className="h-[48px] flex-shrink-0 px-4 flex items-center justify-between bg-[#F5F2ED] border-b border-[#E8E2D9] text-[24px]">
            <b className="text-[#222222]">NOW screen set in {random ? 'random sizes' : 'the scale'}</b>
            <span className="text-[#525254]">1920 x 1080 shown at 40%</span>
          </div>
          <div className="flex-1 min-h-0 flex items-center justify-center p-2">
            <div className="border-[6px] border-[#222222] rounded-lg overflow-hidden bg-white" style={{ width: 760 + 12, height: 428 + 12 }}>
              <div style={{ width: 1920, height: 1080, transform: `scale(${SCREEN})`, transformOrigin: 'top left', fontFamily: 'inherit' }} className="bg-white flex flex-col gap-6 p-10">
                <div className="flex items-center justify-between text-[#525254]" style={{ fontSize: lab }}>
                  <b className="text-[#222222]">NOW</b><span>03:20</span>
                </div>
                <div className="rounded-2xl bg-[#E5391C] text-white font-bold px-8 py-4" style={{ fontSize: title, lineHeight: 1.2 }}>NEW: Shop 14, +60 baguettes</div>
                <div className="grid grid-cols-3 gap-6">
                  {[
                    { o: 'Oven 1', p: 'Baguette', q: '200', t: '8 min' },
                    { o: 'Oven 2', p: 'Croissant', q: '120', t: '14 min' },
                    { o: 'Oven 3', p: 'Brioche', q: '90', t: '31 min' },
                  ].map((c) => (
                    <div key={c.o} className="rounded-2xl border-4 border-[#222222] px-6 py-4 flex flex-col" style={{ gap: 6, lineHeight: 1.1 }}>
                      <div style={{ fontSize: lab }} className="text-[#525254] font-bold">{c.o}</div>
                      <div style={{ fontSize: body }} className="text-[#222222]">{c.p}</div>
                      <div style={{ fontSize: num, fontVariantNumeric: 'tabular-nums' }} className="text-[#222222] font-bold">{c.q}</div>
                      <div style={{ fontSize: disp, fontVariantNumeric: 'tabular-nums' }} className="text-[#E5391C] font-bold">{c.t}</div>
                    </div>
                  ))}
                </div>
                <div className="text-[#525254]" style={{ fontSize: lab }}>Pack first: Shop 14</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`h-[72px] flex-shrink-0 rounded-2xl border px-6 flex items-center gap-4 text-[28px] leading-[1.2] ${random ? 'border-amber-300 bg-amber-50 text-[#222222]' : 'border-[#FAD6CF] bg-[#FDF5F3] text-[#222222]'}`}>
        {random ? <Shuffle className="w-8 h-8 text-amber-700 flex-shrink-0" /> : <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />}
        {random ? (
          <span><b>Random sizes:</b> steps of {steps.map((s) => s.toFixed(2)).join(', ')}. Which differences are meant? The ranking looks accidental.</span>
        ) : (
          <span><b>A scale:</b> five sizes, always x{ratio} <Check className="inline w-7 h-7 text-emerald-700" /> the steps are clear, so the hierarchy looks deliberate.</span>
        )}
      </div>
    </div>
  );
};
