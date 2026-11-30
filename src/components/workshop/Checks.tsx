import React from 'react';
import { Doc, KIND_INFO, Part, SCREENS, SPACING_SCALE, ScreenId, contrast, distanceForSize, effective, gridColumns, luminance, minSizeForDistance, typeScale, visualWeight } from './model';

/** Facts about the screen. Advice only: nothing here blocks a choice, and there is no score. */

export const computeRanks = (doc: Doc, screen: ScreenId, parts: Part[], alert: boolean): Record<string, number> => {
  const bg = doc.canvasBg[screen];
  const list = parts
    .map((p) => effective(p, alert))
    .filter((p) => !['box', 'legend'].includes(p.kind) && p.text.trim())
    .map((p) => ({ id: p.id, w: visualWeight(p, bg, screen) }))
    .sort((a, b) => b.w - a.w);
  const out: Record<string, number> = {};
  list.slice(0, 3).forEach((e, i) => (out[e.id] = i + 1));
  return out;
};

const Chip: React.FC<{ ok: boolean; label: string }> = ({ ok, label }) => (
  <span className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${ok ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'}`}>
    {ok ? '✓' : '✕'} {label}
  </span>
);

export const Checks: React.FC<{ doc: Doc; screen: ScreenId; parts: Part[]; clipped: string[]; onSelect: (id: string) => void }> = ({ doc, screen, parts, clipped, onSelect }) => {
  const cvs = doc.canvasBg[screen];
  const name = (p: Part) => KIND_INFO[p.kind].label;
  const pairs: { id: string; label: string; fg: string; bg: string; large: boolean }[] = [];
  for (const raw of parts) {
    if (raw.kind === 'box') continue;
    for (const [tag, p] of [['', raw], ...(raw.kind === 'notice' ? [[' (alert)', effective(raw, true)] as [string, Part]] : [])] as [string, Part][]) {
      if (!p.text.trim() && p.kind !== 'legend') continue;
      const big = p.size >= 24 || (p.size >= 19 && p.weight >= 700);
      pairs.push({ id: raw.id, label: name(raw) + tag, fg: p.fg, bg: p.bg || cvs, large: big });
    }
  }
  const scale = typeScale(doc.scale.base, doc.scale.ratio);
  const text = parts.filter((p) => p.kind !== 'box' && p.text.trim());
  const smallest = text.length ? Math.min(...text.map((p) => (p.kind === 'called' || p.kind === 'wait' ? p.size * 0.5 : p.size))) : 0;
  const offScale = text.filter((p) => !scale.includes(p.size));
  const offSpace = parts.filter((p) => p.pad && !SPACING_SCALE.includes(p.pad));
  const cols = gridColumns(screen);
  const offGrid = parts.filter((p) => !cols.some((c) => Math.abs(c.left - p.x) <= 2) || !cols.some((c) => Math.abs(c.right - (p.x + p.w)) <= 2));
  const levelParts = parts.filter((p) => (p.kind === 'queue' || p.kind === 'legend') && !p.levelWord);
  const lum = doc.levelColors.map(luminance);
  const lookAlike: string[] = [];
  for (let i = 0; i < 5; i++)
    for (let j = i + 1; j < 5; j++) {
      const c = (Math.max(lum[i], lum[j]) + 0.05) / (Math.min(lum[i], lum[j]) + 0.05);
      if (c < 1.4) lookAlike.push(`${i + 1} and ${j + 1}`);
    }
  const chipFail = doc.levelColors.some((c) => contrast(c, cvs) < 3);
  const ranks = computeRanks(doc, screen, parts, false);

  const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <section className="border border-stone-200 rounded-xl p-3 bg-white">
      <h4 className="text-[12px] font-bold uppercase tracking-wider text-stone-500 mb-2">{title}</h4>
      {children}
    </section>
  );
  const rowBtn = 'text-left w-full hover:bg-stone-50 rounded cursor-pointer';

  return (
    <div className="space-y-3 text-[13px] text-stone-700">
      <p className="text-stone-500 text-[12px]">These are facts, not marks. You decide what to do with them.</p>
      {parts.length === 0 && <p>Add parts to the screen to see the checks.</p>}

      <Section title="Contrast (text on its background)">
        {pairs.length === 0 && <p className="text-stone-400">Nothing to check yet.</p>}
        <div className="space-y-1">
          {pairs.map((p, i) => {
            const r = contrast(p.fg, p.bg);
            return (
              <button key={i} onClick={() => onSelect(p.id)} className={`${rowBtn} flex items-center gap-2 px-1 py-1`}>
                <span className="w-7 h-7 rounded border border-stone-300 flex items-center justify-center font-bold text-[13px] flex-none" style={{ color: p.fg, background: p.bg }}>Aa</span>
                <span className="flex-1 truncate">{p.label}</span>
                <b className="tabular-nums">{r.toFixed(2)}:1</b>
                <Chip ok={r >= (p.large ? 3 : 4.5)} label={p.large ? '3' : '4.5'} />
                <Chip ok={r >= 7} label="7" />
              </button>
            );
          })}
        </div>
        <p className="text-stone-400 mt-2 text-[12px]">Large text needs 3:1, normal text 4.5:1, strict 7:1. Haze and glare lower the real contrast.</p>
      </Section>

      <Section title="Reading distance (wall screen)">
        {screen === 'phone' ? (
          <p className="text-stone-400">Phone: held at about 40 cm; keep body text at 16 px or more.</p>
        ) : (
          <>
            <p>
              Smallest text: <b>{Math.round(smallest)} px</b>, readable from about <b>{distanceForSize(smallest).toFixed(1)} m</b> at the bare minimum.
            </p>
            <p className="mt-1">
              For 5 m you need <b>{minSizeForDistance(5)} px</b> or more; for 3 m, <b>{minSizeForDistance(3)} px</b>. (Assumes a 1.2 m wide screen; about 25 mm of letter height per 10 m.)
            </p>
          </>
        )}
      </Section>

      <Section title="What the eye sees first (estimate)">
        {Object.keys(ranks).length === 0 ? (
          <p className="text-stone-400">No text yet.</p>
        ) : (
          <ol className="list-decimal pl-5 space-y-0.5">
            {Object.entries(ranks)
              .sort((a, b) => a[1] - b[1])
              .map(([id]) => {
                const p = parts.find((q) => q.id === id)!;
                return (
                  <li key={id}>
                    <button onClick={() => onSelect(id)} className="hover:underline cursor-pointer">{name(p)}</button>
                  </li>
                );
              })}
          </ol>
        )}
        <p className="text-stone-400 mt-1 text-[12px]">Turn on “Show first 3” under the screen to see it. Squint to test it yourself.</p>
      </Section>

      <Section title="Colour is never alone">
        {levelParts.length === 0 && lookAlike.length === 0 && !chipFail ? (
          <p className="text-emerald-700">The level colours always come with a word.</p>
        ) : (
          <ul className="space-y-1">
            {levelParts.length > 0 && <li>⚠ {levelParts.length} part(s) show the level by colour only (no word).</li>}
            {lookAlike.length > 0 && <li>⚠ In grey, levels {lookAlike.join(', ')} look alike (similar lightness).</li>}
            {chipFail && <li>⚠ A level colour has less than 3:1 against the screen colour.</li>}
          </ul>
        )}
      </Section>

      <Section title="Consistency">
        <ul className="space-y-1">
          <li>
            Type scale {doc.scale.base} × {doc.scale.ratio}: {scale.join(' · ')}.{' '}
            {offScale.length ? <span>⚠ {offScale.length} part(s) use another size.</span> : <span className="text-emerald-700">All sizes are on the scale.</span>}
          </li>
          <li>{offSpace.length ? <span>⚠ {offSpace.length} part(s) use padding outside 4 · 8 · 16 · 24 · 32 · 48.</span> : <span className="text-emerald-700">Padding follows the spacing scale.</span>}</li>
          <li>{offGrid.length ? <span>⚠ {offGrid.length} part(s) are not aligned to the {SCREENS[screen].cols}-column grid.</span> : <span className="text-emerald-700">Everything sits on the grid.</span>}</li>
        </ul>
      </Section>

      <Section title="Fit">
        {clipped.length === 0 ? (
          <p className="text-emerald-700">All text fits its box.</p>
        ) : (
          <ul>
            {clipped.map((id) => {
              const p = parts.find((q) => q.id === id);
              return p ? (
                <li key={id}>
                  <button onClick={() => onSelect(id)} className="hover:underline cursor-pointer">⚠ {name(p)}: text is cut off</button>
                </li>
              ) : null;
            })}
          </ul>
        )}
      </Section>
    </div>
  );
};
