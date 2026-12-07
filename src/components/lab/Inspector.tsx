import React, { useState } from 'react';
import { Copy, Trash2, X } from 'lucide-react';
import { ColourPicker } from '../workshop/Colour';
import { Doc, FONTS, Frame, KIND_INFO, Part, RATIOS, ROLES, SPACING_SCALE, STATES, STATE_HINT, StateId, TOKEN_COLOURS, TOKEN_HELP, TokenColour, Tokens, scaleOf } from './model';
import { Btn, Group, Num, Select } from './ui';

interface PartProps {
  doc: Doc;
  frame: Frame;
  state: StateId;
  part: Part | null;
  patch: (c: Partial<Part>, key?: string) => void;
  setOverride: (partId: string, o: { text?: string; hide?: boolean }) => void;
  onDup: () => void;
  onDel: () => void;
  onFront: (up: boolean) => void;
}

export const PartInspector: React.FC<PartProps> = ({ doc, frame, state, part, patch, setOverride, onDup, onDel, onFront }) => {
  if (!part) return <p className="text-[13px] text-stone-500">Click a part on the screen, or add one from the left, to edit it here. Frames, parts and links are saved in this browser.</p>;
  const scale = scaleOf(doc.tokens);
  const ov = state !== 'ready' ? frame.states[state]?.[part.id] : undefined;
  const text = ov?.text ?? part.text;
  const isArea = part.kind === 'area';
  return (
    <div className="space-y-4" data-testid="part-inspector">
      <div className="flex items-center gap-1.5">
        <div className="font-bold text-[15px] flex-1">{KIND_INFO[part.kind].label}</div>
        <Btn onClick={() => onFront(false)} title="Send backward">↓</Btn>
        <Btn onClick={() => onFront(true)} title="Bring forward">↑</Btn>
        <Btn onClick={onDup} title="Duplicate"><Copy className="w-4 h-4" /></Btn>
        <Btn onClick={onDel} title="Delete"><Trash2 className="w-4 h-4" /></Btn>
      </div>
      {!isArea && (
        <Group title={state === 'ready' ? 'Words' : `Words in the "${STATE_HINT[state]}" state`}>
          <textarea
            value={text}
            onChange={(e) => (state === 'ready' ? patch({ text: e.target.value }, 'text') : setOverride(part.id, { text: e.target.value }))}
            rows={3}
            className="w-full p-2 border border-stone-300 rounded-lg text-[14px]"
            aria-label="Words"
          />
          {state !== 'ready' && (
            <>
              <p className="text-[12px] text-stone-500">Only this state changes. Position and look stay the same in every state.</p>
              <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                <input type="checkbox" checked={!!ov?.hide} onChange={(e) => setOverride(part.id, { hide: e.target.checked })} className="w-4 h-4" />
                Hide this part in this state
              </label>
            </>
          )}
        </Group>
      )}
      <Group title="Position and size (px)">
        <div className="grid grid-cols-4 gap-1.5">
          <Num label="X" value={part.x} onChange={(v) => patch({ x: v })} />
          <Num label="Y" value={part.y} onChange={(v) => patch({ y: v })} />
          <Num label="W" value={part.w} min={16} onChange={(v) => patch({ w: v })} />
          <Num label="H" value={part.h} min={16} onChange={(v) => patch({ h: v })} />
        </div>
      </Group>
      {!isArea && (
        <>
          <Group title="Text (MID and HIGH; LOW uses one size)">
            <div className="flex items-end gap-1.5">
              <Num label="Size (px)" value={part.size} min={8} onChange={(v) => patch({ size: v })} />
              <Btn onClick={() => patch({ size: Math.max(8, part.size - 1) }, 'size')}>−</Btn>
              <Btn onClick={() => patch({ size: part.size + 1 }, 'size')}>+</Btn>
            </div>
            <div className="flex flex-wrap gap-1 items-center">
              <span className="text-[11px] text-stone-500">Your scale:</span>
              {scale.map((s) => <Btn key={s} on={part.size === s} onClick={() => patch({ size: s })}>{s}</Btn>)}
            </div>
            <div className="flex flex-wrap gap-1 items-center">
              <span className="text-[11px] text-stone-500 w-12">Weight</span>
              {[400, 600, 700].map((w) => <Btn key={w} on={part.weight === w} onClick={() => patch({ weight: w })}>{w}</Btn>)}
            </div>
            <div className="flex gap-1 items-center">
              <span className="text-[11px] text-stone-500 w-12">Align</span>
              {(['left', 'center', 'right'] as const).map((a) => <Btn key={a} on={part.align === a} onClick={() => patch({ align: a })}>{a}</Btn>)}
            </div>
          </Group>
          <Group title="Space">
            <div className="flex flex-wrap gap-1 items-center">
              <span className="text-[11px] text-stone-500 w-12">Padding</span>
              <Btn on={part.pad === undefined} onClick={() => patch({ pad: undefined })} title="Use the style (HIGH: your inside-space token)">auto</Btn>
              {[0, ...SPACING_SCALE].map((s) => <Btn key={s} on={part.pad === s} onClick={() => patch({ pad: s })}>{s}</Btn>)}
            </div>
            <div className="grid grid-cols-2 gap-1.5 items-end">
              <Num label="Padding (free)" value={part.pad ?? 0} onChange={(v) => patch({ pad: v })} />
              <Num label="Corner radius" value={part.radius ?? 0} onChange={(v) => patch({ radius: v })} />
            </div>
            <Btn onClick={() => patch({ radius: undefined })}>Radius from my token</Btn>
          </Group>
          <Group title="Design of this part only (HIGH)">
            {part.kind === 'input' ? <p className="text-[13px] text-stone-600">Fill: <b>white</b> (input boxes are always white, so people can see where to type).</p> : <PartColour label="Fill" value={part.fill || ''} onPick={(h) => patch({ fill: h }, 'fill')} />}
            <PartColour label="Text" value={part.ink || ''} onPick={(h) => patch({ ink: h }, 'ink')} />
            <PartColour label="Border" value={part.edge || ''} onPick={(h) => patch({ edge: h }, 'edge')} />
            <div className="flex flex-wrap gap-1 items-center">
              <span className="text-[11px] text-stone-500 w-12">Border</span>
              <Btn on={part.borderW === undefined} onClick={() => patch({ borderW: undefined })}>auto</Btn>
              {[0, 1, 2, 4, 6, 8].map((b) => <Btn key={b} on={part.borderW === b} onClick={() => patch({ borderW: b })}>{b}</Btn>)}
            </div>
            <div className="flex flex-wrap gap-1 items-center">
              <span className="text-[11px] text-stone-500 w-12">Font</span>
              <Btn on={!part.font} onClick={() => patch({ font: undefined })}>auto</Btn>
              {(Object.keys(FONTS) as (keyof typeof FONTS)[]).map((f) => <Btn key={f} on={part.font === f} onClick={() => patch({ font: f })}>{FONTS[f].label}</Btn>)}
            </div>
            <div className="flex flex-wrap gap-1 items-center">
              <span className="text-[11px] text-stone-500 w-12">Line</span>
              <Btn on={!part.lh} onClick={() => patch({ lh: undefined })}>auto</Btn>
              {[1, 1.2, 1.4, 1.6, 2].map((l) => <Btn key={l} on={part.lh === l} onClick={() => patch({ lh: l })}>{l}</Btn>)}
            </div>
            <div className="flex flex-wrap gap-1 items-center">
              <span className="text-[11px] text-stone-500 w-12">Text at</span>
              <Btn on={!part.valign} onClick={() => patch({ valign: undefined })}>auto</Btn>
              {(['top', 'middle', 'bottom'] as const).map((v) => <Btn key={v} on={part.valign === v} onClick={() => patch({ valign: v })}>{v}</Btn>)}
            </div>
            <label className="flex items-center gap-2 text-[13px] cursor-pointer">
              <input type="checkbox" checked={!!part.shadow} onChange={(e) => patch({ shadow: e.target.checked })} className="w-4 h-4" />
              Soft shadow
            </label>
            <p className="text-[12px] text-stone-500">Changes only this part, and only in HIGH. Clear a colour (x) or pick "auto" to go back to the style.</p>
          </Group>
          <Group title="Role (used in HIGH)">
            <div className="flex flex-wrap gap-1">
              {ROLES.map((r) => <Btn key={r} on={part.role === r} onClick={() => patch({ role: r })}>{r}</Btn>)}
            </div>
            <p className="text-[12px] text-stone-500">A role picks one of your palette colours in HIGH. Changing a palette colour in the Tokens tab changes every part that uses it. To colour just this part, use the "Design of this part only" box above.</p>
          </Group>
        </>
      )}
      <Group title="Hotspot">
        {!isArea && (
          <label className="flex items-center gap-2 text-[13px] cursor-pointer">
            <input type="checkbox" checked={part.hot} onChange={(e) => patch({ hot: e.target.checked })} className="w-4 h-4" />
            Clickable (a hotspot)
          </label>
        )}
        {part.hot && (
          <div className="space-y-1.5">
            <div className="text-[12px] text-stone-600">Go to frame</div>
            <Select value={part.to} onChange={(v) => patch({ to: v })} label="Go to frame" className="w-full" options={[['', 'Stay on this frame'], ...doc.frames.map((f) => [f.id, f.name] as [string, string])]} />
            <div className="text-[12px] text-stone-600">Then show this state (optional)</div>
            <Select value={part.setState} onChange={(v) => patch({ setState: v as StateId | '' })} label="Then show state" className="w-full" options={[['', 'No state change'], ...STATES.map((s) => [s, STATE_HINT[s]] as [string, string])]} />
          </div>
        )}
      </Group>
    </div>
  );
};

