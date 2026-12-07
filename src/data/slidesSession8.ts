import type { ActMeta } from '../types';
import { ACTS_BASE_8 } from './session8Helpers';
import type { Slide8 } from './session8Types';
import { ACT_1_SLIDES } from './session8/act1';
import { ACT_2_SLIDES } from './session8/act2';
import { ACT_3_SLIDES } from './session8/act3';
import { ACT_4_SLIDES } from './session8/act4';
import { ACT_5_SLIDES } from './session8/act5';
import { ACT_6_SLIDES } from './session8/act6';

/**
 * SESSION 8 — Prototype (4 hours = 240 minutes). Plan: course/teacher/session8-plan.md.
 * Cases: course/teacher/session4-case.md + session5-case.md + session6-case.md + session7-case.md + session8-case.md (Fresh Batch bakery).
 * Same data-driven architecture as Sessions 2 to 7. Slide ids are assigned from the order; act ranges are computed.
 */
const RAW_SLIDES: Slide8[] = [...ACT_1_SLIDES, ...ACT_2_SLIDES, ...ACT_3_SLIDES, ...ACT_4_SLIDES, ...ACT_5_SLIDES, ...ACT_6_SLIDES];

export const SLIDES_DATA_SESSION_8: Slide8[] = RAW_SLIDES.map((s, i) => ({ ...s, id: i + 1 }));

export const ACTS_METADATA_SESSION_8: ActMeta[] = ACTS_BASE_8.map((a) => {
  const ids = SLIDES_DATA_SESSION_8.filter((x) => x.act === a.id).map((x) => x.id);
  return { ...a, slidesRange: ids.length ? `Slides ${ids[0]}–${ids[ids.length - 1]}` : '' };
});
