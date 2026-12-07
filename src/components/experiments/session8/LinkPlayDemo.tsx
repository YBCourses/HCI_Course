import React, { useRef, useState } from 'react';
import { Pencil, Play, RotateCcw, Sparkles, Layers, MousePointerClick, Eye, EyeOff } from 'lucide-react';

// AHA: a clickable prototype is just FRAMES (screens) + HOTSPOTS (areas that react) + LINKS (hotspot -> target frame).
// Edit view builds it up layer by layer (frames, parts, hotspots, links); Play view runs it: a click inside a hotspot
// follows its link, a click anywhere else is a "wrong click" (counted, marked). Low fidelity: grey rectangles and words.
// The four frames are the "proposed" flow "Handle a late change" (session8-case.md); the banner looks pressable on purpose.

type Part = { id: string; x: number; y: number; w: number; h: number; text: string; kind: 'text' | 'box' | 'button' | 'banner'; to?: number };
type Frame = { id: number; name: string; who: string; parts: Part[] };

const FRAMES: Frame[] = [
  {
    id: 1, name: 'ORDERS', who: 'Nadia',
    parts: [
      { id: 'a', x: 6, y: 4, w: 88, h: 11, text: 'New change', kind: 'text' },
      { id: 'b', x: 6, y: 19, w: 88, h: 13, text: 'Shop 14', kind: 'box' },
      { id: 'c', x: 6, y: 35, w: 88, h: 13, text: 'Product: Baguette', kind: 'box' },
      { id: 'd', x: 6, y: 51, w: 88, h: 13, text: '–     60     +', kind: 'box' },
      { id: 'e', x: 6, y: 72, w: 88, h: 20, text: 'Send change', kind: 'button', to: 2 },
    ],
  },
  {
    id: 2, name: 'NOW', who: 'Oven 2',
    parts: [
      { id: 'a', x: 6, y: 4, w: 88, h: 14, text: 'NEW: shop 14, Baguette +60', kind: 'banner' },
      { id: 'b', x: 6, y: 22, w: 88, h: 11, text: 'Oven 1: Baguette 200, 06 min', kind: 'box' },
      { id: 'c', x: 6, y: 36, w: 88, h: 11, text: 'Oven 2: Croissant 120, 14 min', kind: 'box' },
      { id: 'd', x: 6, y: 50, w: 88, h: 11, text: 'Oven 3: Brioche 90, 33 min', kind: 'box' },
      { id: 'e', x: 6, y: 72, w: 88, h: 20, text: 'I saw it', kind: 'button', to: 3 },
    ],
  },
  {
    id: 3, name: 'NOW, after the tap', who: 'Oven 2',
    parts: [
      { id: 'a', x: 6, y: 4, w: 88, h: 14, text: 'NEW: shop 14, Baguette +60', kind: 'banner' },
      { id: 'b', x: 6, y: 22, w: 88, h: 14, text: 'Seen 03:41', kind: 'box' },
      { id: 'c', x: 6, y: 39, w: 88, h: 14, text: '3 of 4 stations have seen it', kind: 'text' },
      { id: 'd', x: 6, y: 72, w: 88, h: 20, text: "Open Hassan's board", kind: 'button', to: 4 },
    ],
  },
  {
    id: 4, name: 'NOW at Hassan', who: 'Hassan',
    parts: [
      { id: 'a', x: 6, y: 4, w: 88, h: 14, text: '4 of 4 seen', kind: 'box' },
      { id: 'b', x: 6, y: 22, w: 88, h: 14, text: 'Ovens adjust: Baguette +60', kind: 'text' },
      { id: 'c', x: 6, y: 72, w: 88, h: 20, text: 'Undo (8 seconds)', kind: 'button', to: 1 },
    ],
  },
];

const BLUE = '#2563EB';
const ORANGE = '#E5391C';
const GREY_LINE = '#9A968F';

