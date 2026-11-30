import type { ActId, ActMeta, SlideType } from '../types';
import type { Content6, Slide6 } from './session6Types';

/** Session 6 acts (minutes: 30 · 45 · 35 · 45 · 35 · 50 = 240). */
export const ACTS_BASE_6: ActMeta[] = [
  { id: 1, title: 'ACT 1 · FROM STRUCTURE TO BEHAVIOUR', subtitle: 'What happens when someone acts', slidesRange: '', color: '#3b82f6' },
  { id: 2, title: 'ACT 2 · DISCOVERABILITY', subtitle: 'Knowing what can be done and how', slidesRange: '', color: '#8b5cf6' },
  { id: 3, title: 'ACT 3 · TASK FLOWS', subtitle: 'The path from goal to done', slidesRange: '', color: '#E5391C' },
  { id: 4, title: 'ACT 4 · FEEDBACK AND STATES', subtitle: 'The system answers every action', slidesRange: '', color: '#10b981' },
  { id: 5, title: 'ACT 5 · ERRORS AND RECOVERY', subtitle: 'Slips, mistakes and the way back', slidesRange: '', color: '#d97736' },
  { id: 6, title: 'ACT 6 · STUDIO & HANDOFF', subtitle: 'Build and test your Interaction Pack', slidesRange: '', color: '#059669' },
];

const ACT_LABEL = Object.fromEntries(ACTS_BASE_6.map((a) => [a.id, a.title])) as Record<ActId, string>;

export interface Notes {
  /** minutes */
  t: number;
  points: string[];
  script: string;
  tip: string;
}

/** Same helper as Sessions 2 to 5: slides are pure data; ids are assigned from the order in slidesSession6.ts. */
export const slide6 = (act: ActId, type: SlideType, content: Content6, n: Notes): Slide6 => {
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
