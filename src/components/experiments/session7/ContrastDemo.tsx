import React, { useState } from 'react';
import { Calculator, CloudFog, Wand2, RotateCcw, Sparkles, Check, X } from 'lucide-react';

// AHA: contrast is a NUMBER you can compute and check (WCAG 2), not a feeling; flour haze and glare lower it,
// so aim well above the minimum. The ratios are never hard-coded: they are computed live from the colours
// with the exact WCAG 2 relative-luminance formula. Mock-up samples are the subject (illustration, in our case).

type RGB = [number, number, number];

const hexToRgb = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
const rgbToHex = (c: RGB) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();

// WCAG 2: sRGB linearisation, then L = 0.2126 R + 0.7152 G + 0.0722 B
const lin = (v8: number) => {
  const c = v8 / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};
const luminance = ([r, g, b]: RGB) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratioOf = (a: RGB, b: RGB) => {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};
// shown value is truncated (never rounded up), so a 4.499 is not shown as a pass
const fmt = (r: number) => (Math.floor(r * 100) / 100).toFixed(2);
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const HAZE: RGB = hexToRgb('#D0D0D0'); // light grey of flour haze / glare
const HAZE_AMOUNT = 0.4; // how much of the haze is blended into both colours
const BLACK: RGB = [0, 0, 0];

type Pair = { id: number; name: string; text: string; bg: string };
const PAIRS: Pair[] = [
  { id: 0, name: 'Very dark grey on white', text: '#222222', bg: '#FFFFFF' },
  { id: 1, name: 'Mid grey on white', text: '#767676', bg: '#FFFFFF' },
  { id: 2, name: 'Light grey on white', text: '#BDBDBD', bg: '#FFFFFF' },
  { id: 3, name: 'White on orange-red', text: '#FFFFFF', bg: '#E5391C' },
  { id: 4, name: 'Dark text on amber', text: '#3B2A00', bg: '#FFB300' },
  { id: 5, name: 'White on dark green', text: '#FFFFFF', bg: '#1B5E20' },
];

const LEVELS = [
  { key: 'normal', label: 'Normal text', min: 4.5 },
  { key: 'large', label: 'Large text', min: 3 },
  { key: 'strict', label: 'Strict', min: 7 },
] as const;

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

const css = `
@keyframes ctPop { 0% { opacity: 0; transform: translateY(8px) scale(.9); } 100% { opacity: 1; transform: none; } }
.ct-pop { animation: ctPop 400ms cubic-bezier(.2,.9,.3,1.2) both; }
`;