const BTN = 'rounded-xl px-5 py-3.5 text-[24px] font-bold flex items-center gap-2 min-h-[56px]';
const SECONDARY = `${BTN} bg-white border border-[#E8E2D9] text-[#525254] hover:bg-stone-100 disabled:opacity-40`;
const PRIMARY = `${BTN} bg-[#E5391C] hover:bg-[#C92B10] text-white disabled:opacity-40 disabled:hover:bg-[#E5391C]`;

const LAYERS = ['Frames', 'Parts', 'Hotspots', 'Links'];
const LAYER_TEXT = [
  'A FRAME is one screen. Four frames here, nothing inside yet.',
  'PARTS are grey rectangles with words: text, boxes, buttons, a banner.',
  'HOTSPOTS (orange): the parts that react to a click. The banner is not one.',
  'LINKS (arrows): each hotspot points to the frame it opens.',
];

const css = `
@keyframes lpPop { 0% { opacity: 0; transform: scale(.7); } 100% { opacity: 1; transform: none; } }
.lp-pop { animation: lpPop 350ms cubic-bezier(.2,.9,.3,1.2) both; }
@keyframes lpMark { 0% { opacity: 1; transform: translate(-50%,-50%) scale(.4); } 25% { transform: translate(-50%,-50%) scale(1.15); } 100% { opacity: 0; transform: translate(-50%,-50%) scale(1); } }
.lp-mark { animation: lpMark 1100ms ease-out both; }
`;

type FrameViewProps = {
  frame: Frame;
  w: number;
  h: number;
  fs: number;
  showParts: boolean;
  showHot: boolean;
  play?: boolean;
  onHot?: (p: Part) => void;
  onBg?: (e: React.MouseEvent<HTMLDivElement>) => void;
  marks?: { id: number; x: number; y: number }[];
};

