import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Play as PlayIcon, RotateCcw, Square } from 'lucide-react';
import { Doc, FORMATS, Fidelity, Run, StateId, fmtMs, hasState, shownParts, uid } from './model';
import { FrameView, useFit } from './render';
import { Btn, FONT, Group } from './ui';

interface LogRow {
  t: number;
  text: string;
  wrong?: boolean;
}

export const FidelitySwitch: React.FC<{ fid: Fidelity; setFid: (f: Fidelity) => void }> = ({ fid, setFid }) => (
  <div className="flex items-center gap-1" role="group" aria-label="Fidelity">
    <span className="text-[11px] font-bold uppercase text-stone-500 mr-1">Fidelity</span>
    {(['low', 'mid', 'high'] as Fidelity[]).map((f) => (
      <Btn key={f} on={fid === f} onClick={() => setFid(f)} title={f === 'low' ? 'Grey rectangles and words' : f === 'mid' ? 'Real sizes, still grey' : 'Your tokens applied'}>{f.toUpperCase()}</Btn>
    ))}
  </div>
);

interface Props {
  doc: Doc;
  fid: Fidelity;
  setFid: (f: Fidelity) => void;
  onBack: () => void;
  backLabel: string;
  startFrameId?: string;
  /** Test mode needs a place to keep the task and the runs; references do not. */
  test?: { task: string; setTask: (t: string) => void; runs: Run[]; addRun: (r: Run) => void; open: boolean };
  title?: string;
}

