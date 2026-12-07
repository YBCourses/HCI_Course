import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, ArrowDown, RotateCcw, Eye, Check, Hammer } from 'lucide-react';

/*
 * PacksMapDemo (Session 8, slide 3).
 * Three pack tiles side by side (STRUCTURE, INTERACTION, INTERFACE) and, under them, one wide PROTOTYPE tile that starts empty.
 * "Next pack" lights one pack: its key Fresh Batch contents appear inside the tile and an arrow drops a labelled piece
 * ("screens", "flow and states", "look") into the PROTOTYPE tile, in the column right under the pack. The fourth click shows the
 * prototype itself: a mini strip of the four "Handle a late change" screens and the line "Three packs, one prototype".
 * Source: session8-case.md "Input: the THREE PACKS" (numbers kept exactly; the mini screens are illustrative).
 * AHA: the prototype is built FROM the packs; nothing is invented from zero.
 */

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[64px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

interface Pack {
  name: string;
  session: string;
  sub: string;
  color: string;
  tint: string;
  piece: string; // what the arrow drops into the prototype
  pieceSub: string;
}

const PACKS: Pack[] = [
  { name: 'STRUCTURE PACK', session: 'S5', sub: 'which screens exist', color: '#2563EB', tint: '#EFF4FF', piece: 'screens', pieceSub: 'which 4 screens, and their names' },
  { name: 'INTERACTION PACK', session: 'S6', sub: 'what happens when people act', color: '#7C3AED', tint: '#F5F0FF', piece: 'flow and states', pieceSub: '4 steps and 6 states' },
  { name: 'INTERFACE PACK', session: 'S7', sub: 'how it looks and reads', color: '#E5391C', tint: '#FFF3EF', piece: 'look', pieceSub: 'type, space, colour, grid' },
];

const Chip: React.FC<{ children: React.ReactNode; color: string; solid?: boolean }> = ({ children, color, solid }) => (
  <span
    className="rounded-lg border-2 px-2.5 py-0.5 text-[22px] leading-[28px] font-bold whitespace-nowrap"
    style={solid ? { background: color, borderColor: color, color: '#fff' } : { background: '#fff', borderColor: color, color: '#222222' }}
  >
    {children}
  </span>
);

const Row: React.FC<{ label: string; color: string; children: React.ReactNode }> = ({ label, color, children }) => (
  <div className="flex items-center gap-2 flex-wrap">
    <span className="text-[22px] leading-[28px] font-bold" style={{ color }}>{label}</span>
    {children}
  </div>
);

const StructureBody: React.FC<{ c: string }> = ({ c }) => (
  <div className="flex flex-col gap-2">
    <div className="text-[22px] leading-[26px] text-[#525254]">The tree: 4 screens</div>
    <div className="grid grid-cols-2 gap-2">
      <Chip color={c} solid>NOW</Chip>
      <Chip color={c}>ORDERS</Chip>
      <Chip color={c}>PACKING AND LOADING</Chip>
      <Chip color={c}>NIGHT RECORD</Chip>
    </div>
  </div>
);

const InteractionBody: React.FC<{ c: string }> = ({ c }) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-1.5 flex-nowrap">
      <span className="text-[22px] leading-[28px] font-bold whitespace-nowrap mr-1" style={{ color: c }}>Flow “Handle a late change”:</span>
      {[1, 2, 3, 4].map((n, i) => (
        <React.Fragment key={n}>
          <span className="w-9 h-9 rounded-full flex items-center justify-center text-[24px] font-bold text-white flex-shrink-0" style={{ background: c }}>{n}</span>
          {i < 3 && <ArrowRight className="w-5 h-5 text-[#525254] flex-shrink-0" />}
        </React.Fragment>
      ))}
    </div>
    <Row label="“I saw it” has 6 states:" color={c}>{null}</Row>
    <div className="flex flex-wrap gap-1.5">
      {['ready', 'working', 'done', 'failed', 'offline', 'empty'].map((s) => (
        <Chip key={s} color={c}>{s}</Chip>
      ))}
    </div>
  </div>
);

