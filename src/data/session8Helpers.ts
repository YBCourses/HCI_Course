import type { ActId, ActMeta, SlideType } from '../types';
import type { Content8, Slide8 } from './session8Types';

/** Session 8 acts (minutes: 30 · 30 · 30 · 35 · 15 · 100 = 240). */
export const ACTS_BASE_8: ActMeta[] = [
  { id: 1, title: 'ACT 1 · BRIDGE: THREE PACKS, ONE PROTOTYPE', subtitle: 'What we build from, and what a prototype is for', slidesRange: '', color: '#3b82f6' },
  { id: 2, title: 'ACT 2 · FIDELITY AND PAPER', subtitle: 'The lowest level that answers your question', slidesRange: '', color: '#8b5cf6' },
  { id: 3, title: 'ACT 3 · CLICKABLE: LOW AND MID', subtitle: 'Frames, hotspots, links and states', slidesRange: '', color: '#E5391C' },
  { id: 4, title: 'ACT 4 · HIGH FIDELITY', subtitle: 'The Interface Pack applied, after the flow works', slidesRange: '', color: '#10b981' },
  { id: 5, title: 'ACT 5 · TEST IT QUICKLY', subtitle: 'A task, numbers and a short list of problems', slidesRange: '', color: '#d97736' },
  { id: 6, title: 'ACT 6 · STUDIO: BUILD YOUR PROTOTYPE', subtitle: 'Paper, low, mid and high fidelity in the Lab', slidesRange: '', color: '#059669' },
];

const ACT_LABEL = Object.fromEntries(ACTS_BASE_8.map((a) => [a.id, a.title])) as Record<ActId, string>;

export interface Notes {
  /** minutes */
  t: number;
  points: string[];
  script: string;
  tip: string;
}

/** Same helper as Sessions 2 to 5: slides are pure data; ids are assigned from the order in slidesSession6.ts. */
export const slide8 = (act: ActId, type: SlideType, content: Content8, n: Notes): Slide8 => {
  const h =
    'heading' in content
      ? content.heading
      : content.kind === 'hero'
        ? { title: content.title, subtitle: content.subtitle }
        : content.kind === 'divider'
          ? { title: content.title, subtitle: content.question }
          : { title: '', subtitle: '' };
  return {
    id: 0,
    act,
    actTitle: ACT_LABEL[act],
    title: h.title,
    subtitle: h.subtitle,
    type,
    speakerNotes: {
      timingMin: n.t,
      keyPoints: n.points,
      spokenScriptAdvice: n.script,
      classroomFacilitationTip: n.tip,
    },
    content,
  };
};