/** Run the prototype as a tester sees it: hotspots navigate, other clicks are wrong clicks. */
export const Play: React.FC<Props> = ({ doc, fid, setFid, onBack, backLabel, startFrameId, test, title = 'Play' }) => {
  const first = startFrameId || doc.frames[0].id;
  const [cur, setCur] = useState<{ id: string; state: StateId }>({ id: first, state: 'ready' });
  const [clicks, setClicks] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [steps, setSteps] = useState(0);
  const [log, setLog] = useState<LogRow[]>([]);
  const [marks, setMarks] = useState<{ id: string; x: number; y: number }[]>([]);
  const [testOpen, setTestOpen] = useState(!!test?.open);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState<{ completed: boolean; ms: number } | null>(null);
  const t0 = useRef(Date.now());
  const { ref, box } = useFit();
  const wrap = useRef<HTMLDivElement>(null);
  const { w: W, h: H } = FORMATS[doc.format];
  const total = Math.max(0.05, Math.min((box.w - 32) / W, (box.h - 32) / H));
  const frame = doc.frames.find((f) => f.id === cur.id) || doc.frames[0];

  useEffect(() => {
    if (!running) return;
    const i = window.setInterval(() => setElapsed(Date.now() - t0.current), 100);
    return () => window.clearInterval(i);
  }, [running]);

  const now = () => Date.now() - t0.current;
  const restart = () => {
    setCur({ id: first, state: 'ready' });
    setClicks(0); setWrong(0); setSteps(0); setLog([]); setMarks([]); setResult(null);
    t0.current = Date.now();
    setElapsed(0);
  };

  const finish = (completed: boolean) => {
    if (!running || !test) return;
    const ms = now();
    setRunning(false);
    setElapsed(ms);
    setResult({ completed, ms });
    test.addRun({ id: uid('r'), at: Date.now(), task: test.task, completed, ms, clicks, wrong, steps, fidelity: fid });
  };

  const onClick = (e: React.MouseEvent) => {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / total, y = (e.clientY - r.top) / total;
    // a stopped test freezes the counters
    const counting = !testOpen || running;
    const hit = [...shownParts(frame, cur.state)].reverse().find(({ p, hidden }) => !hidden && p.hot && x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h);
    if (!hit) {
      if (counting) {
        setClicks((c) => c + 1);
        setWrong((c) => c + 1);
        setLog((l) => [...l, { t: now(), text: `Wrong click on "${frame.name}" at (${Math.round(x)}, ${Math.round(y)})`, wrong: true }]);
      }
      const id = uid('m');
      setMarks((m) => [...m, { id, x, y }]);
      window.setTimeout(() => setMarks((m) => m.filter((q) => q.id !== id)), 800);
      return;
    }
    const p = hit.p;
    const target = p.to ? doc.frames.find((f) => f.id === p.to) : frame;
    if (!target) return;
    const wantState: StateId = p.setState || 'ready';
    const state = hasState(target, wantState) ? wantState : 'ready';
    if (counting) {
      setClicks((c) => c + 1);
      setSteps((c) => c + 1);
      setLog((l) => [...l, { t: now(), text: `Pressed "${p.text.split('\n')[0] || p.kind}" → ${target.name}${state !== 'ready' ? ` (${state})` : ''}` }]);
    }
    setCur({ id: target.id, state });
  };

  const startTest = () => {
    restart();
    setRunning(true);
    t0.current = Date.now();
  };

  return (
    <div className="absolute inset-0 z-[65] bg-[#F5F3EF] flex flex-col" style={{ fontFamily: FONT }} data-testid="play">
      <div className="h-14 flex items-center gap-3 px-4 bg-white border-b border-stone-200 flex-none">
        <button onClick={onBack} className="flex items-center gap-1.5 text-[14px] font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"><ArrowLeft className="w-4 h-4" /> {backLabel}</button>
        <PlayIcon className="w-4 h-4 text-[#E5391C]" />
        <div className="font-bold text-[16px]">{title}</div>
        <div className="flex-1" />
        <FidelitySwitch fid={fid} setFid={setFid} />
        <span className="w-2" />
        <div className="text-[13px] text-stone-600 tabular-nums" data-testid="counters">Clicks <b>{clicks}</b> · Wrong <b data-testid="wrong">{wrong}</b> · Steps <b>{steps}</b></div>
        <Btn onClick={restart}><RotateCcw className="w-4 h-4 inline mr-1" />Back to start</Btn>
        {test && <Btn on={testOpen} onClick={() => setTestOpen(!testOpen)}>Test mode</Btn>}
      </div>
      <div className="flex-1 min-h-0 flex">
        <div className="flex-1 min-w-0 relative" style={{ background: '#3a3a3d' }}>
          <div ref={ref} className="absolute inset-0 flex items-center justify-center">
            <div ref={wrap} onClick={onClick} style={{ width: W * total, height: H * total, position: 'relative', flex: 'none' }} data-testid="play-stage">
              <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${total})`, transformOrigin: '0 0' }}>
                <FrameView doc={doc} frame={frame} state={cur.state} fid={fid}>
                  {marks.map((m) => (
                    <div key={m.id} data-testid="wrong-marker" style={{ position: 'absolute', left: m.x - 22, top: m.y - 22, width: 44, height: 44, borderRadius: '50%', border: '4px solid #E5391C', background: 'rgba(229,57,28,0.25)', pointerEvents: 'none', animation: 'labfade 0.8s ease-out forwards' }} />
                  ))}
                </FrameView>
              </div>
            </div>
          </div>
          <div className="absolute left-3 bottom-2 text-[12px] text-white/70">{frame.name}{cur.state !== 'ready' ? ` · ${cur.state}` : ''}</div>
          <style>{'@keyframes labfade{from{opacity:1;transform:scale(0.6)}to{opacity:0;transform:scale(1.3)}}'}</style>
        </div>
        {testOpen && test && (
          <aside className="w-[340px] flex-none bg-white border-l border-stone-200 overflow-y-auto p-3 space-y-3" data-testid="test-panel">
            <Group title="Task script (one task, plain words, no hints)">
              <textarea value={test.task} onChange={(e) => test.setTask(e.target.value)} disabled={running} rows={4} placeholder="Write the task you read to the tester, for example: what they must find and do, in their words." className="w-full p-2 border border-stone-300 rounded-lg text-[14px] disabled:bg-stone-50" />
            </Group>
            <div className="flex items-center gap-2">
              <div className="text-[28px] font-bold tabular-nums flex-1" data-testid="stopwatch">{fmtMs(running ? elapsed : result ? result.ms : elapsed)}</div>
              {!running ? (
                <Btn onClick={startTest} className="!bg-[#E5391C] !text-white !border-[#E5391C]"><PlayIcon className="w-4 h-4 inline mr-1" />{result ? 'New run' : 'Start'}</Btn>
              ) : (
                <Btn onClick={() => finish(false)}><Square className="w-4 h-4 inline mr-1" />Stop</Btn>
              )}
              <Btn onClick={() => finish(true)} disabled={!running}><CheckCircle2 className="w-4 h-4 inline mr-1" />Mark done</Btn>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[['Clicks', clicks], ['Wrong clicks', wrong], ['Steps', steps]].map(([l, v]) => (
                <div key={l as string} className="border border-stone-200 rounded-lg py-1.5"><div className="text-[20px] font-bold tabular-nums">{v}</div><div className="text-[11px] uppercase font-bold text-stone-500">{l}</div></div>
              ))}
            </div>
            <div className="text-[14px] rounded-lg border border-stone-200 bg-stone-50 p-2" data-testid="result-line">
              {result ? <>Result: completed <b>{result.completed ? 'yes' : 'no'}</b>, time <b>{fmtMs(result.ms)}</b>, wrong clicks <b>{wrong}</b>, steps <b>{steps}</b>.</> : running ? 'Running. Press Mark done when the tester finishes, or Stop to end without success.' : 'Press Start, then hand over the device. One test per run.'}
            </div>
            <Group title="Log of clicks">
              <ol className="text-[12px] space-y-0.5 max-h-48 overflow-y-auto" data-testid="log">
                {log.length === 0 && <li className="text-stone-400">No clicks yet.</li>}
                {log.map((l, i) => (
                  <li key={i} className={l.wrong ? 'text-red-700' : 'text-stone-700'}><span className="tabular-nums text-stone-400 mr-1.5">{fmtMs(l.t)}</span>{l.text}</li>
                ))}
              </ol>
            </Group>
            <Group title="Earlier runs">
              <ul className="text-[12px] space-y-1" data-testid="history">
                {test.runs.length === 0 && <li className="text-stone-400">None yet.</li>}
                {[...test.runs].reverse().map((r) => (
                  <li key={r.id} className="border border-stone-200 rounded p-1.5">
                    {new Date(r.at).toLocaleTimeString()} · {r.fidelity.toUpperCase()} · {r.completed ? 'completed' : 'not completed'} · {fmtMs(r.ms)} · wrong {r.wrong} · steps {r.steps}
                  </li>
                ))}
              </ul>
            </Group>
          </aside>
        )}
      </div>
    </div>
  );
};