const InterfaceBody: React.FC<{ c: string }> = ({ c }) => (
  <div className="flex flex-col gap-2">
    <Row label="Type:" color={c}>
      <span className="text-[24px] leading-[28px] font-bold text-[#222222]">32 · 40 · 50 · 63 · 78</span>
    </Row>
    <Row label="Space:" color={c}>
      <span className="text-[24px] leading-[28px] font-bold text-[#222222]">8 inside · 24 between</span>
    </Row>
    <Row label="Colour:" color={c}>
      <span className="rounded-lg px-2 text-[22px] leading-[28px] font-bold text-white inline-flex items-center gap-1" style={{ background: '#1B7F4B' }}><Check className="w-5 h-5" />READY</span>
      <span className="rounded-lg px-2 text-[22px] leading-[28px] font-bold text-white" style={{ background: '#2563EB' }}>◔ BAKING</span>
      <span className="rounded-lg px-2 text-[22px] leading-[28px] font-bold" style={{ background: '#F2B33D', color: '#222222' }}>! LATE</span>
    </Row>
    <div className="flex items-center gap-2">
      <span className="text-[22px] leading-[28px] font-bold" style={{ color: c }}>NOW on 12 columns:</span>
    </div>
    <div className="flex gap-[3px]" style={{ height: 22 }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="flex-1 rounded-[3px]" style={{ background: c, opacity: 0.8 }} />
      ))}
    </div>
  </div>
);

const MiniScreen: React.FC<{ n: number; name: string; children: React.ReactNode }> = ({ n, name, children }) => (
  <div className="flex-1 min-w-0 flex flex-col gap-1">
    <div className="rounded-lg border-2 border-[#9A9A9A] bg-[#F1F1F1] px-2.5 py-2 flex flex-col gap-1.5 overflow-hidden" style={{ height: 112 }}>
      {children}
    </div>
    <div className="text-[22px] leading-[26px] font-bold text-[#222222] text-center whitespace-nowrap">{n} {name}</div>
  </div>
);

const Bar: React.FC<{ w?: string; dark?: boolean; h?: number; children?: React.ReactNode }> = ({ w = '100%', dark, h = 26, children }) => (
  <div
    className="rounded-md flex items-center px-2 text-[22px] leading-[26px] font-bold whitespace-nowrap overflow-hidden"
    style={{ width: w, height: h, background: dark ? '#555' : '#CFCFCF', color: dark ? '#fff' : '#222' }}
  >
    {children}
  </div>
);

