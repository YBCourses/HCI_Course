import React, { useEffect, useState } from 'react';
import { Swatch, hexToHsl, hslToHex, isHex, newId } from './model';

const Slider: React.FC<{ label: string; value: number; max: number; onChange: (v: number) => void; track: string }> = ({ label, value, max, onChange, track }) => (
  <label className="flex items-center gap-2 text-[13px] text-stone-600">
    <span className="w-4 font-bold">{label}</span>
    <input
      type="range"
      min={0}
      max={max}
      value={Math.round(value)}
      onChange={(e) => onChange(Number(e.target.value))}
      className="flex-1 h-3 rounded-full appearance-none cursor-pointer"
      style={{ background: track }}
    />
    <span className="w-8 text-right tabular-nums">{Math.round(value)}</span>
  </label>
);

/** A free colour picker: native picker, hex field and hue / saturation / lightness sliders. */
export const ColourPicker: React.FC<{ value: string; onChange: (hex: string) => void }> = ({ value, onChange }) => {
  const [h, s, l] = hexToHsl(isHex(value) ? value : '#808080');
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <input type="color" value={isHex(value) ? value : '#808080'} onChange={(e) => onChange(e.target.value)} className="w-14 h-10 p-0 border border-stone-300 rounded cursor-pointer bg-transparent" aria-label="Colour picker" />
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const v = e.target.value.startsWith('#') ? e.target.value : '#' + e.target.value;
            if (isHex(v)) onChange(v.toLowerCase());
          }}
          className="flex-1 h-10 px-2 border border-stone-300 rounded font-mono text-[14px] uppercase"
          aria-label="Hex colour"
          spellCheck={false}
        />
      </div>
      <Slider label="H" value={h} max={360} onChange={(v) => onChange(hslToHex(v, s, l))} track="linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)" />
      <Slider label="S" value={s} max={100} onChange={(v) => onChange(hslToHex(h, v, l))} track={`linear-gradient(90deg,${hslToHex(h, 0, l)},${hslToHex(h, 100, l)})`} />
      <Slider label="L" value={l} max={100} onChange={(v) => onChange(hslToHex(h, s, v))} track={`linear-gradient(90deg,#000,${hslToHex(h, s, 50)},#fff)`} />
    </div>
  );
};

/** A colour control for one property: shows the colour, opens a popover with the team's palette and the free picker. */
export const ColourField: React.FC<{
  label: string;
  value: string;
  swatches: Swatch[];
  allowNone?: boolean;
  onPick: (hex: string) => void;
  onSave: (s: Swatch) => void;
}> = ({ label, value, swatches, allowNone, onPick, onSave }) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const named = swatches.find((s) => s.hex.toLowerCase() === value.toLowerCase());
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-2 h-10 px-2 border border-stone-300 rounded-lg bg-white hover:border-stone-500 cursor-pointer"
      >
        <span className="w-6 h-6 rounded border border-stone-400 flex-none" style={{ background: value || 'repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 50% / 8px 8px' }} />
        <span className="text-[13px] text-stone-700 flex-1 text-left truncate">
          {label}: <b>{value ? named?.name || value.toUpperCase() : 'none'}</b>
        </span>
      </button>
      {open && (
        <div className="absolute z-30 right-0 mt-1 w-[280px] bg-white border border-stone-300 rounded-xl shadow-xl p-3 space-y-3">
          {swatches.length > 0 ? (
            <div>
              <div className="text-[12px] font-bold text-stone-500 uppercase mb-1">Your palette</div>
              <div className="flex flex-wrap gap-1.5">
                {swatches.map((s) => (
                  <button key={s.id} title={`${s.name} ${s.hex}`} onClick={() => onPick(s.hex)} className={`w-8 h-8 rounded border-2 cursor-pointer ${s.hex.toLowerCase() === value.toLowerCase() ? 'border-blue-600' : 'border-stone-300'}`} style={{ background: s.hex }} />
                ))}
              </div>
            </div>
          ) : (
            <div className="text-[12px] text-stone-500">Your palette is empty. Pick a colour below, then save it.</div>
          )}
          {allowNone && (
            <button onClick={() => onPick('')} className="text-[13px] px-2 py-1 border border-stone-300 rounded hover:bg-stone-100 cursor-pointer">
              No colour
            </button>
          )}
          <ColourPicker value={value || '#808080'} onChange={onPick} />
          <div className="flex gap-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name (e.g. calm teal)" className="flex-1 h-9 px-2 border border-stone-300 rounded text-[13px]" />
            <button
              onClick={() => {
                if (!value) return;
                onSave({ id: newId('c'), name: name.trim() || value.toUpperCase(), hex: value.toLowerCase() });
                setName('');
              }}
              className="px-3 h-9 rounded bg-stone-800 text-white text-[13px] font-bold cursor-pointer"
            >
              Save
            </button>
          </div>
          <button onClick={() => setOpen(false)} className="w-full h-9 rounded border border-stone-300 text-[13px] font-semibold hover:bg-stone-100 cursor-pointer">
            Close
          </button>
        </div>
      )}
    </div>
  );
};
