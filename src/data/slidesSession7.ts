import type { ActMeta } from '../types';
import { ACTS_BASE_7 } from './session7Helpers';
import type { Slide7 } from './session7Types';
import { ACT_1_SLIDES } from './session7/act1';
import { ACT_2_SLIDES } from './session7/act2';
import { ACT_3_SLIDES } from './session7/act3';
import { ACT_4_SLIDES } from './session7/act4';
import { ACT_5_SLIDES } from './session7/act5';
import { ACT_6_SLIDES } from './session7/act6';

/**
 * SESSION 7 — Interface (4 hours = 240 minutes). Plan: course/teacher/session7-plan.md.
 * Cases: course/teacher/session4-case.md + session5-case.md + session6-case.md + session7-case.md (Fresh Batch bakery).
 * Same data-driven architecture as Sessions 2 to 6. Slide ids are assigned from the order; act ranges are computed.
 */
const RAW_SLIDES: Slide7[] = [...ACT_1_SLIDES, ...ACT_2_SLIDES, ...ACT_3_SLIDES, ...ACT_4_SLIDES, ...ACT_5_SLIDES, ...ACT_6_SLIDES];

export const SLIDES_DATA_SESSION_7: Slide7[] = RAW_SLIDES.map((s, i) => ({ ...s, id: i + 1 }));

export const ACTS_METADATA_SESSION_7: ActMeta[] = ACTS_BASE_7.map((a) => {
  const ids = SLIDES_DATA_SESSION_7.filter((x) => x.act === a.id).map((x) => x.id);
  return { ...a, slidesRange: ids.length ? `Slides ${ids[0]}–${ids[ids.length - 1]}` : '' };
});