export const PacksMapDemo: React.FC = () => {
  const [step, setStep] = useState(-1); // -1 calm; 0..2 pack lit; 3 prototype strip
  const final = step === 3;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <button onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={final} className={PRIMARY}>
          <ArrowRight className="w-6 h-6" />
          Next pack
        </button>
        <button onClick={() => setStep((s) => Math.max(-1, s - 1))} disabled={step < 0} className={SECONDARY}>
          <ArrowLeft className="w-6 h-6" />
          Back
        </button>
        <button onClick={() => setStep(-1)} className={SECONDARY}>
          <RotateCcw className="w-6 h-6" />
          Reset
        </button>
        <button onClick={() => setStep(3)} className={SECONDARY}>
          <Eye className="w-6 h-6" />
          Show all
        </button>
        <div className="flex-1" />
        <div className="text-[28px] text-[#525254]">
          {step < 0 ? 'No pack lit yet' : <b className="text-[#222222]">{final ? 'The prototype is built' : `Pack ${step + 1} of 3`}</b>}
        </div>
      </div>

      {/* three pack tiles */}
      <div className="flex-shrink-0 grid grid-cols-3 gap-4" style={{ height: 270 }}>
        {PACKS.map((p, i) => {
          const lit = i <= step;
          const cur = i === step;
          return (
            <div
              key={p.name}
              className="rounded-2xl border-[3px] px-4 py-3 flex flex-col gap-2 overflow-hidden transition-colors duration-500"
              style={{
                borderColor: lit ? p.color : '#D9D3C8',
                background: lit ? p.tint : '#fff',
                boxShadow: cur ? `0 0 0 5px ${p.color}55` : undefined,
              }}
            >
              <div>
                <div className="text-[28px] leading-[32px] font-bold" style={{ color: lit ? p.color : '#525254' }}>
                  {p.name} <span className="text-[22px] font-medium text-[#6E6D70]">{p.session}</span>
                </div>
                <div className="text-[24px] leading-[28px] text-[#525254]">{p.sub}</div>
              </div>
              {lit && (i === 0 ? <StructureBody c={p.color} /> : i === 1 ? <InteractionBody c={p.color} /> : <InterfaceBody c={p.color} />)}
            </div>
          );
        })}
      </div>

      {/* arrows dropping labelled pieces */}
      <div className="flex-shrink-0 grid grid-cols-3 gap-4" style={{ height: 50 }}>
        {PACKS.map((p, i) => {
          const on = i <= step;
          return (
            <div key={p.name} className="flex items-center justify-center gap-3" style={{ opacity: on ? 1 : 0.18 }}>
              <ArrowDown className="w-11 h-11" style={{ color: on ? p.color : '#9A9A9A' }} strokeWidth={3} />
              <span className="text-[26px] font-bold" style={{ color: on ? p.color : '#9A9A9A' }}>{on ? `hands over “${p.piece}”` : ''}</span>
            </div>
          );
        })}
      </div>

      {/* the prototype tile */}
      <div className="flex-1 min-h-0 rounded-2xl border-[3px] border-dashed bg-[#FAF9F6] px-4 py-3 flex flex-col gap-2 overflow-hidden" style={{ borderColor: final ? '#222222' : '#B9B2A5' }}>
        <div className="flex items-center gap-3 flex-shrink-0">
          <Hammer className="w-8 h-8 text-[#222222]" />
          <div className="text-[28px] leading-[32px] font-bold text-[#222222]">PROTOTYPE <span className="text-[24px] font-medium text-[#525254]">“Handle a late change”</span></div>
          {final && (
            <div className="flex-1 flex justify-end gap-2">
              {PACKS.map((p) => (
                <span key={p.name} className="rounded-lg px-3 py-0.5 text-[24px] font-bold text-white" style={{ background: p.color }}>{p.piece}</span>
              ))}
            </div>
          )}
        </div>
        {step < 0 && (
          <div className="flex-1 flex items-center justify-center text-[30px] text-[#525254] text-center">
            Think in silence: what does each pack hand to a prototype?
          </div>
        )}
        {step >= 0 && !final && (
          <div className="flex-1 min-h-0 grid grid-cols-3 gap-4">
            {PACKS.map((p, i) =>
              i <= step ? (
                <div key={p.name} className="rounded-xl border-2 px-4 flex flex-col justify-center" style={{ borderColor: p.color, background: p.tint }}>
                  <div className="text-[34px] leading-[40px] font-bold" style={{ color: p.color }}>{p.piece}</div>
                  <div className="text-[24px] leading-[30px] text-[#222222]">{p.pieceSub}</div>
                </div>
              ) : (
                <div key={p.name} className="rounded-xl border-2 border-dashed border-[#D9D3C8]" />
              ),
            )}
          </div>
        )}
        {final && (
          <div className="flex-1 min-h-0 flex items-center gap-6">
            <div className="flex items-start gap-2" style={{ width: 1100 }}>
              <MiniScreen n={1} name="ORDERS">
                <Bar>New change</Bar>
                <Bar>Baguette +60</Bar>
                <Bar dark>Send change</Bar>
              </MiniScreen>
              <ArrowRight className="w-7 h-7 mt-12 text-[#525254] flex-shrink-0" />
              <MiniScreen n={2} name="NOW">
                <Bar dark>NEW: shop 14</Bar>
                <Bar>Oven 2: 120</Bar>
                <Bar>I saw it</Bar>
              </MiniScreen>
              <ArrowRight className="w-7 h-7 mt-12 text-[#525254] flex-shrink-0" />
              <MiniScreen n={3} name="NOW">
                <Bar dark>NEW: shop 14</Bar>
                <Bar>3 of 4 seen</Bar>
                <Bar dark>Seen 03:41</Bar>
              </MiniScreen>
              <ArrowRight className="w-7 h-7 mt-12 text-[#525254] flex-shrink-0" />
              <MiniScreen n={4} name="NOW">
                <Bar dark>NEW: shop 14</Bar>
                <Bar>4 of 4 seen</Bar>
                <Bar>Undo 8 s</Bar>
              </MiniScreen>
            </div>
            <div className="flex-1 text-[42px] leading-[48px] font-bold text-[#222222]">Three packs, one prototype</div>
          </div>
        )}
      </div>
    </div>
  );
};
