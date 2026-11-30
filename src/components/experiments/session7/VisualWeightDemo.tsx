import React, { useLayoutEffect, useRef, useState } from 'react';
import { Check, Flame, RotateCcw, ScanEye, Siren } from 'lucide-react';

/*
 * VisualWeightDemo (Session 7, slide 25).
 * The NOW screen mock-up: header, three oven cards (next batch = product + quantity, timer, status chip) and, in the state
 * "A change arrived", a NEW banner. Five tools (Size, Contrast, Position, Space, Weight) are big ON/OFF buttons. Each ON tool raises the
 * weight of what matters most, and a little less for the next things. The decision in our case (session7-case.md):
 *   Normal:           1st next batch, 2nd timer, 3rd status chip and header.
 *   A change arrived: 1st the NEW banner, 2nd next batch, 3rd timer (R2, R9: no sound, so it must be impossible to miss).
 * "Squint" blurs the screen for real (CSS blur); the numbers 1, 2, 3 are computed from the same settings (deterministic): groups are
 * ranked by their weight rank, and no number appears when no tool is on (flat: nothing to rank, the eye wanders).
 * AHA: the eye goes where size, contrast, position, space and weight point; with no ranking the eye wanders.
 */

type Tool = 'size' | 'contrast' | 'position' | 'space' | 'weight';
type Scene = 'normal' | 'change';
type Group = 'banner' | 'batch' | 'timer' | 'status' | 'header';

const TOOLS: { key: Tool; label: string; off: string; on: string }[] = [
  { key: 'size', label: 'Size', off: 'all equal', on: 'bigger = first' },
  { key: 'contrast', label: 'Contrast', off: 'all grey', on: 'dark and filled = first' },
  { key: 'position', label: 'Position', off: 'buried', on: 'top = first' },
  { key: 'space', label: 'Space', off: 'all tight', on: 'room around = first' },
  { key: 'weight', label: 'Weight', off: 'all regular', on: 'bold = first' },
];

// weight rank per group: 3 = should be seen first ... 0 = background
const RANK: Record<Scene, Record<Group, number>> = {
  normal: { banner: 0, batch: 3, timer: 2, status: 1, header: 1 },
  change: { banner: 3, batch: 2, timer: 1, status: 0, header: 0 },
};

const GROUP_NAME: Record<Group, string> = {
  banner: 'the NEW banner',
  batch: 'the next batch',
  timer: 'the timers',
  status: 'the status chips and header',
  header: 'the status chips and header',
};

