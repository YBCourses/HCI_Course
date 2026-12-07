import React from 'react';
import { Doc } from './model';
import { HOT_LINK, HOT_STATE } from './Canvas';

const BW = 120, BH = 52, GX = 70, GY = 60, PER = 4;

/** A small map of all frames and the links between them. */
export const FlowMap: React.FC<{ doc: Doc; currentId: string; onSelect: (id: string) => void }> = ({ doc, currentId, onSelect }) => {
  const pos = doc.frames.map((_, i) => ({ x: 20 + (i % PER) * (BW + GX), y: 24 + Math.floor(i / PER) * (BH + GY) }));
  const W = 40 + Math.min(doc.frames.length, PER) * (BW + GX) - GX;
  const H = 48 + Math.ceil(doc.frames.length / PER) * (BH + GY) - GY;
  const idx = (id: string) => doc.frames.findIndex((f) => f.id === id);
  const edge = (a: number, b: number, off: number) => {
    const ca = { x: pos[a].x + BW / 2, y: pos[a].y + BH / 2 }, cb = { x: pos[b].x + BW / 2, y: pos[b].y + BH / 2 };
    const dx = cb.x - ca.x, dy = cb.y - ca.y;
    const t = Math.min(BW / 2 / (Math.abs(dx) || 1e-6), BH / 2 / (Math.abs(dy) || 1e-6));
    const s = { x: ca.x + dx * t, y: ca.y + dy * t }, e = { x: cb.x - dx * t, y: cb.y - dy * t };
    const len = Math.hypot(dx, dy) || 1;
    const mx = (s.x + e.x) / 2 - (dy / len) * off, my = (s.y + e.y) / 2 + (dx / len) * off;
    return `M${s.x},${s.y} Q${mx},${my} ${e.x},${e.y}`;
  };
  const seen: Record<string, number> = {};
  const arrows: { d: string; key: string }[] = [];
  const loops: { f: number; text: string; key: string }[] = [];
  doc.frames.forEach((f, a) => f.parts.forEach((p) => {
    if (!p.hot) return;
    const b = p.to ? idx(p.to) : a;
    if (b < 0) return;
    if (b === a) {
      if (p.setState) loops.push({ f: a, text: `↻ ${p.setState}`, key: p.id });
      return;
    }
    const k = `${a}-${b}`;
    seen[k] = (seen[k] || 0) + 1;
    arrows.push({ d: edge(a, b, 14 + 12 * (seen[k] - 1)), key: p.id });
  }));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" style={{ maxHeight: 150 }} data-testid="flowmap" role="img" aria-label="Flow map of all frames">
      <defs>
        <marker id="labarrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={HOT_LINK} /></marker>
      </defs>
      {doc.frames.map((f, i) => (
        <g key={f.id} onClick={() => onSelect(f.id)} style={{ cursor: 'pointer' }} data-flowbox={f.name}>
          <rect x={pos[i].x} y={pos[i].y} width={BW} height={BH} rx={6} fill={f.id === currentId ? '#222' : '#fff'} stroke="#888" strokeWidth={1.5} />
          <text x={pos[i].x + BW / 2} y={pos[i].y + BH / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={f.id === currentId ? '#fff' : '#333'}>{f.name.length > 14 ? f.name.slice(0, 13) + '…' : f.name}</text>
          <text x={pos[i].x + 4} y={pos[i].y - 6} fontSize={11} fill="#888">{i + 1}</text>
        </g>
      ))}
      {arrows.map((a) => <path key={a.key} d={a.d} fill="none" stroke={HOT_LINK} strokeWidth={2.2} markerEnd="url(#labarrow)" />)}
      {loops.map((l) => (
        <text key={l.key} x={pos[l.f].x + BW / 2} y={pos[l.f].y + BH + 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={HOT_STATE}>{l.text}</text>
      ))}
    </svg>
  );
};
