import React from 'react';
import { Doc, FORMATS, Fidelity, Frame, StateId, frameBg, lookOf, shownParts } from './model';

/** One frame drawn exactly as it is exported (inline styles only). Overlays go in children. */
export const FrameView: React.FC<{ doc: Doc; frame: Frame; state: StateId; fid: Fidelity; children?: React.ReactNode; frameRef?: React.Ref<HTMLDivElement> }> = ({ doc, frame, state, fid, children, frameRef }) => {
  const { w, h } = FORMATS[doc.format];
  return (
    <div ref={frameRef} style={{ position: 'relative', width: w, height: h, background: frameBg(doc, fid), overflow: 'hidden', fontFamily: fid === 'high' ? "Inter, 'Segoe UI', system-ui, sans-serif" : 'Arial, Helvetica, sans-serif' }}>
      {shownParts(frame, state).map(({ p, hidden }) => {
        if (hidden || p.kind === 'area') return null;
        const L = lookOf(p, doc, fid);
        return (
          <div
            key={p.id}
            data-pid={p.id}
            style={{
              position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, boxSizing: 'border-box', overflow: 'hidden',
              background: L.bg || 'transparent', color: L.fg, fontFamily: L.font, fontSize: L.size, fontWeight: L.weight, lineHeight: L.lh ?? 1.25,
              textAlign: L.align, padding: L.pad, borderRadius: L.underline ? 0 : L.radius,
              ...(L.underline ? { borderBottom: `${L.borderW}px solid ${L.border}` } : L.border && L.borderW ? { border: `${L.borderW}px solid ${L.border}` } : {}),
              display: 'flex', flexDirection: 'column', justifyContent: L.valign ? (L.valign === 'top' ? 'flex-start' : L.valign === 'bottom' ? 'flex-end' : 'center') : p.kind === 'box' ? 'flex-start' : 'center',
              ...(L.shadow ? { boxShadow: '0 4px 14px rgba(0,0,0,0.25)' } : {}),
              whiteSpace: 'pre-wrap', overflowWrap: 'anywhere',
            }}
          >
            {p.text}
          </div>
        );
      })}
      {children}
    </div>
  );
};

/** A frame scaled to fit a box (used by the editor, play and the previews). */
export const useFit = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [box, setBox] = React.useState({ w: 800, h: 450 });
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setBox({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  return { ref, box };
};
