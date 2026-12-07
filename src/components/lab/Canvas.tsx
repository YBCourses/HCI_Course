import React, { useRef } from 'react';
import { Doc, FORMATS, Fidelity, Frame, Part, StateId, gridOf, shownParts } from './model';
import { FrameView, useFit } from './render';

interface Props {
  doc: Doc;
  frame: Frame;
  state: StateId;
  fid: Fidelity;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onChange: (parts: Part[]) => void;
  onDragStart: () => void;
  snap: boolean;
  grid: boolean;
  showHot: boolean;
}

export const HOT_LINK = '#0d9488';
export const HOT_STATE = '#7c3aed';

/** The edit view of one frame: drag, resize, grid, hotspot outlines. */
export const Canvas: React.FC<Props> = ({ doc, frame, state, fid, selectedId, onSelect, onChange, onDragStart, snap, grid, showHot }) => {
  const { w: W, h: H } = FORMATS[doc.format];
  const { ref, box } = useFit();
  const total = Math.max(0.05, Math.min((box.w - 24) / W, (box.h - 24) / H));
  const tx = (box.w - W * total) / 2;
  const ty = (box.h - H * total) / 2;
  const px = (v: number) => v / total;
  const g = gridOf(doc.format, doc.cols);
  const shown = shownParts(frame, state);
  const parts = frame.parts;

  const drag = useRef<{ id: string; mode: 'move' | 'resize'; sx: number; sy: number; ox: number; oy: number; ow: number; oh: number } | null>(null);
  const snapX = (x: number, w: number) => {
    let best = x, bd = 10 / total;
    for (const c of g.cols) {
      if (Math.abs(x - c.left) < bd) { bd = Math.abs(x - c.left); best = c.left; }
      if (Math.abs(x + w - c.right) < bd) { bd = Math.abs(x + w - c.right); best = c.right - w; }
    }
    return best;
  };
  const snapRight = (x: number, w: number) => {
    let best = w, bd = 10 / total;
    for (const c of g.cols) if (Math.abs(x + w - c.right) < bd) { bd = Math.abs(x + w - c.right); best = c.right - x; }
    return best;
  };
  const down = (e: React.PointerEvent, p: Part, mode: 'move' | 'resize') => {
    e.stopPropagation();
    onSelect(p.id);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    onDragStart();
    drag.current = { id: p.id, mode, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y, ow: p.w, oh: p.h };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = (e.clientX - d.sx) / total, dy = (e.clientY - d.sy) / total;
    onChange(parts.map((p) => {
      if (p.id !== d.id) return p;
      if (d.mode === 'move') {
        let x = Math.round(d.ox + dx), y = Math.round(d.oy + dy);
        if (snap) { x = Math.round(snapX(x, p.w)); y = Math.round(y / 8) * 8; }
        return { ...p, x, y };
      }
      let w = Math.max(24, Math.round(d.ow + dx)), h = Math.max(16, Math.round(d.oh + dy));
      if (snap) { w = Math.max(24, Math.round(snapRight(p.x, w))); h = Math.max(16, Math.round(h / 8) * 8); }
      return { ...p, w, h };
    }));
  };
  const up = () => { drag.current = null; };
  const nameOf = (id: string) => doc.frames.find((f) => f.id === id)?.name || '?';

  return (
    <div ref={ref} className="relative w-full h-full overflow-hidden" style={{ background: '#3a3a3d' }} onPointerDown={() => onSelect(null)} data-testid="canvas">
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translate(${tx}px, ${ty}px) scale(${total})`, transformOrigin: '0 0' }}>
        <FrameView doc={doc} frame={frame} state={state} fid={fid}>
          {grid && g.cols.map((c, i) => (
            <div key={i} style={{ position: 'absolute', left: c.left, top: 0, width: c.right - c.left, height: H, background: 'rgba(229,57,28,0.10)', borderLeft: `${px(1)}px solid rgba(229,57,28,0.4)`, borderRight: `${px(1)}px solid rgba(229,57,28,0.4)`, pointerEvents: 'none' }} />
          ))}
          {shown.map(({ p, hidden }) => {
            const sel = p.id === selectedId;
            const hotCol = p.to ? HOT_LINK : HOT_STATE;
            const outline = sel ? `${px(3)}px solid #2563eb` : showHot && p.hot ? `${px(3)}px dashed ${hotCol}` : p.kind === 'area' ? `${px(2)}px dashed #888` : 'none';
            return (
              <div
                key={p.id}
                data-edit={p.id}
                onPointerDown={(e) => down(e, parts.find((q) => q.id === p.id) || p, 'move')}
                onPointerMove={move}
                onPointerUp={up}
                style={{
                  position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, cursor: 'move', outline, outlineOffset: showHot && p.hot && !sel ? px(2) : 0, touchAction: 'none',
                  background: p.kind === 'area' ? (showHot ? (p.to ? 'rgba(13,148,136,0.18)' : 'rgba(124,58,237,0.18)') : 'transparent') : hidden ? 'rgba(255,255,255,0.65)' : 'transparent',
                  boxSizing: 'border-box',
                }}
              >
                {hidden && <div style={{ position: 'absolute', left: px(4), top: px(4), fontSize: px(11), background: '#555', color: '#fff', padding: `0 ${px(4)}px` }}>hidden in this state</div>}
                {showHot && p.hot && (
                  <div style={{ position: 'absolute', left: 0, top: -px(18), whiteSpace: 'nowrap', fontSize: px(11), fontWeight: 700, color: '#fff', background: hotCol, padding: `0 ${px(5)}px`, lineHeight: `${px(16)}px`, pointerEvents: 'none' }}>
                    {p.to ? `→ ${nameOf(p.to)}` : 'state'}{p.setState ? ` (${p.setState})` : ''}
                  </div>
                )}
                {sel && (
                  <div
                    onPointerDown={(e) => down(e, parts.find((q) => q.id === p.id) || p, 'resize')}
                    onPointerMove={move}
                    onPointerUp={up}
                    style={{ position: 'absolute', right: -px(8), bottom: -px(8), width: px(18), height: px(18), background: '#2563eb', border: `${px(2)}px solid #fff`, cursor: 'nwse-resize', touchAction: 'none' }}
                  />
                )}
              </div>
            );
          })}
        </FrameView>
      </div>
    </div>
  );
};
