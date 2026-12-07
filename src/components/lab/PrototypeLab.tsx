import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronRight, Copy, Download, Eye, FlaskConical, Play as PlayIcon, Plus, Redo2, RotateCcw, Trash2, Undo2 } from 'lucide-react';
import { exportPng } from '../workshop/exportPng';
import { Canvas } from './Canvas';
import { Checks } from './Checks';
import { FlowMap } from './FlowMap';
import { PartInspector, TokensPanel } from './Inspector';
import { FidelitySwitch, Play } from './Play';
import { RefViewer } from './RefViewer';
import { Sheet, sheetSize } from './Sheet';
import {
  Doc, FORMATS, Fidelity, FormatId, Frame, KINDS, KIND_INFO, MAX_FRAMES, Kind, Override, Part, Run, STATES, STATE_HINT, StateId, Tokens,
  emptyDoc, hasState, loadDoc, makeFrame, makePart, saveDoc, uid,
} from './model';
import { Btn, FONT, Group, Select } from './ui';

type Tab = 'part' | 'tokens' | 'checks';

export const PrototypeLab: React.FC<{ teacher: boolean; onClose: () => void }> = ({ teacher, onClose }) => {
  const [doc, setDoc] = useState<Doc>(loadDoc);
  const [frameId, setFrameId] = useState<string>(() => doc.frames[0].id);
  const [state, setState] = useState<StateId>('ready');
  const [fid, setFid] = useState<Fidelity>('low');
  const [sel, setSel] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('part');
  const [snap, setSnap] = useState(true);
  const [grid, setGrid] = useState(false);
  const [showHot, setShowHot] = useState(true);
  const [play, setPlay] = useState<null | { test: boolean }>(null);
  const [refsOpen, setRefsOpen] = useState(false);
  const [packsOpen, setPacksOpen] = useState(true);
  const [job, setJob] = useState<{ only: string | null } | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // history (same approach as the Interface Workshop)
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

  const frame: Frame = doc.frames.find((f) => f.id === frameId) || doc.frames[0];
  useEffect(() => {
    if (frame.id !== frameId) setFrameId(frame.id);
    if (!hasState(frame, state)) setState('ready');
  });
  const parts = frame.parts;
  const selected = parts.find((p) => p.id === sel) || null;

  const setParts = (fn: (p: Part[]) => Part[], key = '') =>
    edit(key, (d) => ({ ...d, frames: d.frames.map((f) => (f.id === frame.id ? { ...f, parts: fn(f.parts) } : f)) }));

  const addPart = (kind: Kind) => {
    const n = parts.length % 8;
    const step = doc.format === 'wall' ? 48 : 20;
    const m = doc.format === 'wall' ? 48 : 16;
    const p = makePart(kind, doc.format, { x: m + n * step, y: m + n * step });
    setParts((ps) => [...ps, p]);
    setSel(p.id);
    setTab('part');
  };
  const patch = (changes: Partial<Part>, key?: string) => {
    if (!selected) return;
    const id = selected.id;
    setParts((ps) => ps.map((p) => (p.id === id ? { ...p, ...changes } : p)), `${id}:${key || Object.keys(changes)[0]}`);
  };
  const setOverride = (partId: string, o: Override) => {
    if (state === 'ready') return;
    edit(`ov:${frame.id}:${state}:${partId}:${Object.keys(o)[0]}`, (d) => ({
      ...d,
      frames: d.frames.map((f) => (f.id === frame.id ? { ...f, states: { ...f.states, [state]: { ...(f.states[state] || {}), [partId]: { ...(f.states[state]?.[partId] || {}), ...o } } } } : f)),
    }));
  };
  const del = () => { if (selected) { setParts((ps) => ps.filter((p) => p.id !== selected.id)); setSel(null); } };
  const dup = () => {
    if (!selected) return;
    const c = { ...selected, id: uid(), x: selected.x + 24, y: selected.y + 24 };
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

  /* frames */
  const addFrame = () => {
    if (doc.frames.length >= MAX_FRAMES) return;
    const f = makeFrame(`Screen ${doc.frames.length + 1}`);
    edit('', (d) => ({ ...d, frames: [...d.frames, f] }));
    setFrameId(f.id);
    setSel(null);
  };
  const renameFrame = (name: string) => edit(`name:${frame.id}`, (d) => ({ ...d, frames: d.frames.map((f) => (f.id === frame.id ? { ...f, name } : f)) }));
  const dupFrame = () => {
    if (doc.frames.length >= MAX_FRAMES) return;
    const map: Record<string, string> = {};
    const ps = frame.parts.map((p) => { const id = uid(); map[p.id] = id; return { ...p, id }; });
    const states: Frame['states'] = {};
    (Object.keys(frame.states) as StateId[]).forEach((s) => {
      const o = frame.states[s] || {};
      states[s] = Object.fromEntries(Object.entries(o).map(([k, v]) => [map[k] || k, { ...v }]));
    });
    const f: Frame = { id: uid('f'), name: `${frame.name} copy`, parts: ps, states };
    edit('', (d) => {
      const i = d.frames.findIndex((q) => q.id === frame.id);
      const a = [...d.frames];
      a.splice(i + 1, 0, f);
      return { ...d, frames: a };
    });
    setFrameId(f.id);
    setSel(null);
  };
  const delFrame = () => {
    if (doc.frames.length <= 1) return;
    if (!window.confirm(`Delete the frame "${frame.name}"? Links to it are removed. You can undo this.`)) return;
    const gone = frame.id;
    const rest = doc.frames.filter((f) => f.id !== gone);
    edit('', (d) => ({ ...d, frames: d.frames.filter((f) => f.id !== gone).map((f) => ({ ...f, parts: f.parts.map((p) => (p.to === gone ? { ...p, to: '' } : p)) })) }));
    setFrameId(rest[0].id);
    setSel(null);
  };
  const moveFrame = (dir: -1 | 1) => edit('', (d) => {
    const i = d.frames.findIndex((f) => f.id === frame.id);
    const j = i + dir;
    if (j < 0 || j >= d.frames.length) return d;
    const a = [...d.frames];
    [a[i], a[j]] = [a[j], a[i]];
    return { ...d, frames: a };
  });
  const addState = (s: StateId) => {
    edit('', (d) => ({ ...d, frames: d.frames.map((f) => (f.id === frame.id ? { ...f, states: { ...f.states, [s]: f.states[s] || {} } } : f)) }));
    setState(s);
  };
  const removeState = () => {
    if (state === 'ready') return;
    const s = state;
    edit('', (d) => ({ ...d, frames: d.frames.map((f) => { if (f.id !== frame.id) return f; const st = { ...f.states }; delete st[s]; return { ...f, states: st }; }) }));
    setState('ready');
  };

  const setFormat = (f: FormatId) => {
    if (f === doc.format) return;
    if (doc.frames.some((q) => q.parts.length) && !window.confirm('Change the format? Parts keep their positions, so you may need to move them. You can undo this.')) return;
    edit('', (d) => ({ ...d, format: f, cols: f === 'phone' ? 4 : 12 }));
  };
  const setTokens = (key: string, fn: (t: Tokens) => Tokens) => edit('tok:' + key, (d) => ({ ...d, tokens: fn(d.tokens) }));
  const reset = () => {
    if (window.confirm('Start over with an empty prototype and empty tokens? This clears your work in this browser.')) {
      push();
      setDoc(emptyDoc(doc.format));
      setFrameId('');
      setSel(null);
      setState('ready');
    }
  };

  // runs and the task are not part of the undo history
  const addRun = (r: Run) => setDoc((d) => ({ ...d, runs: [...d.runs, r].slice(-10) }));
  const setTask = (task: string) => setDoc((d) => ({ ...d, task }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (play || refsOpen) return;
      if ((e.key === 'Delete' || e.key === 'Backspace') && selected) { e.preventDefault(); del(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // export: draw the off-screen sheet, then download it
  useEffect(() => {
    if (!job) return;
    let cancelled = false;
    const t = window.setTimeout(async () => {
      try {
        const z = sheetSize(doc, job.only);
        if (sheetRef.current && !cancelled) {
          const slug = (job.only ? frame.name : 'all-frames').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'frame';
          await exportPng(sheetRef.current, z.w, z.h, `prototype-${fid}-${slug}.png`);
        }
      } catch (e) {
        window.alert('Export failed: ' + (e as Error).message);
      }
      if (!cancelled) setJob(null);
    }, 80);
    return () => { cancelled = true; window.clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [job]);

  const gotoPart = (fId: string, pId: string) => { setFrameId(fId); setSel(pId); setTab('part'); };
  const setPack = (k: 'structure' | 'interaction' | 'iface', v: string) => edit('pack' + k, (d) => ({ ...d, packs: { ...d.packs, [k]: v } }));
  const addable = STATES.filter((s) => !hasState(frame, s));
  const fi = doc.frames.findIndex((f) => f.id === frame.id);

  return (
    <div className="fixed inset-0 z-[60] bg-[#F5F3EF] flex flex-col text-stone-800" style={{ fontFamily: FONT }} data-testid="lab">
      {/* top bar */}
      <div className="h-14 flex items-center gap-2 px-4 bg-white border-b border-stone-200 flex-none overflow-x-auto">
        <button onClick={onClose} className="flex items-center gap-1.5 text-[14px] font-semibold text-stone-600 hover:text-stone-900 cursor-pointer flex-none">
          <ArrowLeft className="w-4 h-4" /> Course
        </button>
        <FlaskConical className="w-4 h-4 text-[#E5391C] flex-none" />
        <div className="font-bold text-[16px] flex-none whitespace-nowrap">Prototype Lab</div>
        <div className="flex-1 min-w-2" />
        <div className="flex items-center gap-1 flex-none" role="group" aria-label="Format">
          {(Object.keys(FORMATS) as FormatId[]).map((f) => <Btn key={f} on={doc.format === f} onClick={() => setFormat(f)}>{FORMATS[f].label}</Btn>)}
        </div>
        <Btn on={snap} onClick={() => setSnap(!snap)} title="Snap parts to the columns and an 8 px rhythm" className="flex-none">Snap</Btn>
        <Btn onClick={undo} aria-label="Undo" className="flex-none"><Undo2 className="w-4 h-4" /></Btn>
        <Btn onClick={redo} aria-label="Redo" className="flex-none"><Redo2 className="w-4 h-4" /></Btn>
        <button onClick={() => setPlay({ test: false })} className="px-3 h-8 rounded-lg bg-[#E5391C] text-white text-[13px] font-bold cursor-pointer flex items-center gap-1.5 flex-none"><PlayIcon className="w-4 h-4" /> Play</button>
        <Btn onClick={() => setPlay({ test: true })} className="flex-none">Test mode</Btn>
        <Btn onClick={() => setJob({ only: null })} disabled={!!job} className="flex-none"><Download className="w-4 h-4 inline mr-1" />Export PNG</Btn>
        <Btn onClick={() => setJob({ only: frame.id })} disabled={!!job} className="flex-none">Export this frame</Btn>
        <Btn onClick={async () => { const m = await import('./exportHtml'); m.downloadHtml(doc, fid, 'My prototype'); }} title="One HTML file with the whole clickable prototype (all three levels): double-click it to run it, send it to anyone" className="flex-none"><Download className="w-4 h-4 inline mr-1" />Export HTML app</Btn>
        <Btn onClick={reset} className="flex-none"><RotateCcw className="w-4 h-4 inline mr-1" />Start over</Btn>
        {teacher && (
          <button onClick={() => setRefsOpen(true)} className="px-3 h-8 rounded-lg bg-[#222] text-white text-[13px] font-bold cursor-pointer flex items-center gap-1.5 flex-none whitespace-nowrap">
            <Eye className="w-4 h-4" /> Reference prototypes
          </button>
        )}
      </div>

      <div className="flex-1 min-h-0 flex">
        {/* left: frames + parts */}
        <aside className="w-[240px] flex-none bg-white border-r border-stone-200 overflow-y-auto p-3 space-y-4">
          <Group title={`Frames (${doc.frames.length} of ${MAX_FRAMES})`}>
            <div className="space-y-1" data-testid="frames">
              {doc.frames.map((f, i) => (
                f.id === frame.id ? (
                  <div key={f.id} className="border-2 border-[#222] rounded-lg p-1.5 space-y-1.5">
                    <input value={f.name} onChange={(e) => renameFrame(e.target.value)} aria-label="Frame name" className="w-full h-8 px-2 border border-stone-300 rounded text-[13px] font-semibold" />
                    <div className="flex gap-1">
                      <Btn onClick={() => moveFrame(-1)} disabled={i === 0} title="Move earlier" className="!px-2">↑</Btn>
                      <Btn onClick={() => moveFrame(1)} disabled={i === doc.frames.length - 1} title="Move later" className="!px-2">↓</Btn>
                      <Btn onClick={dupFrame} disabled={doc.frames.length >= MAX_FRAMES} title="Duplicate frame" className="!px-2"><Copy className="w-4 h-4" /></Btn>
                      <Btn onClick={delFrame} disabled={doc.frames.length <= 1} title="Delete frame" className="!px-2"><Trash2 className="w-4 h-4" /></Btn>
                    </div>
                  </div>
                ) : (
                  <button key={f.id} onClick={() => { setFrameId(f.id); setSel(null); }} className="w-full text-left px-2 h-9 rounded-lg border border-stone-200 text-[13px] font-semibold hover:bg-stone-50 cursor-pointer truncate"><span className="text-stone-400 mr-1.5">{i + 1}</span>{f.name}</button>
                )
              ))}
            </div>
            <Btn onClick={addFrame} disabled={doc.frames.length >= MAX_FRAMES} className="w-full"><Plus className="w-4 h-4 inline mr-1" />Add frame</Btn>
          </Group>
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
              <button onClick={() => addPart('area')} className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-dashed border-teal-600 hover:bg-teal-50 text-left cursor-pointer">
                <Plus className="w-4 h-4 text-teal-700 flex-none" />
                <span>
                  <span className="block text-[13px] font-semibold leading-tight">Hotspot area</span>
                  <span className="block text-[11px] text-stone-500 leading-tight">Invisible, reacts to a click</span>
                </span>
              </button>
            </div>
          </Group>
          <p className="text-[12px] text-stone-500">Drag a part to move it; drag its blue corner to resize. Delete removes it. Work is saved in this browser. A clickable prototype tests flow and behaviour, not looks.</p>
        </aside>

        {/* centre */}
        <main className="flex-1 min-w-0 flex flex-col">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-3 py-2 bg-white border-b border-stone-200 flex-none">
            <FidelitySwitch fid={fid} setFid={setFid} />
            <div className="flex items-center gap-1 flex-wrap" role="group" aria-label="State">
              <span className="text-[11px] font-bold uppercase text-stone-500 mr-1">State</span>
              {STATES.filter((s) => hasState(frame, s)).map((s) => <Btn key={s} on={state === s} onClick={() => setState(s)}>{STATE_HINT[s].replace(' (the base look)', '')}</Btn>)}
              {addable.length > 0 && (
                <Select value="" onChange={(v) => v && addState(v as StateId)} label="Add a state" options={[['', '+ Add a state'], ...addable.map((s) => [s, STATE_HINT[s]] as [string, string])]} className="!h-8" />
              )}
              {state !== 'ready' && <Btn onClick={removeState} title="Remove this state variant"><Trash2 className="w-4 h-4" /></Btn>}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-bold uppercase text-stone-500 mr-1">Grid</span>
              <Btn on={grid && doc.cols === 4} onClick={() => { if (grid && doc.cols === 4) setGrid(false); else { setGrid(true); edit('', (d) => ({ ...d, cols: 4 })); } }}>4 col</Btn>
              <Btn on={grid && doc.cols === 12} onClick={() => { if (grid && doc.cols === 12) setGrid(false); else { setGrid(true); edit('', (d) => ({ ...d, cols: 12 })); } }}>12 col</Btn>
              <Btn on={showHot} onClick={() => setShowHot(!showHot)} title="Show hotspots as coloured outlines">Hotspots</Btn>
            </div>
          </div>
          <div className="flex-1 min-h-0 relative">
            <Canvas
              doc={doc}
              frame={frame}
              state={state}
              fid={fid}
              selectedId={sel}
              onSelect={(id) => { setSel(id); if (id) setTab('part'); }}
              onChange={(ps) => setParts(() => ps, '__drag')}
              onDragStart={push}
              snap={snap}
              grid={grid}
              showHot={showHot}
            />
            {parts.length === 0 && (
              <div className="absolute left-1/2 -translate-x-1/2 bottom-4 bg-white/95 rounded-lg px-4 py-2 text-[14px] text-stone-700 shadow pointer-events-none">
                Empty frame. Add a part from the left (Button, Text, Input box...), then link a button to another frame.
              </div>
            )}
          </div>
          {/* bottom: flow map and the three packs */}
          <div className="flex-none bg-white border-t border-stone-200 flex">
            <div className="w-[440px] flex-none p-2 border-r border-stone-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">Flow map: frames and links</div>
              <div style={{ height: 130 }}><FlowMap doc={doc} currentId={frame.id} onSelect={(id) => { setFrameId(id); setSel(null); }} /></div>
            </div>
            <div className="flex-1 min-w-0 p-2">
              <button onClick={() => setPacksOpen(!packsOpen)} className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-stone-500 cursor-pointer mb-1" aria-expanded={packsOpen}>
                {packsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />} My three packs
              </button>
              {packsOpen && (
                <div className="grid grid-cols-3 gap-2" data-testid="packs">
                  {([
                    ['structure', 'Structure Pack (screens)', 'Which screens exist, and what are they called? Use the groups and labels from your Structure Pack.'],
                    ['interaction', 'Interaction Pack (flow and states)', 'What happens when people act? Write the steps of your flow and the states you need.'],
                    ['iface', 'Interface Pack (tokens)', 'How does it look and read? Summarise your type scale, spacing and palette roles.'],
                  ] as const).map(([k, title, hint]) => (
                    <label key={k} className="block">
                      <span className="block text-[12px] font-semibold text-stone-600">{title}</span>
                      <textarea value={doc.packs[k]} onChange={(e) => setPack(k, e.target.value)} placeholder={hint} rows={5} className="w-full p-1.5 border border-stone-300 rounded-lg text-[12px] leading-snug resize-none" />
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>

        {/* right: inspector */}
        <aside className="w-[340px] flex-none bg-white border-l border-stone-200 flex flex-col">
          <div className="flex border-b border-stone-200 flex-none">
            {([['part', 'Part'], ['tokens', 'Tokens'], ['checks', 'Checks']] as [Tab, string][]).map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`flex-1 h-10 text-[13px] font-bold cursor-pointer border-b-2 ${tab === k ? 'border-[#E5391C] text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-800'}`}>{l}</button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {tab === 'part' && <PartInspector doc={doc} frame={frame} state={state} part={selected} patch={patch} setOverride={setOverride} onDup={dup} onDel={del} onFront={front} />}
            {tab === 'tokens' && <TokensPanel tokens={doc.tokens} edit={setTokens} />}
            {tab === 'checks' && <Checks doc={doc} fid={fid} setWanted={(s) => edit('', (d) => ({ ...d, wantedStates: s }))} onSelect={gotoPart} />}
          </div>
          <div className="flex-none border-t border-stone-200 px-3 py-1.5 text-[12px] text-stone-500">Frame {fi + 1} of {doc.frames.length} · {doc.format === 'phone' ? 'Phone' : 'Wall'} · {fid.toUpperCase()}</div>
        </aside>
      </div>

      {/* off-screen sheet for the PNG export */}
      {job && (
        <div style={{ position: 'fixed', left: -100000, top: 0, pointerEvents: 'none' }} aria-hidden>
          <Sheet doc={doc} fid={fid} only={job.only} sheetRef={sheetRef} />
        </div>
      )}

      {play && <Play key={String(play.test)} doc={doc} fid={fid} setFid={setFid} onBack={() => setPlay(null)} backLabel="Back to editing" startFrameId={doc.frames[0].id} test={{ task: doc.task, setTask, runs: doc.runs, addRun, open: play.test }} title={play.test ? 'Test mode' : 'Play'} />}
      {teacher && refsOpen && <RefViewer onClose={() => setRefsOpen(false)} />}
    </div>
  );
};
