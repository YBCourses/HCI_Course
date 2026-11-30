import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, RotateCcw, Table2, Link2, Lightbulb, Brain, Users, ClipboardList, LayoutGrid, MousePointerClick, Palette, HelpCircle, FileText, Eye } from 'lucide-react';

// AHA: the course is one chain; each stage's output is the next stage's input. The arrow between two tiles
// carries "gave: ..." (what was handed on), and the last fact on each row ("what the look must keep") is what
// Session 7 inherits for the look. Nothing is shown before the click; "Next stage" lights one tile at a time.
// Source: session7-case.md, "Input: the Interaction Pack" and session4-case.md (all numbers kept exactly).

interface Stage {
  name: string;
  session: string;
  icon: React.ComponentType<{ className?: string }>;
  question: string;
  artifact: string;
  keep: string;
  gave: string; // what this stage hands to the next one
}

const STAGES: Stage[] = [
  { name: 'IDEA', session: '', icon: Lightbulb, question: 'What is the idea, in one sentence?', artifact: 'Fresh Batch Board: a shared board that tells the night team what to bake next. 8 people on the night shift, 30 shops and 4 hotels, vans out by 06:00.', keep: 'Vans out by 06:00: the board is about the next thing to do, now.', gave: 'a problem worth solving' },
  { name: 'HUMANS', session: 'S2', icon: Brain, question: 'What are the limits of people?', artifact: 'About a quarter of a second to react, about 4 chunks in working memory, a small sharp centre of vision. The whiteboard fails these limits.', keep: 'A small sharp centre of vision: only a few things can be read at once.', gave: 'the limits of people' },
  { name: 'USER', session: 'S3', icon: Users, question: 'Who is it for, and what do they really do?', artifact: 'Shadowed 2 nights, 3 interviews, 1 think-aloud: 12 notes, patterns, insights and an audience profile of the night-shift staff.', keep: '“I read the numbers, the French words I guess.” (note 8)', gave: 'an audience profile' },
  { name: 'NEED', session: 'S4', icon: ClipboardList, question: 'What must the system do for these people?', artifact: 'Personas Hassan and Salma, a journey with its lowest point at 03:30, 12 requirements of which 5 are Musts.', keep: 'R1: next batch readable from 3 m in 3 s. R5: no touching. R6: numbers and icons.', gave: '12 requirements, 5 Musts' },
  { name: 'STRUCTURE', session: 'S5', icon: LayoutGrid, question: 'What does the board hold, and how is it grouped?', artifact: 'An inventory of 19 things and a tree: NOW, ORDERS, PACKING AND LOADING, NIGHT RECORD.', keep: 'NOW comes first. Tree-test fix: one change at a time.', gave: 'a tree and labels' },
  { name: 'INTERACTION', session: 'S6', icon: MousePointerClick, question: 'What happens when Hassan acts?', artifact: 'Flow “Handle a late change”: 9 steps today, 4 proposed. The 6 states of “I saw it”. Feedback within 0.1 s, 1 s, 10 s. Undo (8 s) before “Are you sure?”.', keep: 'Every state needs a look: ready, working, done, failed, offline, empty.', gave: 'flows, states, feedback' },
  { name: 'INTERFACE', session: 'S7', icon: Palette, question: 'What does it look like, so it can be read from 3 m?', artifact: 'The Interface Pack to build now: type scale, spacing scale, palette with contrast ratios, key-screen layout on a grid.', keep: 'Readable from 3 m, with floury hands, in two languages: type, space, colour, grids.', gave: '' },
];

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[64px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

export const RecapChainDemo: React.FC = () => {
  const [step, setStep] = useState(-1); // -1 = calm start; 0..5 light a tile; 6 = INTERFACE pulses + closing line
  const [all, setAll] = useState(false);
  const cur = step >= 0 ? STAGES[step] : null;
  const last = step === 6;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <button onClick={() => setStep((s) => Math.min(6, s + 1))} disabled={last} className={PRIMARY}>
          <ArrowRight className="w-6 h-6" />
          Next stage
        </button>
        <button onClick={() => setStep((s) => Math.max(-1, s - 1))} disabled={step < 0} className={SECONDARY}>
          <ArrowLeft className="w-6 h-6" />
          Back
        </button>
        <button onClick={() => { setStep(-1); setAll(false); }} className={SECONDARY}>
          <RotateCcw className="w-6 h-6" />
          Reset
        </button>
        <button onClick={() => setAll((a) => !a)} className={SECONDARY}>
          {all ? <Link2 className="w-6 h-6" /> : <Table2 className="w-6 h-6" />}
          {all ? 'Back to the chain' : 'Show all'}
        </button>
        <div className="flex-1" />
        <div className="text-[28px] text-[#525254]">
          {all ? <b className="text-[#222222]">The seven rows</b> : step < 0 ? 'Nothing lit yet' : <b className="text-[#222222]">{Math.min(step + 1, 6)} of 6 stages done</b>}
        </div>
      </div>

      {all ? (
        <div className="flex-1 min-h-0 rounded-2xl border border-[#E8E2D9] bg-white overflow-hidden flex flex-col">
          <div className="grid gap-x-4 px-4 py-2 bg-[#FAF9F6] border-b border-[#E8E2D9] text-[22px] font-bold text-[#525254]" style={{ gridTemplateColumns: '190px 0.9fr 1.8fr 1.2fr' }}>
            <div>Stage</div><div>Its question</div><div>Its artifact</div><div>What the look must keep</div>
          </div>
          {STAGES.map((s, i) => (
            <div key={s.name} className={`flex-1 min-h-0 grid gap-x-4 px-4 items-center border-b border-[#E8E2D9] last:border-b-0 text-[22px] leading-[1.15] ${i === 6 ? 'bg-[#FFF3EF]' : ''}`} style={{ gridTemplateColumns: '190px 0.9fr 1.8fr 1.2fr' }}>
              <div className="text-[24px] font-bold text-[#222222]">{s.name} <span className="text-[22px] font-medium text-[#6E6D70]">{s.session}</span></div>
              <div className="text-[#222222]">{s.question}</div>
              <div className="text-[#525254]">{s.artifact}</div>
              <div className="text-[#222222] font-semibold">{s.keep}</div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* the chain: seven tiles and, under each arrow, what the stage gave */}
          <div className="flex-shrink-0 relative" style={{ height: 206 }}>
            <div className="absolute inset-x-0 top-0 flex items-stretch" style={{ gap: 52, height: 126 }}>
              {STAGES.map((s, i) => {
                const lit = i <= step && i < 6;
                const isLast = i === 6;
                const pulse = isLast && last;
                const Icon = s.icon;
                const isCur = i === step;
                let cls = 'bg-white border-[#D9D3C8] text-[#6E6D70]';
                if (lit) cls = 'bg-[#E5391C] border-[#E5391C] text-white';
                else if (isLast && last) cls = 'bg-[#FFF3EF] border-[#E5391C] text-[#E5391C]';
                else if (isLast) cls = 'bg-stone-100 border-dashed border-[#D9D3C8] text-[#6E6D70]';
                return (
                  <div key={s.name} className="relative flex-1 min-w-0">
                    {pulse && <span className="absolute inset-0 rounded-2xl border-[8px] border-[#E5391C] animate-pulse" />}
                    <div
                      className={`relative h-full rounded-2xl border-[3px] flex flex-col items-center justify-center gap-1 transition-colors duration-500 ${cls}`}
                      style={isCur && !last ? { boxShadow: '0 0 0 5px #222222' } : undefined}
                    >
                      <Icon className="w-9 h-9" />
                      <div className="text-[24px] leading-[28px] font-bold whitespace-nowrap">{s.name}</div>
                      <div className="text-[22px] leading-[24px] font-medium">{isLast && !last ? 'S7 · next' : s.session || 'start'}</div>
                    </div>
                    {i < 6 && (
                      <>
                        <ArrowRight
                          className={`absolute w-10 h-10 transition-colors duration-500 ${i < step ? 'text-[#E5391C]' : 'text-[#D9D3C8]'}`}
                          style={{ right: -46, top: 42 }}
                        />
                        {i < step && (
                          <div className="absolute text-center text-[22px] leading-[26px] font-semibold text-[#222222]" style={{ left: '100%', marginLeft: -110, width: 272, top: 134 }}>
                            <span className="text-[#E5391C] font-bold">gave:</span> {s.gave}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* the panel for the lit stage */}
          <div className="flex-1 min-h-0 rounded-2xl border border-[#E8E2D9] bg-[#FAF9F6] p-4 flex flex-col gap-3 overflow-hidden">
            {cur === null ? (
              <div className="flex-1 flex items-center justify-center text-[30px] text-[#525254] text-center">
                Think in silence: what did each stage give to the next?
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 flex-shrink-0 text-[30px] font-bold text-[#222222]">
                  {cur.name} {cur.session && <span className="text-[#6E6D70] font-medium">({cur.session})</span>}
                </div>
                <div className="flex-1 min-h-0 grid gap-3" style={{ gridTemplateRows: last ? '1fr 1fr 1fr auto' : '1fr 1fr 1fr' }}>
                  {[
                    { label: 'ITS QUESTION', text: cur.question, Icon: HelpCircle, c: 'text-blue-600', b: 'border-[#E8E2D9]' },
                    { label: last ? 'ITS ARTIFACT (to build)' : 'ITS ARTIFACT', text: cur.artifact, Icon: FileText, c: 'text-emerald-700', b: 'border-[#E8E2D9]' },
                    { label: 'WHAT THE LOOK MUST KEEP', text: cur.keep, Icon: Eye, c: 'text-[#E5391C]', b: 'border-[#E5391C] border-2' },
                  ].map((r) => (
                    <div key={r.label} className={`rounded-xl bg-white border ${r.b} px-4 flex items-center gap-4 min-h-0`}>
                      <div className={`w-[330px] flex-shrink-0 flex items-center gap-2 text-[24px] font-bold ${r.c}`}>
                        <r.Icon className="w-7 h-7 flex-shrink-0" />
                        {r.label}
                      </div>
                      <div className="text-[30px] leading-[1.2] text-[#222222]">{r.text}</div>
                    </div>
                  ))}
                  {last && (
                    <div className="rounded-xl bg-[#E5391C] text-white px-4 py-2 text-[30px] font-bold text-center">Seven stages, one story: now it needs a look.</div>
                  )}
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};
