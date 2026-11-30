import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Copy, Download, Eye, Plus, Redo2, RotateCcw, Trash2, Undo2, X } from 'lucide-react';
import { Stage, Stress, CALM } from './Stage';
import { ColourField, ColourPicker } from './Colour';
import { Checks, computeRanks } from './Checks';
import { REFERENCES } from './references';
import { exportPng } from './exportPng';
import {
  Doc, KIND_INFO, Kind, Part, RATIOS, SCREENS, SPACING_SCALE, ScreenId, Swatch, effective, emptyDoc, loadDoc, makePart, newId, saveDoc, typeScale,
} from './model';

const KINDS: Kind[] = ['header', 'called', 'queue', 'legend', 'wait', 'notice', 'clock', 'footer', 'text', 'box'];

const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { on?: boolean }> = ({ on, className = '', ...p }) => (
  <button
    {...p}
    className={`px-2.5 h-8 rounded-lg border text-[13px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${
      on ? 'bg-[#222] text-white border-[#222]' : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
    } ${className}`}
  />
);

const Num: React.FC<{ label: string; value: number; onChange: (v: number) => void; min?: number; step?: number }> = ({ label, value, onChange, min = 0, step = 1 }) => (
  <label className="flex flex-col text-[11px] font-bold uppercase text-stone-500">
    {label}
    <input
      type="number"
      value={Math.round(value * 100) / 100}
      min={min}
      step={step}
      onChange={(e) => onChange(Math.max(min, Number(e.target.value) || 0))}
      className="h-9 px-2 border border-stone-300 rounded-lg text-[14px] font-normal text-stone-800 normal-case"
    />
  </label>
);

const Group: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-1.5">
    <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">{title}</div>
    {children}
  </div>
);

/* ------------------------------------------------------------ stress bar */