export const ContrastDemo: React.FC = () => {
  const [computed, setComputed] = useState(false);
  const [haze, setHaze] = useState(false);
  // per pair: the fixed colour (hex of the changed colour) or null
  const [fixes, setFixes] = useState<Record<number, { hex: string; side: 'text' | 'bg' } | null>>({});

  const reset = () => { setComputed(false); setHaze(false); setFixes({}); };

  const base = (p: Pair) => {
    const f = fixes[p.id];
    return {
      text: f && f.side === 'text' ? hexToRgb(f.hex) : hexToRgb(p.text),
      bg: f && f.side === 'bg' ? hexToRgb(f.hex) : hexToRgb(p.bg),
    };
  };
  const shown = (p: Pair) => {
    const b = base(p);
    return haze
      ? { text: mix(b.text, HAZE, HAZE_AMOUNT), bg: mix(b.bg, HAZE, HAZE_AMOUNT) }
      : b;
  };

  // "Fix it": darken the text step by step until the normal-text level (4.5) passes under the CURRENT view
  // (haze on or off). For light text on a coloured background (white on orange-red) the text cannot go darker
  // without changing character, so the background is darkened instead; the new value is shown.
  const fix = (p: Pair) => {
    const orig = { text: hexToRgb(p.text), bg: hexToRgb(p.bg) };
    const lightOnDark = luminance(orig.text) > luminance(orig.bg);
    const side: 'text' | 'bg' = lightOnDark ? 'bg' : 'text';
    const start = side === 'text' ? orig.text : orig.bg;
    let best = start;
    for (let i = 0; i <= 100; i++) {
      const cand = mix(start, BLACK, i / 100);
      const t = side === 'text' ? cand : orig.text;
      const b = side === 'bg' ? cand : orig.bg;
      const s = haze ? { text: mix(t, HAZE, HAZE_AMOUNT), bg: mix(b, HAZE, HAZE_AMOUNT) } : { text: t, bg: b };
      best = cand;
      if (ratioOf(s.text, s.bg) >= 4.5) break;
    }
    setFixes((f) => ({ ...f, [p.id]: { hex: rgbToHex(best), side } }));
  };

  const rows = PAIRS.map((p) => {
    const s = shown(p);
    const r = ratioOf(s.text, s.bg);
    return { p, s, r, lt: luminance(s.text), lb: luminance(s.bg), f: fixes[p.id] ?? null };
  });
  const failing = rows.filter((x) => x.r < 4.5).length;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>

      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <button onClick={() => setComputed(true)} disabled={computed} className={PRIMARY}>
          <Calculator className="w-6 h-6" />Compute the contrast
        </button>
        <button
          onClick={() => setHaze((h) => !h)}
          disabled={!computed}
          className={`${BTN} border ${haze ? 'bg-[#222222] text-white border-[#222222]' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'} disabled:opacity-40`}
        >
          <CloudFog className="w-6 h-6" />Flour haze / glare: {haze ? 'ON' : 'OFF'}
        </button>
        <div className="flex-1" />
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 rounded-2xl border-2 border-[#E8E2D9] bg-white overflow-hidden flex flex-col">
        <div className="h-[40px] flex-shrink-0 flex items-center gap-3 px-4 bg-[#F5F2ED] border-b border-[#E8E2D9] text-[22px] font-bold text-[#525254]">
          <div className="w-[420px]">{haze ? 'Seen through haze' : 'Text on background'}</div>
          <div className="w-[300px]">Brightness L (0 to 1)</div>
          <div className="w-[130px] text-center">Ratio</div>
          <div className="flex-1 flex gap-2">
            {LEVELS.map((l) => (
              <div key={l.key} className="flex-1 text-center">{l.label} {l.min}:1</div>
            ))}
          </div>
          <div className="w-[190px]" />
        </div>

        <div className="flex-1 min-h-0 grid grid-rows-6">
          {rows.map(({ p, s, r, lt, lb, f }) => {
            const fail = r < 4.5;
            return (
              <div key={p.id} className="flex items-center gap-3 px-4 border-b border-[#F0EBE3] last:border-b-0 min-h-0">
                <div className="w-[420px] flex-shrink-0">
                  <div
                    className="rounded-lg px-4 h-[52px] flex items-center text-[28px] font-bold whitespace-nowrap overflow-hidden transition-colors duration-500"
                    style={{ color: rgbToHex(s.text), backgroundColor: rgbToHex(s.bg), boxShadow: 'inset 0 0 0 1px #E8E2D9' }}
                  >
                    Oven 2: Croissant 120
                  </div>
                </div>
                <div className="w-[300px] flex-shrink-0 leading-[1.15] text-[22px] text-[#525254]">
                  <div className="font-bold text-[#222222] truncate">{p.name}</div>
                  {computed ? (
                    <div className="ct-pop whitespace-nowrap">
                      L text {lt.toFixed(2)} · back {lb.toFixed(2)}
                    </div>
                  ) : (
                    <div className="text-[#B5B0A8]">text {rgbToHex(hexToRgb(p.text))} on {rgbToHex(hexToRgb(p.bg))}</div>
                  )}
                </div>
                <div className="w-[130px] flex-shrink-0 text-center">
                  {computed ? (
                    <span className={`ct-pop inline-block text-[34px] font-bold whitespace-nowrap ${fail ? 'text-red-700' : 'text-[#222222]'}`}>{fmt(r)}:1</span>
                  ) : (
                    <span className="text-[34px] font-bold text-[#B5B0A8]">?</span>
                  )}
                </div>
                <div className="flex-1 flex gap-2 min-w-0">
                  {LEVELS.map((l) => {
                    const ok = r >= l.min;
                    return computed ? (
                      <div
                        key={l.key}
                        className={`ct-pop flex-1 h-[52px] rounded-xl border-2 flex items-center justify-center gap-2 text-[24px] font-bold ${ok ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-red-50 border-red-300 text-red-700'}`}
                      >
                        {ok ? <Check className="w-6 h-6" strokeWidth={3} /> : <X className="w-6 h-6" strokeWidth={3} />}
                        {ok ? 'pass' : 'fail'}
                      </div>
                    ) : (
                      <div key={l.key} className="flex-1 h-[52px] rounded-xl border-2 border-dashed border-[#E8E2D9]" />
                    );
                  })}
                </div>
                <div className="w-[190px] flex-shrink-0">
                  {computed && f && !fail ? (
                    <div className="ct-pop text-[22px] leading-[1.15] font-bold text-emerald-800">
                      {f.side === 'text' ? 'text' : 'back'} {rgbToHex(hexToRgb(f.hex))}
                      <div className="font-normal text-[#525254]">was {f.side === 'text' ? p.text : p.bg}</div>
                    </div>
                  ) : computed && fail ? (
                    <button onClick={() => fix(p)} className="w-full h-[56px] rounded-xl bg-[#222222] hover:bg-black text-white text-[24px] font-bold flex items-center justify-center gap-2">
                      <Wand2 className="w-6 h-6" />Fix it
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`h-[72px] flex-shrink-0 rounded-2xl border px-6 flex items-center gap-4 text-[28px] leading-[1.2] ${computed ? 'border-[#FAD6CF] bg-[#FDF5F3] text-[#222222]' : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#525254]'}`}>
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        {!computed ? (
          <span><b className="text-[#E5391C]">Think in silence:</b> which of these six could you read from 3 metres, in flour haze?</span>
        ) : haze ? (
          <span>Haze lowers every ratio: <b>{failing} of 6</b> now miss 4.5:1. Aim <b>well above</b> the minimum (7:1 or more for key lines).</span>
        ) : (
          <span>Contrast is a <b>number</b> (1:1 to 21:1), not a feeling: {failing} of 6 miss 4.5:1. <span className="text-[24px] text-[#525254]">Now switch on the haze.</span></span>
        )}
      </div>
    </div>
  );
};
