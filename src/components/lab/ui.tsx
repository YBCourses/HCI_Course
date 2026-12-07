import React from 'react';

export const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { on?: boolean }> = ({ on, className = '', ...p }) => (
  <button
    {...p}
    className={`px-2.5 h-8 rounded-lg border text-[13px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${
      on ? 'bg-[#222] text-white border-[#222]' : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
    } ${className}`}
  />
);

export const Num: React.FC<{ label: string; value: number; onChange: (v: number) => void; min?: number; step?: number }> = ({ label, value, onChange, min = 0, step = 1 }) => (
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

export const Group: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-1.5">
    <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">{title}</div>
    {children}
  </div>
);

export const Select: React.FC<{ value: string; onChange: (v: string) => void; options: [string, string][]; label?: string; className?: string }> = ({ value, onChange, options, label, className = '' }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className={`h-9 px-2 border border-stone-300 rounded-lg text-[13px] bg-white text-stone-800 ${className}`}>
    {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
  </select>
);

export const FONT = "Inter, 'Segoe UI', system-ui, sans-serif";
