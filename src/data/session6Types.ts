import type { SlideData } from '../types';
import type { Heading } from './session2Types';
import type { Content3 } from './session3Types';

/** Names of the Session 6 live demos (resolved in components/session6/registry.tsx). */
export type Custom6Key =
  | 'GulfsDemo'
  | 'SignifierDemo'
  | 'MappingDemo'
  | 'ConstraintsDemo'
  | 'FlowBuilderDemo'
  | 'FeedbackTimingDemo'
  | 'StatesDemo'
  | 'ErrorPreventionDemo'
  | 'ErrorMessageDemo'
  | 'ProcessMapInteraction';

/** Session 6 uses every Session 2/3 layout; only its custom demos have their own keys. */
export type Content6 = Exclude<Content3, { kind: 'custom' }> | { kind: 'custom'; heading: Heading; component: Custom6Key };

export interface Slide6 extends SlideData {
  content: Content6;
}