/* ------------------------------------------------------------ tokens */

const PartColour: React.FC<{ label: string; value: string; onPick: (h: string) => void }> = ({ label, value, onPick }) => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setOpen(!open)} aria-label={`Part ${label}`} className="flex-1 flex items-center gap-2 h-10 px-2 border border-stone-300 rounded-lg bg-white hover:border-stone-500 cursor-pointer">
          <span className="w-6 h-6 rounded border border-stone-400 flex-none" style={{ background: value || 'repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 50% / 8px 8px' }} />
          <span className="text-[13px] text-stone-700 flex-1 text-left">{label}: <b>{value ? value.toUpperCase() : 'from role'}</b></span>
        </button>
        {value && <button onClick={() => onPick('')} aria-label={`Clear part ${label}`} className="text-stone-400 hover:text-red-600 cursor-pointer"><X className="w-4 h-4" /></button>}
      </div>
      {open && (
        <div className="mt-1.5 border border-stone-200 rounded-xl p-2.5 space-y-2">
          <ColourPicker value={value || '#808080'} onChange={onPick} />
          <Btn onClick={() => setOpen(false)} className="w-full">Close</Btn>
        </div>
      )}
    </div>
  );
};

const RoleColour: React.FC<{ name: TokenColour; value: string; onPick: (h: string) => void }> = ({ name, value, onPick }) => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setOpen(!open)} aria-label={`Colour ${name}`} className="flex-1 flex items-center gap-2 h-10 px-2 border border-stone-300 rounded-lg bg-white hover:border-stone-500 cursor-pointer">
          <span className="w-6 h-6 rounded border border-stone-400 flex-none" style={{ background: value || 'repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 50% / 8px 8px' }} />
          <span className="text-[13px] text-stone-700 flex-1 text-left">{TOKEN_HELP[name]}: <b>{value ? value.toUpperCase() : 'not chosen yet'}</b></span>
        </button>
        {value && <button onClick={() => onPick('')} aria-label={`Clear ${name}`} className="text-stone-400 hover:text-red-600 cursor-pointer"><X className="w-4 h-4" /></button>}
      </div>
      {open && (
        <div className="mt-1.5 border border-stone-200 rounded-xl p-2.5 space-y-2">
          <ColourPicker value={value || '#808080'} onChange={onPick} />
          <Btn onClick={() => setOpen(false)} className="w-full">Close</Btn>
        </div>
      )}
    </div>
  );
};

