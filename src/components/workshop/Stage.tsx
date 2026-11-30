import React, { useEffect, useRef, useState } from 'react';
import { Doc, LEVEL_WORDS, Part, SCREENS, ScreenId, effective, gridColumns } from './model';

export interface Stress {
  distance: 1 | 3 | 5;
  haze: 'none' | 'haze' | 'glare';
  vision: 'none' | 'grey' | 'deut' | 'prot' | 'trit';
  squint: boolean;
  rtl: boolean;
  alert: boolean;
  grid: boolean;
  first: boolean;
}
export const CALM: Stress = { distance: 1, haze: 'none', vision: 'none', squint: false, rtl: false, alert: false, grid: false, first: false };
export const DIST_FACTOR = { 1: 1, 3: 0.5, 5: 0.3 } as const;

const FONT = "Inter, 'Segoe UI', Roboto, Arial, sans-serif";

/* Approximate colour-vision simulation matrices (Machado et al. 2009, severity 1.0). */
const MATRICES: Record<string, string> = {
  deut: '0.367 0.861 -0.228 0 0  0.280 0.673 0.047 0 0  -0.012 0.043 0.969 0 0  0 0 0 1 0',
  prot: '0.152 1.053 -0.205 0 0  0.115 0.786 0.099 0 0  -0.004 -0.048 1.052 0 0  0 0 0 1 0',
  trit: '1.256 -0.077 -0.179 0 0  -0.078 0.931 0.148 0 0  0.005 0.691 0.304 0 0  0 0 0 1 0',
};

const mirrorAlign = (a: Part['align']): Part['align'] => (a === 'left' ? 'right' : a === 'right' ? 'left' : 'center');

/** One part drawn exactly as it will be exported (inline styles only). */
const PartView: React.FC<{ p: Part; doc: Doc; rtl: boolean; W: number }> = ({ p, doc, rtl, W }) => {
  const lines = p.text.split('\n');
  const x = rtl ? W - p.x - p.w : p.x;
  const row = (key: React.Key, ticket: string, lvl: number, wait: string) => {
    const col = doc.levelColors[Math.max(0, Math.min(4, lvl - 1))];
    return (
      <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: p.size * 0.5, lineHeight: p.lh }}>
        <span style={{ fontWeight: p.weight >= 600 ? p.weight : 600 }}>{ticket}</span>
        {lvl > 0 && (
          <span style={{ display: 'flex', alignItems: 'center', gap: p.size * 0.3, flex: 1, justifyContent: 'flex-start', paddingLeft: p.size * 0.6 }}>
            <span style={{ width: p.size * 0.6, height: p.size * 0.6, borderRadius: '50%', background: col, display: 'inline-block', flex: 'none' }} />
            {p.levelWord && <span style={{ fontSize: p.size * 0.8 }}>{LEVEL_WORDS[lvl - 1].slice(2)}</span>}
          </span>
        )}
        <span>{wait}</span>
      </div>
    );
  };
  let body: React.ReactNode;
  if (p.kind === 'queue') {
    body = lines.filter((l) => l.trim()).map((l, i) => {
      const [t = '', lv = '0', w = ''] = l.split('|');
      return row(i, t.trim(), Math.max(0, Math.min(5, parseInt(lv, 10) || 0)), w.trim());
    });
  } else if (p.kind === 'legend') {
    body = LEVEL_WORDS.map((wd, i) => (
      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: p.size * 0.4, lineHeight: p.lh }}>
        <span style={{ width: p.size * 0.7, height: p.size * 0.7, borderRadius: '50%', background: doc.levelColors[i], display: 'inline-block', flex: 'none' }} />
        {p.levelWord && <span>{wd}</span>}
      </div>
    ));
  } else if (p.kind === 'called' || p.kind === 'wait') {
    body = lines.map((l, i) => (
      <div key={i} style={{ fontSize: i === 0 ? p.size * 0.5 : p.size, lineHeight: p.lh }}>{l}</div>
    ));
  } else {
    body = lines.map((l, i) => (
      <div key={i} style={{ lineHeight: p.lh, minHeight: l ? undefined : p.size * p.lh }}>{l}</div>
    ));
  }
  return (
    <div
      data-pid={p.id}
      style={{
        position: 'absolute', left: x, top: p.y, width: p.w, height: p.h, boxSizing: 'border-box', overflow: 'hidden',
        background: p.bg || 'transparent', color: p.fg, fontFamily: FONT, fontSize: p.size, fontWeight: p.weight,
        textAlign: rtl ? mirrorAlign(p.align) : p.align, padding: p.pad, borderRadius: p.radius,
        border: p.border && p.borderW ? `${p.borderW}px solid ${p.border}` : 'none', direction: rtl ? 'rtl' : 'ltr',
        display: 'flex', flexDirection: 'column', justifyContent: p.kind === 'queue' || p.kind === 'legend' ? 'space-evenly' : 'flex-start',
      }}
    >
      {body}
    </div>
  );
};

