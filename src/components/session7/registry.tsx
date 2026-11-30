import React from 'react';
import type { Custom7Key } from '../../data/session7Types';
import { RecapChainDemo } from '../experiments/session7/RecapChainDemo';
import { ReadingDistanceDemo } from '../experiments/session7/ReadingDistanceDemo';
import { TypeScaleDemo } from '../experiments/session7/TypeScaleDemo';
import { SpacingDemo } from '../experiments/session7/SpacingDemo';
import { VisualWeightDemo } from '../experiments/session7/VisualWeightDemo';
import { ContrastDemo } from '../experiments/session7/ContrastDemo';
import { ColourRolesDemo } from '../experiments/session7/ColourRolesDemo';
import { GridDemo } from '../experiments/session7/GridDemo';
import { TokensDemo } from '../experiments/session7/TokensDemo';
import { ProcessMapDemo } from '../experiments/session4/ProcessMapDemo';

/** Session 7 live demos. Each fills the content box (1824 x ~671 px) and is run by the lecturer. */
export const CUSTOM7: Record<Custom7Key, React.ComponentType> = {
  RecapChainDemo,
  ReadingDistanceDemo,
  TypeScaleDemo,
  SpacingDemo,
  VisualWeightDemo,
  ContrastDemo,
  ColourRolesDemo,
  GridDemo,
  TokensDemo,
  ProcessMapInteraction: () => <ProcessMapDemo here="interaction" />,
  ProcessMapInterface: () => <ProcessMapDemo here="interface" />,
};