export const StressBar: React.FC<{
  stress: Stress;
  setStress: (s: Stress) => void;
  covered: boolean;
  setCovered: (c: boolean) => void;
  showAlertToggle?: boolean;
}> = ({ stress, setStress, covered, setCovered, showAlertToggle = true }) => {
  const set = (p: Partial<Stress>) => setStress({ ...stress, ...p });
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const flash = () => {
    window.clearTimeout(timer.current);
    setCovered(false);
    timer.current = window.setTimeout(() => setCovered(true), 3000);
  };
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2 bg-white border-t border-stone-200">
      <div className="flex items-center gap-1">
        <span className="text-[11px] font-bold uppercase text-stone-500 mr-1">Distance</span>
        {([1, 3, 5] as const).map((d) => (
          <Btn key={d} on={stress.distance === d} onClick={() => set({ distance: d })}>{d} m</Btn>
        ))}
        <Btn on={covered} onClick={() => setCovered(!covered)}>Cover</Btn>
        <Btn onClick={flash} title="Show for 3 seconds, then cover">Flash 3 s</Btn>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-[11px] font-bold uppercase text-stone-500 mr-1">Light</span>
        <Btn on={stress.haze === 'none'} onClick={() => set({ haze: 'none' })}>Clear</Btn>
        <Btn on={stress.haze === 'haze'} onClick={() => set({ haze: 'haze' })}>Haze</Btn>
        <Btn on={stress.haze === 'glare'} onClick={() => set({ haze: 'glare' })}>Glare</Btn>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-[11px] font-bold uppercase text-stone-500 mr-1">Eyes</span>
        {([['none', 'Normal'], ['grey', 'Grey'], ['deut', 'Red-green'], ['prot', 'Red-weak'], ['trit', 'Blue-yellow']] as const).map(([k, l]) => (
          <Btn key={k} on={stress.vision === k} onClick={() => set({ vision: k })}>{l}</Btn>
        ))}
        <Btn on={stress.squint} onClick={() => set({ squint: !stress.squint })}>Squint</Btn>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-[11px] font-bold uppercase text-stone-500 mr-1">View</span>
        <Btn on={stress.grid} onClick={() => set({ grid: !stress.grid })}>Grid</Btn>
        <Btn on={stress.first} onClick={() => set({ first: !stress.first })}>Show first 3</Btn>
        <Btn on={stress.rtl} onClick={() => set({ rtl: !stress.rtl })} title="Mirror the layout for Arabic (right to left)">Right-to-left</Btn>
        {showAlertToggle && <Btn on={stress.alert} onClick={() => set({ alert: !stress.alert })} className={stress.alert ? '!bg-[#E5391C] !border-[#E5391C]' : ''}>⚠ Alert arrives</Btn>}
        <Btn onClick={() => { setStress({ ...CALM, grid: stress.grid }); setCovered(false); }} title="Back to normal view">Reset view</Btn>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------ main */

type Tab = 'part' | 'palette' | 'scale' | 'checks';

export const Workshop: React.FC<{ teacher: boolean; onClose: () => void }> = ({ teacher, onClose }) => {
  const [doc, setDoc] = useState<Doc>(loadDoc);
  const [screen, setScreen] = useState<ScreenId>('wall');
  const [sel, setSel] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('part');
  const [stress, setStress] = useState<Stress>(CALM);
  const [covered, setCovered] = useState(false);
  const [snap, setSnap] = useState(true);
  const [clipped, setClipped] = useState<string[]>([]);
  const [refsOpen, setRefsOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(true);
  const exportRef = useRef<HTMLDivElement>(null);

  // history
  const past = useRef<string[]>([]);
  const future = useRef<string[]>([]);
  const last = useRef<{ key: string; t: number }>({ key: '', t: 0 });
  const docRef = useRef(doc);
  docRef.current = doc;
  const push = () => {
    past.current.push(JSON.stringify(docRef.current));
    if (past.current.length > 80) past.current.shift();
    future.current = [];
  };
  const edit = (key: string, fn: (d: Doc) => Doc) => {
    const now = Date.now();
    if (key === '' || key !== last.current.key || now - last.current.t > 900) push();
    last.current = { key, t: now };
    setDoc((d) => fn(d));
  };
  const undo = () => {
    const s = past.current.pop();
    if (!s) return;
    future.current.push(JSON.stringify(docRef.current));
    setDoc(JSON.parse(s));
  };
  const redo = () => {
    const s = future.current.pop();
    if (!s) return;
    past.current.push(JSON.stringify(docRef.current));
    setDoc(JSON.parse(s));
  };

  useEffect(() => saveDoc(doc), [doc]);

  const parts = doc.parts[screen];
  const setParts = (fn: (p: Part[]) => Part[], key = '') => edit(key, (d) => ({ ...d, parts: { ...d.parts, [screen]: fn(d.parts[screen]) } }));
  const selected = parts.find((p) => p.id === sel) || null;

  const addPart = (kind: Kind) => {
    const n = parts.length;
    const m = SCREENS[screen].margin;
    const p = makePart(kind, screen, { x: m + (n % 8) * 24, y: m + (n % 8) * 24 });
    setParts((ps) => [...ps, p]);
    setSel(p.id);
    setTab('part');
  };
  /** A plain, tidy starting stack (no style): students restyle and rearrange it. */
  const addAll = () => {
    const wall: Record<string, [number, number, number, number]> = {
      header: [48, 32, 1362, 72], clock: [1434, 32, 438, 72], called: [48, 128, 900, 200], wait: [972, 128, 900, 200],
      queue: [48, 352, 1100, 380], legend: [1172, 352, 700, 380], notice: [48, 756, 1824, 80], footer: [48, 860, 1824, 64],
    };
    const phoneL: Record<string, [number, number, number, number]> = {
      header: [16, 16, 358, 56], clock: [270, 16, 104, 56], called: [16, 88, 358, 130], wait: [16, 232, 358, 100],
      queue: [16, 346, 358, 260], legend: [16, 620, 358, 90], notice: [16, 724, 358, 56], footer: [16, 790, 358, 44],
    };
    const L = screen === 'wall' ? wall : phoneL;
    const made = (Object.keys(L) as Kind[]).map((k) => {
      const [x, y, w, h] = L[k];
      const small = screen === 'phone';
      return makePart(k, screen, { x, y, w, h, size: k === 'called' || k === 'wait' ? (small ? 30 : 56) : small ? 16 : 28, lh: 1.3 });
    });
    setParts((ps) => [...ps, ...made]);
  };
  const patch = (changes: Partial<Part>, key?: string) => {
    if (!selected) return;
    const id = selected.id;
    const k = key || Object.keys(changes)[0];
    setParts((ps) => ps.map((p) => {
      if (p.id !== id) return p;
      if (stress.alert && p.kind === 'notice') {
        const { text, ...style } = changes as Partial<Part> & { text?: string };
        const allowed: (keyof Part)[] = ['fg', 'bg', 'size', 'weight', 'border', 'borderW'];
        const alert = { ...(p.alert || {}) } as Record<string, unknown>;
        const rest: Partial<Part> = {};
        for (const [kk, vv] of Object.entries(style)) {
          if (allowed.includes(kk as keyof Part)) alert[kk] = vv;
          else (rest as Record<string, unknown>)[kk] = vv;
        }
        return { ...p, ...rest, alert, ...(text !== undefined ? { alertText: text } : {}) };
      }
      return { ...p, ...changes };
    }), `${id}:${k}`);
  };
  const del = () => { if (selected) { setParts((ps) => ps.filter((p) => p.id !== selected.id)); setSel(null); } };
  const dup = () => {
    if (!selected) return;
    const c = { ...selected, id: newId(), x: selected.x + 32, y: selected.y + 32 };
    setParts((ps) => [...ps, c]);
    setSel(c.id);
  };
  const front = (up: boolean) => {
    if (!selected) return;
    setParts((ps) => {
      const i = ps.findIndex((p) => p.id === selected.id);
      const j = up ? Math.min(ps.length - 1, i + 1) : Math.max(0, i - 1);
      const a = [...ps];
      [a[i], a[j]] = [a[j], a[i]];
      return a;
    });
  };
  const saveSwatch = (s: Swatch) => edit('', (d) => (d.swatches.some((q) => q.hex === s.hex) ? d : { ...d, swatches: [...d.swatches, s] }));
  const reset = () => {
    if (window.confirm('Start again from an empty screen and an empty palette? This clears your work in this browser.')) {
      push();
      setDoc(emptyDoc());
      setSel(null);
    }
  };

  // Delete key removes the selected part (when not typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if ((e.key === 'Delete' || e.key === 'Backspace') && selected) { e.preventDefault(); del(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onClipped = useCallback((ids: string[]) => setClipped((c) => (c.join() === ids.join() ? c : ids)), []);
  const ranks = computeRanks(doc, screen, parts, stress.alert);
  const download = async () => {
    if (!exportRef.current) return;
    try {
      await exportPng(exportRef.current, SCREENS[screen].w, SCREENS[screen].h, `waiting-room-${screen}.png`);
    } catch (e) {
      window.alert('Export failed: ' + (e as Error).message);
    }
  };

  const e = selected ? effective(selected, stress.alert) : null;
  const scale = typeScale(doc.scale.base, doc.scale.ratio);

  return (
    <div className="fixed inset-0 z-[60] bg-[#F5F3EF] flex flex-col text-stone-800" style={{ fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif" }}>
      {/* top bar */}
      <div className="h-14 flex items-center gap-3 px-4 bg-white border-b border-stone-200 flex-none">
        <button onClick={onClose} className="flex items-center gap-1.5 text-[14px] font-semibold text-stone-600 hover:text-stone-900 cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Course
        </button>
        <span className="w-2.5 h-2.5 rounded-full bg-[#E5391C]" />
        <div className="font-bold text-[16px]">Interface Workshop</div>
        <div className="text-[13px] text-stone-500 hidden md:block">Emergency room waiting display</div>
        <div className="flex-1" />
        <div className="flex items-center gap-1">
          {(Object.keys(SCREENS) as ScreenId[]).map((s) => (
            <Btn key={s} on={screen === s} onClick={() => { setScreen(s); setSel(null); }}>{SCREENS[s].label}</Btn>
          ))}
        </div>
        <Btn on={snap} onClick={() => setSnap(!snap)} title="Snap parts to the columns and an 8 px rhythm">Snap to grid</Btn>
        <Btn onClick={undo} aria-label="Undo"><Undo2 className="w-4 h-4" /></Btn>
        <Btn onClick={redo} aria-label="Redo"><Redo2 className="w-4 h-4" /></Btn>
        <Btn onClick={download}><Download className="w-4 h-4 inline mr-1" />Export PNG</Btn>
        <Btn onClick={reset}><RotateCcw className="w-4 h-4 inline mr-1" />Start over</Btn>
        {teacher && (
          <button onClick={() => setRefsOpen(true)} className="px-3 h-8 rounded-lg bg-[#E5391C] text-white text-[13px] font-bold cursor-pointer flex items-center gap-1.5">
            <Eye className="w-4 h-4" /> Reference designs
          </button>
        )}
      </div>

      <div className="flex-1 min-h-0 flex">
        {/* left: brief + parts */}
        <aside className="w-[250px] flex-none bg-white border-r border-stone-200 overflow-y-auto p-3 space-y-4">
          <div>
            <button onClick={() => setBriefOpen(!briefOpen)} className="text-[11px] font-bold uppercase tracking-wider text-stone-500 cursor-pointer">The brief {briefOpen ? '▾' : '▸'}</button>
            {briefOpen && (
              <div className="mt-1.5 text-[13px] leading-relaxed text-stone-700 space-y-1.5">
                <p>A wall screen in an emergency-room waiting area. Anxious people of all ages read it from <b>5 m</b> in about <b>3 s</b>, with glare.</p>
                <p>It shows who is called now, the wait, the queue with <b>triage levels</b>, and a notice. When an <b>alert</b> arrives it must be seen first.</p>
                <p>Tickets only: no names. Colours start empty: <b>choose your own</b>. There is no single right answer.</p>
              </div>
            )}
          </div>
          <Group title="Parts: click to add">
            <div className="grid grid-cols-1 gap-1">
              {KINDS.map((k) => (
                <button key={k} onClick={() => addPart(k)} className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-left cursor-pointer">
                  <Plus className="w-4 h-4 text-[#E5391C] flex-none" />
                  <span>
                    <span className="block text-[13px] font-semibold leading-tight">{KIND_INFO[k].label}</span>
                    <span className="block text-[11px] text-stone-500 leading-tight">{KIND_INFO[k].hint}</span>
                  </span>
                </button>
              ))}
            </div>
            <Btn onClick={addAll} className="w-full mt-1">Add the 8 main parts</Btn>
          </Group>
          <p className="text-[12px] text-stone-500">Drag a part to move it; drag its blue corner to resize. Delete removes it. Your work is saved in this browser.</p>
        </aside>

        {/* centre */}
        <main className="flex-1 min-w-0 flex flex-col">
          <div className="flex-1 min-h-0">
            <Stage
              doc={doc}
              screen={screen}
              parts={parts}
              stress={stress}
              selectedId={sel}
              onSelect={(id) => { setSel(id); if (id) setTab('part'); }}
              onChange={(ps) => setParts(() => ps, '__drag')}
              onDragStart={push}
              snap={snap}
              covered={covered}
              ranks={ranks}
              exportRef={exportRef}
              clipped={onClipped}
            />
          </div>
          <StressBar stress={stress} setStress={setStress} covered={covered} setCovered={setCovered} />
        </main>

        {/* right: inspector */}
        <aside className="w-[340px] flex-none bg-white border-l border-stone-200 flex flex-col">
          <div className="flex border-b border-stone-200 flex-none">
            {([['part', 'Part'], ['palette', 'Colours'], ['scale', 'Type & space'], ['checks', 'Checks']] as [Tab, string][]).map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`flex-1 h-10 text-[13px] font-bold cursor-pointer border-b-2 ${tab === k ? 'border-[#E5391C] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-800'}`}>
                {l}
                {k === 'checks' && clipped.length > 0 ? ' ⚠' : ''}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {tab === 'part' && (
              !selected || !e ? (
                <p className="text-[13px] text-stone-500">Click a part on the screen, or add one from the left, to style it here.</p>
              ) : (
                <>
                  <div className="flex items-center gap-1.5">
                    <div className="font-bold text-[15px] flex-1">{KIND_INFO[selected.kind].label}</div>
                    <Btn onClick={() => front(false)} title="Send backward">↓</Btn>
                    <Btn onClick={() => front(true)} title="Bring forward">↑</Btn>
                    <Btn onClick={dup} title="Duplicate"><Copy className="w-4 h-4" /></Btn>
                    <Btn onClick={del} title="Delete"><Trash2 className="w-4 h-4" /></Btn>
                  </div>
                  {stress.alert && selected.kind === 'notice' && (
                    <div className="text-[12px] bg-red-50 border border-red-200 text-red-800 rounded-lg p-2">You are editing the <b>ALERT</b> look of this banner. Switch “Alert arrives” off to edit the normal look.</div>
                  )}
                  {selected.kind !== 'box' && selected.kind !== 'legend' && (
                    <Group title={selected.kind === 'queue' ? 'Rows: ticket | level 1-5 | wait' : 'Text'}>
                      <textarea value={e.text} onChange={(ev) => patch({ text: ev.target.value }, 'text')} rows={selected.kind === 'queue' ? 6 : 3} className="w-full p-2 border border-stone-300 rounded-lg text-[14px] font-mono" />
                      {selected.kind === 'notice' && !stress.alert && (
                        <>
                          <div className="text-[11px] font-bold uppercase text-stone-500">Alert text</div>
                          <textarea value={selected.alertText || ''} onChange={(ev) => patch({ alertText: ev.target.value }, 'alertText')} rows={2} className="w-full p-2 border border-stone-300 rounded-lg text-[14px]" />
                        </>
                      )}
                    </Group>
                  )}
                  {(selected.kind === 'queue' || selected.kind === 'legend') && (
                    <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                      <input type="checkbox" checked={selected.levelWord} onChange={(ev) => patch({ levelWord: ev.target.checked })} className="w-4 h-4" />
                      Show the level as a word (not only a colour)
                    </label>
                  )}
                  <Group title="Position and size (px)">
                    <div className="grid grid-cols-4 gap-1.5">
                      <Num label="X" value={selected.x} onChange={(v) => patch({ x: v })} />
                      <Num label="Y" value={selected.y} onChange={(v) => patch({ y: v })} />
                      <Num label="W" value={selected.w} min={20} onChange={(v) => patch({ w: v })} />
                      <Num label="H" value={selected.h} min={20} onChange={(v) => patch({ h: v })} />
                    </div>
                  </Group>
                  {selected.kind !== 'box' && (
                    <Group title="Type">
                      <div className="flex items-end gap-1.5">
                        <Num label="Size (px)" value={e.size} min={8} onChange={(v) => patch({ size: v })} />
                        <Btn onClick={() => patch({ size: Math.max(8, e.size - 2) }, 'size')}>−</Btn>
                        <Btn onClick={() => patch({ size: e.size + 2 }, 'size')}>+</Btn>
                      </div>
                      <div className="flex flex-wrap gap-1 items-center">
                        <span className="text-[11px] text-stone-500">Your scale:</span>
                        {scale.map((s) => <Btn key={s} on={e.size === s} onClick={() => patch({ size: s })}>{s}</Btn>)}
                      </div>
                      <div className="flex flex-wrap gap-1 items-center">
                        <span className="text-[11px] text-stone-500 w-12">Weight</span>
                        {[400, 500, 600, 700, 800].map((w) => <Btn key={w} on={e.weight === w} onClick={() => patch({ weight: w })}>{w}</Btn>)}
                      </div>
                      <div className="flex flex-wrap gap-1 items-center">
                        <span className="text-[11px] text-stone-500 w-12">Line</span>
                        {[1, 1.2, 1.4, 1.6].map((l) => <Btn key={l} on={selected.lh === l} onClick={() => patch({ lh: l })}>{l}</Btn>)}
                      </div>
                      <div className="flex gap-1 items-center">
                        <span className="text-[11px] text-stone-500 w-12">Align</span>
                        {(['left', 'center', 'right'] as const).map((a) => <Btn key={a} on={selected.align === a} onClick={() => patch({ align: a })}>{a}</Btn>)}
                      </div>
                    </Group>
                  )}
                  <Group title="Space">
                    <div className="flex flex-wrap gap-1 items-center">
                      <span className="text-[11px] text-stone-500 w-12">Padding</span>
                      {[0, ...SPACING_SCALE].map((s) => <Btn key={s} on={selected.pad === s} onClick={() => patch({ pad: s })}>{s}</Btn>)}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <Num label="Padding (free)" value={selected.pad} onChange={(v) => patch({ pad: v })} />
                      <Num label="Corner radius" value={selected.radius} onChange={(v) => patch({ radius: v })} />
                    </div>
                  </Group>
                  <Group title="Colour">
                    <ColourField label="Text" value={e.fg} swatches={doc.swatches} onPick={(h) => patch({ fg: h || '#000000' })} onSave={saveSwatch} />
                    <ColourField label="Fill" value={e.bg} swatches={doc.swatches} allowNone onPick={(h) => patch({ bg: h })} onSave={saveSwatch} />
                    <ColourField label="Border" value={e.border} swatches={doc.swatches} allowNone onPick={(h) => patch({ border: h, borderW: h && !e.borderW ? 3 : e.borderW })} onSave={saveSwatch} />
                    <div className="flex flex-wrap gap-1 items-center">
                      <span className="text-[11px] text-stone-500 w-12">Border</span>
                      {[0, 2, 4, 6, 8].map((b) => <Btn key={b} on={e.borderW === b} onClick={() => patch({ borderW: b })}>{b}</Btn>)}
                    </div>
                  </Group>
                </>
              )
            )}

            {tab === 'palette' && (
              <PalettePanel doc={doc} screen={screen} edit={edit} onSave={saveSwatch} />
            )}

            {tab === 'scale' && (
              <>
                <Group title="Type scale">
                  <p className="text-[12px] text-stone-500">Pick a base size and a ratio: each step multiplies the last. The five sizes appear as buttons in the Part tab.</p>
                  <div className="flex gap-1 items-center flex-wrap">
                    <span className="text-[11px] text-stone-500 w-12">Base</span>
                    {[20, 24, 28, 32, 40].map((b) => <Btn key={b} on={doc.scale.base === b} onClick={() => edit('scale', (d) => ({ ...d, scale: { ...d.scale, base: b } }))}>{b}</Btn>)}
                  </div>
                  <div className="flex gap-1 items-center flex-wrap">
                    <span className="text-[11px] text-stone-500 w-12">Ratio</span>
                    {RATIOS.map((r) => <Btn key={r} on={doc.scale.ratio === r} onClick={() => edit('scale', (d) => ({ ...d, scale: { ...d.scale, ratio: r } }))}>{r}</Btn>)}
                  </div>
                  <div className="space-y-0.5 pt-1">
                    {[...scale].reverse().map((s, i) => (
                      <div key={s} className="flex items-baseline gap-3 border-b border-stone-100 pb-0.5">
                        <span className="w-12 text-[12px] text-stone-500 tabular-nums">{s}px</span>
                        <span style={{ fontSize: Math.min(s, 56), lineHeight: 1.2, fontWeight: i < 2 ? 700 : 400 }}>Ticket A-27</span>
                      </div>
                    ))}
                  </div>
                </Group>
                <Group title="Spacing scale">
                  <p className="text-[12px] text-stone-500">Use these steps for padding and gaps: small inside things, bigger between things.</p>
                  <div className="space-y-1">
                    {SPACING_SCALE.map((s) => (
                      <div key={s} className="flex items-center gap-2 text-[12px]"><span className="w-8 tabular-nums text-stone-500">{s}</span><span className="h-3 bg-[#E5391C]/70 rounded" style={{ width: s * 4 }} /></div>
                    ))}
                  </div>
                </Group>
                <Group title="Grid">
                  <p className="text-[12px] text-stone-500">
                    {screen === 'wall' ? '12 columns, 24 px gutter, 48 px margin.' : '4 columns, 12 px gutter, 16 px margin.'} Turn on “Grid” under the screen to see it. Snap keeps parts on the columns.
                  </p>
                </Group>
              </>
            )}

            {tab === 'checks' && <Checks doc={doc} screen={screen} parts={parts} clipped={clipped} onSelect={(id) => { setSel(id); setTab('part'); }} />}
          </div>
        </aside>
      </div>

      {refsOpen && <References onClose={() => setRefsOpen(false)} />}
    </div>
  );
};

/* ------------------------------------------------------------ palette panel */

const PalettePanel: React.FC<{ doc: Doc; screen: ScreenId; edit: (k: string, f: (d: Doc) => Doc) => void; onSave: (s: Swatch) => void }> = ({ doc, screen, edit, onSave }) => {
  const [hex, setHex] = useState('#3b82f6');
  const [name, setName] = useState('');
  return (
    <>
      <Group title="Screen colour">
        <ColourField label="Background" value={doc.canvasBg[screen]} swatches={doc.swatches} onPick={(h) => edit('canvas', (d) => ({ ...d, canvasBg: { ...d.canvasBg, [screen]: h || '#ffffff' } }))} onSave={onSave} />
      </Group>
      <Group title="Triage level colours">
        <p className="text-[12px] text-stone-500">Level 1 is the most urgent. Used by the dots in the queue and the legend.</p>
        {doc.levelColors.map((c, i) => (
          <ColourField key={i} label={['1 Immediate', '2 Very urgent', '3 Urgent', '4 Standard', '5 Non-urgent'][i]} value={c} swatches={doc.swatches} onPick={(h) => edit('lvl' + i, (d) => ({ ...d, levelColors: d.levelColors.map((x, j) => (j === i ? h || x : x)) }))} onSave={onSave} />
        ))}
      </Group>
      <Group title="Your palette">
        {doc.swatches.length === 0 && <p className="text-[12px] text-stone-500">Empty. Build it here, or save colours as you pick them in the Part tab.</p>}
        {doc.swatches.map((s) => (
          <div key={s.id} className="flex items-center gap-2">
            <span className="w-8 h-8 rounded border border-stone-300 flex-none" style={{ background: s.hex }} />
            <input value={s.name} onChange={(ev) => edit('sn' + s.id, (d) => ({ ...d, swatches: d.swatches.map((q) => (q.id === s.id ? { ...q, name: ev.target.value } : q)) }))} className="flex-1 min-w-0 h-8 px-2 border border-stone-300 rounded text-[13px]" />
            <span className="font-mono text-[11px] text-stone-500">{s.hex.toUpperCase()}</span>
            <button onClick={() => edit('', (d) => ({ ...d, swatches: d.swatches.filter((q) => q.id !== s.id) }))} aria-label="Remove colour" className="text-stone-400 hover:text-red-600 cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
        ))}
        <div className="border border-stone-200 rounded-xl p-2.5 space-y-2 mt-1">
          <ColourPicker value={hex} onChange={setHex} />
          <div className="flex gap-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="flex-1 h-9 px-2 border border-stone-300 rounded text-[13px]" />
            <Btn onClick={() => { onSave({ id: newId('c'), name: name.trim() || hex.toUpperCase(), hex }); setName(''); }}>Add to palette</Btn>
          </div>
        </div>
      </Group>
    </>
  );
};

/* ------------------------------------------------------------ teacher: reference designs */

const References: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [i, setI] = useState(0);
  const [screen, setScreen] = useState<ScreenId>('wall');
  const [stress, setStress] = useState<Stress>(CALM);
  const [covered, setCovered] = useState(false);
  const [notes, setNotes] = useState(true);
  const ref = REFERENCES[i];
  const parts = ref.doc.parts[screen];
  const numbered = ref.notes.filter((n) => parts.some((p) => p.id === n.partId)).map((n, k) => ({ ...n, n: k + 1 }));
  const ranks = computeRanks(ref.doc, screen, parts, stress.alert);
  return (
    <div className="absolute inset-0 z-[70] bg-[#F5F3EF] flex flex-col">
      <div className="h-14 flex items-center gap-3 px-4 bg-white border-b border-stone-200 flex-none">
        <button onClick={onClose} className="flex items-center gap-1.5 text-[14px] font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back to workshop</button>
        <div className="font-bold text-[16px]">Reference designs</div>
        <div className="text-[13px] text-stone-500 hidden md:block">Three valid answers to the same brief. There is no single perfect one.</div>
        <div className="flex-1" />
        {REFERENCES.map((r, k) => <Btn key={r.id} on={i === k} onClick={() => setI(k)}>{r.name}</Btn>)}
        <span className="w-3" />
        {(Object.keys(SCREENS) as ScreenId[]).map((s) => <Btn key={s} on={screen === s} onClick={() => setScreen(s)}>{s === 'wall' ? 'Wall' : 'Phone'}</Btn>)}
        <Btn on={notes} onClick={() => setNotes(!notes)}>Annotations</Btn>
      </div>
      <div className="flex-1 min-h-0 flex">
        <main className="flex-1 min-w-0 flex flex-col">
          <div className="flex-1 min-h-0">
            <Stage doc={ref.doc} screen={screen} parts={parts} stress={stress} covered={covered} ranks={ranks} notes={notes ? numbered : undefined} />
          </div>
          <StressBar stress={stress} setStress={setStress} covered={covered} setCovered={setCovered} />
        </main>
        <aside className="w-[360px] flex-none bg-white border-l border-stone-200 overflow-y-auto p-4 space-y-4">
          <div>
            <h3 className="font-bold text-[17px]">{ref.name}</h3>
            <p className="text-[14px] text-stone-600 mt-1">{ref.idea}</p>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase text-stone-500 mb-1">Palette</div>
            <div className="flex flex-wrap gap-2">
              {ref.doc.swatches.map((s) => (
                <div key={s.id} className="flex items-center gap-1.5 text-[12px]"><span className="w-5 h-5 rounded border border-stone-300" style={{ background: s.hex }} />{s.name} <span className="font-mono text-stone-400">{s.hex}</span></div>
              ))}
            </div>
            <div className="flex gap-1.5 mt-2 items-center text-[12px] text-stone-500">Levels: {ref.doc.levelColors.map((c, k) => <span key={k} className="w-5 h-5 rounded-full border border-stone-300" style={{ background: c }} />)}</div>
            <div className="text-[12px] text-stone-500 mt-1">Type scale: base {ref.doc.scale.base}, ratio {ref.doc.scale.ratio}</div>
          </div>
          {screen === 'phone' && <p className="text-[12px] text-stone-500">Phone version: one column on a 4-column grid. The notes below describe the wall screen.</p>}
          <ol className="space-y-2.5">
            {numbered.map((n) => (
              <li key={n.partId} className="flex gap-2.5 text-[14px] leading-snug">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-[12px] font-bold flex items-center justify-center flex-none">{n.n}</span>
                <span>{n.text}</span>
              </li>
            ))}
          </ol>
          <p className="text-[12px] text-stone-400">Try the stress tests under the screen: distance, haze, glare, colour-blind views, squint, right-to-left, and “Alert arrives”.</p>
        </aside>
      </div>
    </div>
  );
};
