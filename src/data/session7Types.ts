import type { SlideData } from '../types';
import type { Heading } from './session2Types';
import type { Content3 } from './session3Types';

/** Names of the Session 7 live demos (resolved in components/session7/registry.tsx). */
export type Custom7Key =
  | 'RecapChainDemo'
  | 'ReadingDistanceDemo'
  | 'TypeScaleDemo'
  | 'SpacingDemo'
  | 'VisualWeightDemo'
  | 'ContrastDemo'
  | 'ColourRolesDemo'
  | 'GridDemo'
  | 'TokensDemo'
  | 'ProcessMapInteraction'
  | 'ProcessMapInterface';

/** Session 7 uses every Session 2/3 layout; only its custom demos have their own keys. */
export type Content7 = Exclude<Content3, { kind: 'custom' }> | { kind: 'custom'; heading: Heading; component: Custom7Key };

export interface Slide7 extends SlideData {
  content: Content7;
}
