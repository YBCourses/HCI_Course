import type { ActId, ActMeta, SlideType } from '../types';
import type { Content7, Slide7 } from './session7Types';

/** Session 7 acts (minutes: 40 · 35 · 35 · 40 · 35 · 55 = 240). */
export const ACTS_BASE_7: ActMeta[] = [
  { id: 1, title: 'ACT 1 · BRIDGE: THE WHOLE STORY SO FAR', subtitle: 'One chain from idea to behaviour', slidesRange: '', color: '#3b82f6' },
  { id: 2, title: 'ACT 2 · TYPE', subtitle: 'Letters people can read from where they stand', slidesRange: '', color: '#8b5cf6' },
  { id: 3, title: 'ACT 3 · SPACE AND HIERARCHY', subtitle: 'What is seen first, and what belongs together', slidesRange: '', color: '#E5391C' },
  { id: 4, title: 'ACT 4 · COLOUR AND CONTRAST', subtitle: 'Colour as information, checked by numbers', slidesRange: '', color: '#10b981' },
  { id: 5, title: 'ACT 5 · GRIDS, LAYOUT AND SYSTEMS', subtitle: 'The invisible structure and named choices', slidesRange: '', color: '#d97736' },
  { id: 6, title: 'ACT 6 · STUDIO & HANDOFF', subtitle: 'Build and test your Interface Pack', slidesRange: '', color: '#059669' },
];

const ACT_LABEL = Object.fromEntries(ACTS_BASE_7.map((a) => [a.id, a.title])) as Record<ActId, string>;

export interface Notes {
  /** minutes */
  t: number;
  points: string[];
  script: string;
  tip: string;
}

/** Same helper as Sessions 2 to 5: slides are pure data; ids are assigned from the order in slidesSession6.ts. */
export const slide7 = (act: ActId, type: SlideType, content: Content7, n: Notes): Slide7 => {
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