const FrameView: React.FC<FrameViewProps> = ({ frame, w, h, fs, showParts, showHot, play, onHot, onBg, marks }) => (
  <div
    onClick={onBg}
    className="relative bg-white flex-shrink-0 overflow-hidden"
    style={{ width: w, height: h, borderRadius: 14, border: `3px solid ${play ? '#222222' : BLUE}`, cursor: play ? 'default' : undefined }}
  >
    {(showParts || play) && frame.parts.map((p) => {
      const hot = !!p.to;
      const isBtn = p.kind === 'button';
      const base: React.CSSProperties = {
        left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%`, fontSize: fs, lineHeight: 1.3,
        background: p.kind === 'text' ? 'transparent' : isBtn ? '#BDBDBD' : p.kind === 'banner' ? '#9E9E9E' : '#E4E4E4',
        color: '#333333',
        border: p.kind === 'text' ? 'none' : `2px solid ${GREY_LINE}`,
        borderRadius: 8,
        outline: !play && showHot && hot ? `4px dashed ${ORANGE}` : undefined,
        outlineOffset: 3,
        fontWeight: isBtn || p.kind === 'banner' ? 700 : 500,
        cursor: play && hot ? 'pointer' : undefined,
      };
      const content = <span className="truncate px-2">{p.text}</span>;
      return play && hot ? (
        <button key={p.id} className="absolute flex items-center justify-center text-center" style={base} onClick={(e) => { e.stopPropagation(); onHot && onHot(p); }}>
          {content}
        </button>
      ) : (
        <div key={p.id} className={`absolute flex items-center ${p.kind === 'text' ? '' : 'justify-center text-center'}`} style={base}>
          {content}
        </div>
      );
    })}
    {!play && showHot && frame.parts.filter((p) => p.to).map((p) => (
      <div
        key={`b${p.id}`}
        className="lp-pop absolute rounded-full flex items-center justify-center font-bold text-white"
        style={{ left: `calc(${p.x + p.w}% - 22px)`, top: `calc(${p.y}% - 14px)`, width: 44, height: 44, background: ORANGE, fontSize: 22, border: '3px solid white' }}
      >
        {`→${p.to}`}
      </div>
    ))}
    {marks && marks.map((m) => (
      <div key={m.id} className="lp-mark absolute pointer-events-none flex items-center justify-center rounded-full font-bold text-white"
        style={{ left: m.x, top: m.y, width: 48, height: 48, background: '#C0261B', fontSize: 28, border: '3px solid white' }}>
        ×
      </div>
    ))}
  </div>
);

export const LinkPlayDemo: React.FC = () => {
  const [view, setView] = useState<'edit' | 'play'>('edit');
  const [layer, setLayer] = useState(0); // 0..3 = frames, parts, hotspots, links
  const [cur, setCur] = useState(1);
  const [clicks, setClicks] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [marks, setMarks] = useState<{ id: number; x: number; y: number }[]>([]);
  const [showHot, setShowHot] = useState(false);
  const markId = useRef(0);

  const reset = () => { setView('edit'); setLayer(0); setCur(1); setClicks(0); setWrong(0); setLog([]); setMarks([]); setShowHot(false); };
  const play = () => { setView('play'); setCur(1); setClicks(0); setWrong(0); setLog([]); setMarks([]); };

  const onHot = (p: Part) => {
    setClicks((c) => c + 1);
    setLog((l) => [`Hotspot "${p.text}" → frame ${p.to}`, ...l].slice(0, 4));
    setCur(p.to as number);
  };
  const onBg = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = ++markId.current;
    setClicks((c) => c + 1);
    setWrong((c) => c + 1);
    setLog((l) => ['Wrong click: no hotspot here', ...l].slice(0, 4));
    setMarks((m) => [...m, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setMarks((m) => m.filter((x) => x.id !== id)), 1150);
  };

  const frame = FRAMES[cur - 1];
  const showParts = layer >= 1;
  const showHotE = layer >= 2;
  const showLinks = layer >= 3;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3 overflow-hidden">
      <style>{css}</style>

      <div className="h-16 flex-shrink-0 flex items-center gap-3">
        <button onClick={() => setView('edit')} className={`${BTN} border ${view === 'edit' ? 'bg-[#222222] text-white border-[#222222]' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}>
          <Pencil className="w-6 h-6" />Edit
        </button>
        <button onClick={play} className={`${BTN} border ${view === 'play' ? 'bg-[#222222] text-white border-[#222222]' : 'bg-white border-[#E8E2D9] text-[#525254] hover:bg-stone-100'}`}>
          <Play className="w-6 h-6" />Play
        </button>
        {view === 'edit' ? (
          <button onClick={() => setLayer((l) => Math.min(3, l + 1))} disabled={layer >= 3} className={PRIMARY}>
            <Layers className="w-6 h-6" />{layer >= 3 ? 'All layers shown' : `Add: ${LAYERS[layer + 1].toLowerCase()}`}
          </button>
        ) : (
          <button onClick={() => setShowHot((s) => !s)} className={SECONDARY}>
            {showHot ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}{showHot ? 'Hide hotspots' : 'Show hotspots'}
          </button>
        )}
        <div className="flex-1" />
        {view === 'play' && (
          <div className="h-[56px] rounded-xl border-2 border-[#E8E2D9] bg-white px-5 flex items-center gap-3 text-[28px] text-[#525254]">
            <MousePointerClick className="w-7 h-7" />clicks / wrong clicks:
            <b className="text-[#222222] text-[34px]">{clicks}</b>/<b className={`text-[34px] ${wrong ? 'text-[#C0261B]' : 'text-[#222222]'}`}>{wrong}</b>
          </div>
        )}
        <button onClick={reset} className={SECONDARY}><RotateCcw className="w-6 h-6" />Reset</button>
      </div>

      <div className="flex-1 min-h-0 rounded-2xl border-2 border-[#E8E2D9] bg-[#F5F2ED] overflow-hidden flex items-center justify-center px-4">
        {view === 'edit' ? (
          <div className="flex items-center gap-0">
            {FRAMES.map((f, i) => (
              <React.Fragment key={f.id}>
                <div className="flex flex-col items-center gap-1">
                  <div className="text-[22px] font-bold text-[#222222] whitespace-nowrap" style={{ color: BLUE }}>
                    Frame {f.id}: {f.name}
                  </div>
                  <FrameView frame={f} w={376} h={312} fs={22} showParts={showParts} showHot={showHotE} />
                  <div className="text-[22px] text-[#525254]">{f.who}</div>
                </div>
                {i < 3 && (
                  <div className="w-[76px] flex flex-col items-center justify-center" style={{ height: 312 }}>
                    {showLinks ? (
                      <div className="lp-pop flex flex-col items-center">
                        <svg width="70" height="30" viewBox="0 0 70 30"><path d="M3 15 H58 M46 4 L60 15 L46 26" fill="none" stroke={ORANGE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <div className="text-[22px] font-bold" style={{ color: ORANGE }}>link</div>
                      </div>
                    ) : null}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center gap-1">
              <div className="text-[22px] font-bold text-[#525254]">Play: frame {cur} of 4, {frame.name}</div>
              <FrameView frame={frame} w={560} h={400} fs={26} showParts showHot={false} play onHot={onHot} onBg={onBg} marks={marks} />
            </div>
            <div className="w-[560px] flex flex-col gap-3">
              <div className="rounded-xl bg-white border-2 border-[#E8E2D9] px-5 py-3 text-[26px] leading-[1.2] text-[#222222]">
                <b>Task:</b> a change just arrived. Send it, see it, tell the board. The lecturer clicks.
              </div>
              <div className="rounded-xl bg-white border-2 border-[#E8E2D9] px-5 py-3 text-[24px] leading-[1.25] text-[#525254] min-h-[168px]">
                <div className="font-bold text-[#222222] mb-1">What happened</div>
                {log.length === 0 ? <span className="text-[#B5B0A8]">Nothing clicked yet.</span> : log.map((l, i) => (
                  <div key={`${l}${i}`} className={`${l.startsWith('Wrong') ? 'text-[#C0261B] font-bold' : ''} ${i === 0 ? 'text-[#222222]' : ''}`}>{l}</div>
                ))}
              </div>
              {showHot && (
                <div className="text-[22px] text-[#525254] flex flex-wrap gap-x-4">
                  {frame.parts.filter((p) => p.to).map((p) => <span key={p.id}><b style={{ color: ORANGE }}>Hotspot:</b> {p.text} → {p.to}</span>)}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="h-[72px] flex-shrink-0 rounded-2xl border border-[#FAD6CF] bg-[#FDF5F3] px-6 flex items-center gap-4 text-[28px] leading-[1.2] text-[#222222]">
        <Sparkles className="w-8 h-8 text-[#E5391C] flex-shrink-0" />
        {view === 'edit' ? (
          layer === 0 && cur === 1 && clicks === 0 ? (
            <span><b className="text-[#E5391C]">Think in silence:</b> what is a clickable prototype made of? <span className="text-[24px] text-[#525254]">{LAYER_TEXT[0]}</span></span>
          ) : layer === 3 ? (
            <span>A clickable prototype is just <b>frames + hotspots + links</b>. Nothing else.</span>
          ) : (
            <span>{LAYER_TEXT[layer]}</span>
          )
        ) : wrong > 0 ? (
          <span>A click outside every hotspot is a <b>wrong click</b>: counted and marked. The banner looked pressable but is not a hotspot.</span>
        ) : (
          <span>Play: only <b>hotspots</b> follow a <b>link</b> to the next frame. Clicking elsewhere is a wrong click.</span>
        )}
      </div>
    </div>
  );
};
