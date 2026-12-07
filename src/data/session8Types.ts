import type { SlideData } from '../types';
import type { Heading } from './session2Types';
import type { Content3 } from './session3Types';

/** Names of the Session 8 live demos (resolved in components/session8/registry.tsx). */
export type Custom8Key =
  | 'PacksMapDemo'
  | 'FidelityLadderDemo'
  | 'PaperRunDemo'
  | 'LinkPlayDemo'
  | 'StatesProtoDemo'
  | 'TokenApplyDemo'
  | 'MicroAnimationDemo'
  | 'TestSheetDemo'
  | 'ProcessMapPrototype';

/** Session 8 uses every Session 2/3 layout; only its custom demos have their own keys. */
export type Content8 = Exclude<Content3, { kind: 'custom' }> | { kind: 'custom'; heading: Heading; component: Custom8Key };

export interface Slide8 extends SlideData {
  content: Content8;
}