interface StageProps {
  doc: Doc;
  screen: ScreenId;
  parts: Part[];
  stress: Stress;
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  /** When set, parts can be dragged and resized. */
  onChange?: (parts: Part[]) => void;
  onDragStart?: () => void;
  snap?: boolean;
  covered?: boolean;
  ranks?: Record<string, number>;
  notes?: { partId: string; n: number }[];
  /** The clean screen (no overlays, no filters), used by the PNG export. */
  exportRef?: React.RefObject<HTMLDivElement | null>;
  clipped?: (ids: string[]) => void;
}

export const Stage: React.FC<StageProps> = ({ doc, screen, parts, stress, selectedId, onSelect, onChange, onDragStart, snap, covered, ranks, notes, exportRef, clipped }) => {
  const { w: W, h: H } = SCREENS[screen];
  const boxRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 800, h: 450 });
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setBox({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  const fit = Math.min((box.w - 24) / W, (box.h - 24) / H);
  const total = Math.max(0.05, fit * DIST_FACTOR[stress.distance]);
  const tx = (box.w - W * total) / 2;
  const ty = (box.h - H * total) / 2;
  const canvasBg = doc.canvasBg[screen];
  const eff = parts.map((p) => effective(p, stress.alert));
  const interactive = !!onChange && !stress.rtl;

  // text that does not fit its box
  const contentRef = useRef<HTMLDivElement>(null);
  const localExport = useRef<HTMLDivElement>(null);
  const contentEl = (exportRef as React.RefObject<HTMLDivElement>) || localExport;
  useEffect(() => {
    if (!clipped) return;
    const t = setTimeout(() => {
      const root = contentEl.current;
      if (!root) return;
      const bad: string[] = [];
      root.querySelectorAll<HTMLElement>('[data-pid]').forEach((el) => {
        if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) bad.push(el.dataset.pid || '');
      });
      clipped(bad);
    }, 60);
    return () => clearTimeout(t);
  });

  const drag = useRef<{ id: string; mode: 'move' | 'resize'; sx: number; sy: number; ox: number; oy: number; ow: number; oh: number } | null>(null);
  const cols = gridColumns(screen);
  const snapX = (x: number, w: number): number => {
    let best = x, bd = 14;
    for (const c of cols) {
      if (Math.abs(x - c.left) < bd) { bd = Math.abs(x - c.left); best = c.left; }
      if (Math.abs(x + w - c.right) < bd) { bd = Math.abs(x + w - c.right); best = c.right - w; }
    }
    return best;
  };
  const snapRight = (x: number, w: number): number => {
    let best = w, bd = 14;
    for (const c of cols) if (Math.abs(x + w - c.right) < bd) { bd = Math.abs(x + w - c.right); best = c.right - x; }
    return best;
  };
  const down = (e: React.PointerEvent, p: Part, mode: 'move' | 'resize') => {
    e.stopPropagation();
    onSelect?.(p.id);
    if (!interactive) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    onDragStart?.();
    drag.current = { id: p.id, mode, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y, ow: p.w, oh: p.h };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !onChange) return;
    const dx = (e.clientX - d.sx) / total, dy = (e.clientY - d.sy) / total;
    onChange(
      parts.map((p) => {
        if (p.id !== d.id) return p;
        if (d.mode === 'move') {
          let x = Math.round(d.ox + dx), y = Math.round(d.oy + dy);
          if (snap) { x = Math.round(snapX(x, p.w)); y = Math.round(y / 8) * 8; }
          return { ...p, x, y };
        }
        let w = Math.max(40, Math.round(d.ow + dx)), h = Math.max(24, Math.round(d.oh + dy));
        if (snap) { w = Math.max(40, Math.round(snapRight(p.x, w))); h = Math.max(24, Math.round(h / 8) * 8); }
        return { ...p, w, h };
      }),
    );
  };
  const up = () => { drag.current = null; };

  const filter =
    [stress.vision === 'grey' ? 'grayscale(1)' : stress.vision !== 'none' ? `url(#ws-${stress.vision})` : '', stress.squint ? `blur(${Math.max(2, Math.round(18 * total))}px)` : '']
      .filter(Boolean)
      .join(' ') || 'none';
  const px = (v: number) => v / total; // keep overlay strokes a constant size on screen

  return (
    <div ref={boxRef} className="relative w-full h-full overflow-hidden" style={{ background: '#3a3a3d' }} onPointerDown={() => onSelect?.(null)}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
        <defs>
          {Object.entries(MATRICES).map(([k, v]) => (
            <filter key={k} id={`ws-${k}`} colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values={v} />
            </filter>
          ))}
        </defs>
      </svg>
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translate(${tx}px, ${ty}px) scale(${total})`, transformOrigin: '0 0', filter }}>
        <div ref={contentEl} style={{ position: 'absolute', inset: 0, background: canvasBg, overflow: 'hidden' }}>
          {eff.map((p) => (
            <PartView key={p.id} p={p} doc={doc} rtl={stress.rtl} W={W} />
          ))}
        </div>
        {stress.haze === 'haze' && <div style={{ position: 'absolute', inset: 0, background: 'rgba(238,238,232,0.55)', pointerEvents: 'none' }} />}
        {stress.haze === 'glare' && <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 78% 18%, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.8) 22%, rgba(255,255,255,0.25) 55%, rgba(255,255,255,0) 75%)', pointerEvents: 'none' }} />}
        {/* overlays: never part of the export */}
        <div ref={contentRef} style={{ position: 'absolute', inset: 0 }}>
          {stress.grid && (
            <>
              {cols.map((c, i) => (
                <div key={i} style={{ position: 'absolute', left: stress.rtl ? W - c.right : c.left, top: 0, width: c.right - c.left, height: H, background: 'rgba(229,57,28,0.12)', borderLeft: `${px(1)}px solid rgba(229,57,28,0.4)`, borderRight: `${px(1)}px solid rgba(229,57,28,0.4)`, pointerEvents: 'none' }} />
              ))}
            </>
          )}
          {eff.map((p) => {
            const x = stress.rtl ? W - p.x - p.w : p.x;
            const sel = p.id === selectedId;
            return (
              <div
                key={p.id}
                onPointerDown={(e) => down(e, p, 'move')}
                onPointerMove={move}
                onPointerUp={up}
                style={{ position: 'absolute', left: x, top: p.y, width: p.w, height: p.h, cursor: interactive ? 'move' : 'pointer', outline: sel ? `${px(3)}px solid #2563eb` : 'none', touchAction: 'none' }}
              >
                {sel && interactive && (
                  <div
                    onPointerDown={(e) => down(e, p, 'resize')}
                    onPointerMove={move}
                    onPointerUp={up}
                    style={{ position: 'absolute', right: -px(8), bottom: -px(8), width: px(18), height: px(18), background: '#2563eb', border: `${px(2)}px solid #fff`, cursor: 'nwse-resize', touchAction: 'none' }}
                  />
                )}
              </div>
            );
          })}
          {stress.first && ranks && eff.map((p) => {
            const r = ranks[p.id];
            if (!r) return null;
            const x = stress.rtl ? W - p.x - p.w : p.x;
            return (
              <div key={'r' + p.id} style={{ position: 'absolute', left: x - px(4), top: p.y - px(4), width: px(34), height: px(34), borderRadius: '50%', background: '#E5391C', color: '#fff', fontWeight: 800, fontSize: px(20), display: 'flex', alignItems: 'center', justifyContent: 'center', border: `${px(2)}px solid #fff`, pointerEvents: 'none' }}>{r}</div>
            );
          })}
          {notes && eff.map((p) => {
            const n = notes.find((q) => q.partId === p.id);
            if (!n) return null;
            const x = stress.rtl ? W - p.x - p.w : p.x;
            return (
              <div key={'n' + p.id} style={{ position: 'absolute', left: x + p.w - px(30), top: p.y - px(4), width: px(34), height: px(34), borderRadius: '50%', background: '#2563eb', color: '#fff', fontWeight: 800, fontSize: px(20), display: 'flex', alignItems: 'center', justifyContent: 'center', border: `${px(2)}px solid #fff`, pointerEvents: 'none' }}>{n.n}</div>
            );
          })}
        </div>
        {covered && (
          <div style={{ position: 'absolute', inset: 0, background: '#1f1f21', color: '#bbb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: px(18), textAlign: 'center', padding: 40 }}>
            <span style={{ fontSize: Math.max(24, px(18)) }}>Screen covered. Press “3 seconds” to see it again for 3 s.</span>
          </div>
        )}
      </div>
    </div>
  );
};
