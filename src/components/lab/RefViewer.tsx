import React, { useState } from 'react';
import { ArrowLeft, Play as PlayIcon } from 'lucide-react';
import { Fidelity, FORMATS, STATES, STATE_HINT, StateId, hasState } from './model';
import { FrameView, useFit } from './render';
import { REFERENCES } from './references';
import { FidelitySwitch, Play } from './Play';
import { Btn, FONT } from './ui';

/** Teacher only: the two reference prototypes, viewed at three fidelities, played, with numbered notes. */
export const RefViewer: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [i, setI] = useState(0);
  const [fi, setFi] = useState(0);
  const [fid, setFid] = useState<Fidelity>('high');
  const [state, setState] = useState<StateId>('ready');
  const [notesOn, setNotesOn] = useState(true);
  const [playing, setPlaying] = useState(false);
  const ref = REFERENCES[i];
  const doc = ref.doc;
  const frame = doc.frames[fi];
  const { w: W, h: H } = FORMATS[doc.format];
  const { ref: boxRef, box } = useFit();
  const total = Math.max(0.05, Math.min((box.w - 24) / W, (box.h - 24) / H));
  const px = (v: number) => v / total;
  const notes = ref.notes.filter((n) => n.frame === fi && frame.parts.some((p) => p.id === n.partId)).map((n, k) => ({ ...n, n: k + 1 }));
  const st = hasState(frame, state) ? state : 'ready';

  return (
    <div className="absolute inset-0 z-[70] bg-[#F5F3EF] flex flex-col" style={{ fontFamily: FONT }} data-testid="refviewer">
      <div className="h-14 flex items-center gap-3 px-4 bg-white border-b border-stone-200 flex-none">
        <button onClick={onClose} className="flex items-center gap-1.5 text-[14px] font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"><ArrowLeft className="w-4 h-4" /> Back to the Lab</button>
        <div className="font-bold text-[16px]">Reference prototypes</div>
        <div className="text-[13px] text-stone-500 hidden lg:block">From the Fresh Batch case. Teacher only.</div>
        <div className="flex-1" />
        {REFERENCES.map((r, k) => <Btn key={r.id} on={i === k} onClick={() => { setI(k); setFi(0); setState('ready'); }}>{r.name}</Btn>)}
        <span className="w-2" />
        <FidelitySwitch fid={fid} setFid={setFid} />
        <Btn on={notesOn} onClick={() => setNotesOn(!notesOn)}>Annotations</Btn>
        <button onClick={() => setPlaying(true)} className="px-3 h-8 rounded-lg bg-[#E5391C] text-white text-[13px] font-bold cursor-pointer flex items-center gap-1.5"><PlayIcon className="w-4 h-4" /> Play</button>
      </div>
      <div className="flex-1 min-h-0 flex">
        <aside className="w-[170px] flex-none bg-white border-r border-stone-200 overflow-y-auto p-3 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Frames</div>
          {doc.frames.map((f, k) => (
            <button key={f.id} onClick={() => { setFi(k); setState('ready'); }} className={`w-full text-left px-2 h-9 rounded-lg border text-[13px] font-semibold cursor-pointer ${fi === k ? 'bg-[#222] text-white border-[#222]' : 'bg-white border-stone-300 hover:bg-stone-100'}`}>{f.name}</button>
          ))}
          <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 pt-2">State</div>
          {STATES.filter((s) => hasState(frame, s)).map((s) => (
            <button key={s} onClick={() => setState(s)} className={`w-full text-left px-2 h-8 rounded-lg border text-[12px] font-semibold cursor-pointer ${st === s ? 'bg-[#222] text-white border-[#222]' : 'bg-white border-stone-300 hover:bg-stone-100'}`}>{STATE_HINT[s]}</button>
          ))}
        </aside>
        <main className="flex-1 min-w-0 relative" style={{ background: '#3a3a3d' }}>
          <div ref={boxRef} className="absolute inset-0">
            <div style={{ position: 'absolute', left: (box.w - W * total) / 2, top: (box.h - H * total) / 2, width: W, height: H, transform: `scale(${total})`, transformOrigin: '0 0' }}>
              <FrameView doc={doc} frame={frame} state={st} fid={fid}>
                {notesOn && notes.map((n) => {
                  const p = frame.parts.find((q) => q.id === n.partId)!;
                  return (
                    <div key={n.partId} style={{ position: 'absolute', left: p.x + p.w - px(30), top: p.y - px(4), width: px(30), height: px(30), borderRadius: '50%', background: '#2563eb', color: '#fff', fontWeight: 800, fontSize: px(16), display: 'flex', alignItems: 'center', justifyContent: 'center', border: `${px(2)}px solid #fff`, pointerEvents: 'none' }}>{n.n}</div>
                  );
                })}
              </FrameView>
            </div>
          </div>
        </main>
        <aside className="w-[360px] flex-none bg-white border-l border-stone-200 overflow-y-auto p-4 space-y-4">
          <div>
            <h3 className="font-bold text-[17px]">{ref.name}</h3>
            <p className="text-[14px] text-stone-600 mt-1">{ref.idea}</p>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase text-stone-500 mb-1">Tokens (Interface Pack)</div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(doc.tokens.colours).map(([k, v]) => (
                <div key={k} className="flex items-center gap-1.5 text-[12px]"><span className="w-5 h-5 rounded border border-stone-300" style={{ background: v }} />{k} <span className="font-mono text-stone-400">{v}</span></div>
              ))}
            </div>
            <div className="text-[12px] text-stone-500 mt-1">Type scale: base {doc.tokens.base}, ratio {doc.tokens.ratio} · inside space {doc.tokens.inside} · radius {doc.tokens.radius}</div>
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase text-stone-500 mb-1">Notes for {frame.name}</div>
            <ol className="space-y-2.5">
              {notes.map((n) => (
                <li key={n.partId} className="flex gap-2.5 text-[14px] leading-snug">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-[12px] font-bold flex items-center justify-center flex-none">{n.n}</span>
                  <span>{n.text}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="text-[12px] text-stone-400">Switch LOW, MID and HIGH to show what each level can and cannot tell a tester. Press Play to click through.</p>
        </aside>
      </div>
      {playing && <Play key={ref.id} doc={doc} fid={fid} setFid={setFid} onBack={() => setPlaying(false)} backLabel="Back to the notes" title={`Play: ${ref.name}`} />}
    </div>
  );
};