export const TokensPanel: React.FC<{ tokens: Tokens; edit: (key: string, fn: (t: Tokens) => Tokens) => void }> = ({ tokens, edit }) => {
  const scale = scaleOf(tokens);
  return (
    <div className="space-y-4" data-testid="tokens-panel">
      <p className="text-[12px] text-stone-500">Your tokens. They show in HIGH only, so switching is never destructive. Colours start empty: choose your own. A palette colour is shared: changing it changes every part that uses it. "background" is the screen only; "surface" and "line" colour the parts (buttons, chips, banners, cards; input boxes are always white) without touching the screen. To colour one part only, select it and use "Design of this part only" in the Part tab.</p>
      <Group title="Palette roles">
        {TOKEN_COLOURS.map((k) => (
          <RoleColour key={k} name={k} value={tokens.colours[k]} onPick={(h) => edit('c' + k, (t) => ({ ...t, colours: { ...t.colours, [k]: h } }))} />
        ))}
      </Group>
      <Group title="Type scale">
        <div className="flex gap-1 items-center flex-wrap">
          <span className="text-[11px] text-stone-500 w-12">Base</span>
          {[12, 14, 16, 18, 20, 24, 28, 32, 40].map((b) => <Btn key={b} on={tokens.base === b} onClick={() => edit('base', (t) => ({ ...t, base: b }))}>{b}</Btn>)}
        </div>
        <div className="flex gap-1 items-center flex-wrap">
          <span className="text-[11px] text-stone-500 w-12">Ratio</span>
          {RATIOS.map((r) => <Btn key={r} on={tokens.ratio === r} onClick={() => edit('ratio', (t) => ({ ...t, ratio: r }))}>{r}</Btn>)}
        </div>
        <div className="space-y-0.5 pt-1">
          {[...scale].reverse().map((s, i) => (
            <div key={s} className="flex items-baseline gap-3 border-b border-stone-100 pb-0.5">
              <span className="w-12 text-[12px] text-stone-500 tabular-nums">{s}px</span>
              <span style={{ fontSize: Math.min(s, 40), lineHeight: 1.2, fontWeight: i < 2 ? 700 : 400 }}>Seen 03:41</span>
            </div>
          ))}
        </div>
      </Group>
      <Group title="Spacing scale">
        <div className="flex flex-wrap gap-1 items-center">
          <span className="text-[11px] text-stone-500 w-12">Inside</span>
          {SPACING_SCALE.map((s) => <Btn key={s} on={tokens.inside === s} onClick={() => edit('inside', (t) => ({ ...t, inside: s }))}>{s}</Btn>)}
        </div>
        <p className="text-[12px] text-stone-500">Scale: {SPACING_SCALE.join(', ')}. Small inside things, bigger between things.</p>
      </Group>
      <Group title="Radius">
        <div className="flex flex-wrap gap-1 items-center">
          {[0, 4, 8, 12, 16, 24].map((s) => <Btn key={s} on={tokens.radius === s} onClick={() => edit('radius', (t) => ({ ...t, radius: s }))}>{s}</Btn>)}
        </div>
      </Group>
    </div>
  );
};
