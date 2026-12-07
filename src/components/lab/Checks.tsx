import React from 'react';
import { distanceForSize } from '../workshop/model';
import { Doc, Fidelity, Frame, Part, SPACING_SCALE, STATES, STATE_HINT, StateId, TOKEN_COLOURS, contrast, frameBg, hasState, lookOf, scaleOf } from './model';
import { Btn, Group } from './ui';

const label = (p: Part) => `${p.kind} "${p.text.split('\n')[0].slice(0, 22)}"`;
const textual = (p: Part) => p.kind !== 'area' && p.text.trim() !== '';

export const reachable = (doc: Doc) => {
  const seen = new Set<string>();
  const walk = (id: string) => {
    if (seen.has(id)) return;
    seen.add(id);
    const f = doc.frames.find((q) => q.id === id);
    f?.parts.forEach((p) => p.hot && p.to && walk(p.to));
  };
  walk(doc.frames[0].id);
  return seen;
};

const Row: React.FC<{ children: React.ReactNode; onClick?: () => void; warn?: boolean }> = ({ children, onClick, warn }) => (
  <div onClick={onClick} className={`text-[13px] leading-snug border-b border-stone-100 py-1 ${onClick ? 'cursor-pointer hover:bg-stone-50' : ''} ${warn ? 'text-amber-800' : 'text-stone-700'}`}>{children}</div>
);

const Sw: React.FC<{ c: string }> = ({ c }) => <span className="inline-block w-3.5 h-3.5 rounded border border-stone-400 align-middle" style={{ background: c }} />;

