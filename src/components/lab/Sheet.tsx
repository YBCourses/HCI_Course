import React from 'react';
import { Doc, FORMATS, Fidelity } from './model';
import { FrameView } from './render';

const PAD = 40, GAP = 40, LABEL = 48;

export const sheetSize = (doc: Doc, only: string | null) => {
  const { w, h } = FORMATS[doc.format];
  if (only) return { w, h, s: 1, per: 1 };
  const s = doc.format === 'wall' ? 0.5 : 1;
  const per = doc.format === 'wall' ? 4 : 8;
  const n = doc.frames.length;
  const cols = Math.min(n, per), rows = Math.ceil(n / per);
  return { w: 2 * PAD + cols * w * s + (cols - 1) * GAP, h: 2 * PAD + rows * (h * s + LABEL) + (rows - 1) * GAP, s, per };
};

/** Off-screen, inline-styled layout that the PNG export draws: one frame, or all frames side by side with their names. */
export const Sheet: React.FC<{ doc: Doc; fid: Fidelity; only: string | null; sheetRef: React.Ref<HTMLDivElement> }> = ({ doc, fid, only, sheetRef }) => {
  const { w, h } = FORMATS[doc.format];
  const z = sheetSize(doc, only);
  if (only) {
    const f = doc.frames.find((q) => q.id === only) || doc.frames[0];
    return <FrameView doc={doc} frame={f} state="ready" fid={fid} frameRef={sheetRef} />;
  }
  return (
    <div ref={sheetRef} style={{ position: 'relative', width: z.w, height: z.h, background: '#F5F3EF', fontFamily: 'Arial, Helvetica, sans-serif' }}>
      {doc.frames.map((f, i) => {
        const col = i % z.per, row = Math.floor(i / z.per);
        const x = PAD + col * (w * z.s + GAP), y = PAD + row * (h * z.s + LABEL + GAP);
        return (
          <div key={f.id} style={{ position: 'absolute', left: x, top: y, width: w * z.s }}>
            <div style={{ height: LABEL, fontSize: 28, fontWeight: 700, color: '#222', lineHeight: `${LABEL}px`, whiteSpace: 'nowrap', overflow: 'hidden' }}>{i + 1}. {f.name}</div>
            <div style={{ width: w * z.s, height: h * z.s, position: 'relative', overflow: 'hidden', border: '1px solid #bbb', boxSizing: 'content-box' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, transform: `scale(${z.s})`, transformOrigin: '0 0' }}>
                <FrameView doc={doc} frame={f} state="ready" fid={fid} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