const OVENS = [
  { name: 'Oven 1', product: 'Baguette', qty: 200, timer: '06 min', status: 'BAKING' },
  { name: 'Oven 2', product: 'Croissant', qty: 120, timer: '14 min', status: 'BAKING' },
  { name: 'Oven 3', product: 'Brioche', qty: 90, timer: '33 min', status: 'READY' },
];

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center justify-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white`;

interface Look {
  fontSize: number;
  fontWeight: number;
  color: string;
  background: string;
  padding: number;
}

/** Visual look of one group from its rank and the tools that are ON. Flat (no tool): everything identical. */
function look(rank: number, on: Record<Tool, boolean>, isBanner: boolean): Look {
  const flat = isBanner ? 28 : 28;
  const fontSize = on.size ? [24, 28, 34, 40][rank] : flat;
  const fontWeight = on.weight ? [400, 500, 700, 800][rank] : 500;
  let color = '#707070';
  let background = 'transparent';
  if (on.contrast) {
    color = ['#B5B5B5', '#555555', '#1A1A1A', '#FFFFFF'][rank];
    if (rank === 3) background = isBanner ? '#E5391C' : '#222222';
  }
  const padding = on.space ? [2, 6, 12, 22][rank] : 8;
  return { fontSize, fontWeight, color, background, padding };
}

export const VisualWeightDemo: React.FC = () => {
  const [scene, setScene] = useState<Scene>('normal');
  const [on, setOn] = useState<Record<Tool, boolean>>({ size: false, contrast: false, position: false, space: false, weight: false });
  const [squint, setSquint] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const [badges, setBadges] = useState<{ x: number; y: number; n: number }[]>([]);

  const used = TOOLS.filter((t) => on[t.key]).length;
  const rank = RANK[scene];
  const ranking: Group[][] = [];
  if (used > 0) {
    // groups sorted by rank, equal ranks share a place; only ranks above 0 are numbered, at most three places
    [3, 2, 1].forEach((r) => {
      const gs = (Object.keys(rank) as Group[]).filter((k) => rank[k] === r && (scene === 'change' || k !== 'banner'));
      if (gs.length) ranking.push(gs);
    });
  }
  const placeOf = (g: Group): number => ranking.findIndex((gs) => gs.includes(g)) + 1; // 0 = no number

  // measure where each numbered group sits, so the numbers can be drawn over the blur
  useLayoutEffect(() => {
    if (!squint || !frameRef.current) {
      setBadges([]);
      return;
    }
    const fr = frameRef.current.getBoundingClientRect();
    const sx = fr.width / frameRef.current.offsetWidth || 1;
    const list: { x: number; y: number; n: number }[] = [];
    frameRef.current.querySelectorAll<HTMLElement>('[data-g]').forEach((el) => {
      const g = el.dataset.g as Group;
      const n = placeOf(g);
      if (!n) return;
      const r = el.getBoundingClientRect();
      list.push({ x: (r.left - fr.left) / sx, y: (r.top - fr.top) / sx, n });
    });
    setBadges(list);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [squint, scene, on]);

  const toggle = (t: Tool) => setOn((o) => ({ ...o, [t]: !o[t] }));
  const reset = () => {
    setScene('normal');
    setOn({ size: false, contrast: false, position: false, space: false, weight: false });
    setSquint(false);
  };

  const pos = on.position;
  const showBanner = scene === 'change';

  const L = (g: Group) => look(rank[g], on, g === 'banner');
  const sty = (g: Group): React.CSSProperties => {
    const l = L(g);
    return { fontSize: l.fontSize, fontWeight: l.fontWeight, color: l.color, background: l.background, padding: l.padding, borderRadius: 10, lineHeight: 1.15 };
  };

  const banner = showBanner && (
    <div data-g="banner" style={sty('banner')} className="flex items-center gap-3 shrink-0">
      <Siren size={L('banner').fontSize} />
      <span>NEW: Shop 14, +60 baguettes</span>
    </div>
  );

  let verdict: string;
  if (!squint) {
    verdict = used === 0 ? 'Think in silence: where does your eye go first? Then press "Squint".' : 'Press "Squint" to see what is seen first, second, third.';
  } else if (used === 0) {
    verdict = 'Nothing stands out: a grey mush. With no ranking the eye wanders.';
  } else {
    verdict = 'The eye goes: ' + ranking.map((gs, i) => `${i + 1} ${gs.map((g) => GROUP_NAME[g]).filter((v, j, a) => a.indexOf(v) === j).join(' and ')}`).join(', ') + '.';
  }

  return (
    <div className="flex-1 min-h-0 flex gap-5 p-4 text-[#222222]">
      {/* LEFT: the station screen mock-up */}
      <div className="shrink-0 flex flex-col" style={{ width: 1100 }}>
        <div className="text-[22px] font-bold text-[#525254] mb-1.5">
          Station screen (mock-up): {scene === 'normal' ? 'normal state' : 'a change just arrived'}
          {squint ? ' - squinting' : ''}
        </div>
        <div ref={frameRef} className="relative flex-1 min-h-0 rounded-2xl border-[6px] border-[#222222] bg-white overflow-hidden">
          <div className="absolute inset-0 px-5 py-3 flex flex-col gap-2" style={{ filter: squint ? 'blur(7px)' : 'none', transition: 'filter 400ms' }}>
            {pos && banner}
            <div data-g="header" style={sty('header')} className="flex items-center justify-between shrink-0">
              <span>NOW</span>
              <span className="tabular-nums">03:20</span>
            </div>
            <div className="flex gap-4 items-start shrink-0">
              {OVENS.map((o) => (
                <div key={o.name} className={`flex-1 rounded-2xl border-2 border-[#D6D3CC] bg-[#F4F1EA] p-2 flex gap-1 min-h-[300px] ${pos ? 'flex-col' : 'flex-col-reverse justify-end'}`}>
                  <div data-g="batch" style={sty('batch')}>
                    <div style={{ fontSize: 22, fontWeight: 500, color: '#707070' }}>{o.name}</div>
                    {o.product} {o.qty}
                  </div>
                  <div data-g="timer" style={sty('timer')} className="tabular-nums">
                    {o.timer}
                  </div>
                  <div data-g="status" style={sty('status')} className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#B8B5AD] px-3 py-0.5" style={{ fontSize: 22 }}>
                      {o.status === 'READY' ? <Check size={22} /> : <Flame size={22} />}
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            {!pos && showBanner && <div className="mt-auto flex flex-col">{banner}</div>}
          </div>
          {/* numbers, drawn over the blur */}
          {badges.map((b, i) => (
            <div
              key={i}
              className="absolute z-10 h-[44px] w-[44px] rounded-full bg-[#222222] text-white border-4 border-white flex items-center justify-center text-[28px] font-bold"
              style={{ left: b.x - 18, top: b.y - 18 }}
            >
              {b.n}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: controls */}
      <div className="flex flex-col min-h-0 flex-1 gap-2">
        <div className="grid grid-cols-2 gap-2">
          {(['normal', 'change'] as Scene[]).map((s) => (
            <button
              key={s}
              onClick={() => setScene(s)}
              className={`rounded-xl border-2 min-h-[60px] px-3 text-[24px] font-bold ${scene === s ? 'bg-[#222222] border-[#222222] text-white' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}
            >
              {s === 'normal' ? 'Normal' : 'A change arrived'}
            </button>
          ))}
        </div>

        <div className="text-[22px] text-[#525254] font-bold leading-tight">
          Five tools. ON raises what matters most ({scene === 'normal' ? 'the next batch' : 'the NEW banner'}), then the next things.
        </div>
        {TOOLS.map((t) => (
          <button
            key={t.key}
            onClick={() => toggle(t.key)}
            className={`rounded-xl border-2 min-h-[56px] px-4 flex items-center gap-3 text-left ${on[t.key] ? 'bg-emerald-50 border-emerald-600' : 'bg-white border-[#E8E2D9] hover:bg-stone-100'}`}
          >
            <span className="w-[130px] text-[26px] font-bold">{t.label}</span>
            <span className="flex-1 text-[22px] text-[#525254]">{on[t.key] ? t.on : t.off}</span>
            <span className={`rounded-full px-4 min-w-[84px] text-center text-[24px] font-bold leading-[40px] ${on[t.key] ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-[#525254]'}`}>{on[t.key] ? 'ON' : 'OFF'}</span>
          </button>
        ))}

        <div className="rounded-xl border border-[#E8E2D9] bg-[#FAF9F6] px-4 py-2 text-[26px] leading-snug flex-1 min-h-0 overflow-hidden">
          <span className={squint ? 'font-bold' : 'text-[#525254]'}>{verdict}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button className={PRIMARY} onClick={() => setSquint((s) => !s)}>
            <ScanEye size={24} /> {squint ? 'Open your eyes' : 'Squint'}
          </button>
          <button className={SECONDARY} onClick={reset}>
            <RotateCcw size={22} /> Reset
          </button>
        </div>
      </div>
    </div>
  );
};