export const Checks: React.FC<{
  doc: Doc;
  fid: Fidelity;
  setWanted: (s: StateId[]) => void;
  onSelect: (frameId: string, partId: string) => void;
}> = ({ doc, fid, setWanted, onSelect }) => {
  const frames = doc.frames;
  const reach = reachable(doc);
  const all = frames.flatMap((f) => f.parts.map((p) => ({ f, p })));
  const hot = all.filter(({ p }) => p.hot);
  const noLink = all.filter(({ p }) => p.kind !== 'area' && !p.hot);
  const noLinkPress = noLink.filter(({ p }) => p.kind === 'button' || p.kind === 'row');
  const unreachable = frames.filter((f) => !reach.has(f.id));
  const deadEnds = frames.filter((f) => !f.parts.some((p) => p.hot));
  const texts = all.filter(({ p }) => textual(p));
  const smallest = texts.reduce<{ f: Frame; p: Part } | null>((m, c) => (!m || c.p.size < m.p.size ? c : m), null);
  const wall = doc.format === 'wall';

  // HIGH
  const scale = scaleOf(doc.tokens);
  const empty = TOKEN_COLOURS.filter((k) => !doc.tokens.colours[k]);
  const pairs = texts.map(({ f, p }) => {
    const L = lookOf(p, doc, 'high');
    const bg = L.bg || frameBg(doc, 'high');
    const r = contrast(L.fg, bg);
    const large = L.size >= 24 || (L.size >= 19 && L.weight >= 700);
    return { f, p, fg: L.fg, bg, r, need: large ? 3 : 4.5 };
  });
  const aloneNoWords = all.filter(({ p }) => p.role !== 'neutral' && p.kind !== 'area' && !textual(p));
  const used = Array.from(new Set(all.filter(({ p }) => p.role !== 'neutral').map(({ p }) => p.role)));
  const close: string[] = [];
  for (let i = 0; i < used.length; i++) for (let j = i + 1; j < used.length; j++) {
    const a = doc.tokens.colours[used[i] as 'main'], b = doc.tokens.colours[used[j] as 'main'];
    if (a && b && contrast(a, b) < 1.5) close.push(`${used[i]} and ${used[j]} (${contrast(a, b).toFixed(2)}:1)`);
  }
  const offSize = texts.filter(({ p }) => !scale.includes(p.size));
  const offPad = all.filter(({ p }) => p.pad !== undefined && p.pad !== 0 && !SPACING_SCALE.includes(p.pad));

  const readingOrder = (f: Frame) =>
    f.parts.filter(textual).sort((a, b) => a.y - b.y || a.x - b.x).map((p) => p.text.split('\n')[0].slice(0, 18)).join(' → ');

  return (
    <div className="space-y-5" data-testid="checks">
      <p className="text-[12px] text-stone-500">Facts about your prototype, not a score. The level you are looking at now is <b>{fid.toUpperCase()}</b>; all three are listed.</p>

      <Group title="Low: flow facts">
        <Row>Frames: <b>{frames.length}</b> · Hotspots: <b>{hot.length}</b></Row>
        <Row warn={noLinkPress.length > 0}>Parts without a link: <b>{noLink.length}</b> (buttons and rows without a link: <b>{noLinkPress.length}</b>)</Row>
        {noLinkPress.slice(0, 6).map(({ f, p }) => <Row key={p.id} onClick={() => onSelect(f.id, p.id)}>{f.name}: {label(p)}</Row>)}
        <Row warn={unreachable.length > 0}>Frames nobody can reach from the first one: <b>{unreachable.length ? unreachable.map((f) => f.name).join(', ') : 'none'}</b></Row>
        <Row warn={deadEnds.length > 0}>Dead ends (no hotspot on the frame): <b>{deadEnds.length ? deadEnds.map((f) => f.name).join(', ') : 'none'}</b></Row>
      </Group>

      <Group title="Mid: reading facts">
        <Row>{smallest ? <>Smallest text: <b>{smallest.p.size} px</b> ({smallest.f.name}: {label(smallest.p)}){wall ? <>, readable up to about <b>{distanceForSize(smallest.p.size).toFixed(1)} m</b> on a 1.2 m wide wall</> : null}</> : 'No text yet.'}</Row>
        <div className="text-[12px] text-stone-500 pt-1">Missing states against the list you chose:</div>
        <div className="flex flex-wrap gap-1">
          {STATES.filter((s) => s !== 'ready').map((s) => (
            <Btn key={s} on={doc.wantedStates.includes(s)} onClick={() => setWanted(doc.wantedStates.includes(s) ? doc.wantedStates.filter((q) => q !== s) : [...doc.wantedStates, s])}>{STATE_HINT[s]}</Btn>
          ))}
        </div>
        {doc.wantedStates.length === 0 && <Row>Choose the states your task needs.</Row>}
        {doc.wantedStates.length > 0 && frames.map((f) => {
          const miss = doc.wantedStates.filter((s) => !hasState(f, s));
          return <Row key={f.id} warn={miss.length > 0}>{f.name}: {miss.length ? <>missing <b>{miss.join(', ')}</b></> : 'all present'}</Row>;
        })}
        <div className="text-[12px] text-stone-500 pt-1">Reading order (top to bottom, left to right):</div>
        {frames.map((f) => <Row key={f.id}><b>{f.name}</b>: {readingOrder(f) || 'no text'}</Row>)}
      </Group>

      <Group title="High: token facts">
        <Row warn={empty.length > 0}>Palette roles still empty: <b>{empty.length ? empty.join(', ') : 'none'}</b></Row>
        <div className="text-[12px] text-stone-500 pt-1">Contrast of every text and background pair (WCAG: 4.5 to 1, or 3 to 1 for large text):</div>
        {pairs.length === 0 && <Row>No text yet.</Row>}
        {pairs.map(({ f, p, fg, bg, r, need }) => (
          <Row key={f.id + p.id} warn={r < need} onClick={() => onSelect(f.id, p.id)}>
            <Sw c={fg} /> on <Sw c={bg} /> <b className="tabular-nums">{r.toFixed(2)}:1</b> {r < need ? `(below ${need}:1)` : `(meets ${need}:1)`} · {f.name}: {label(p)}
          </Row>
        ))}
        <div className="text-[12px] text-stone-500 pt-1">Colour alone:</div>
        <Row warn={aloneNoWords.length > 0}>Role colour on a part with no words: <b>{aloneNoWords.length}</b></Row>
        {aloneNoWords.slice(0, 5).map(({ f, p }) => <Row key={p.id} onClick={() => onSelect(f.id, p.id)}>{f.name}: {p.kind} ({p.role})</Row>)}
        <Row warn={close.length > 0}>Roles told apart mostly by hue (under 1.5 to 1 lightness difference): <b>{close.length ? close.join('; ') : 'none'}</b></Row>
        <div className="text-[12px] text-stone-500 pt-1">Sizes and spacing against your scales:</div>
        <Row warn={offSize.length > 0}>Text sizes not on your type scale ({scale.join(', ')}): <b>{offSize.length}</b></Row>
        {offSize.slice(0, 6).map(({ f, p }) => <Row key={p.id} onClick={() => onSelect(f.id, p.id)}>{f.name}: {label(p)} at {p.size} px</Row>)}
        <Row warn={offPad.length > 0}>Padding not on the spacing scale ({SPACING_SCALE.join(', ')}): <b>{offPad.length}</b></Row>
        {offPad.slice(0, 4).map(({ f, p }) => <Row key={p.id} onClick={() => onSelect(f.id, p.id)}>{f.name}: {label(p)} padding {p.pad}</Row>)}
      </Group>
    </div>
  );
};
