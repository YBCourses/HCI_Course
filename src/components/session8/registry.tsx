import React from 'react';
import type { Custom8Key } from '../../data/session8Types';
import { PacksMapDemo } from '../experiments/session8/PacksMapDemo';
import { FidelityLadderDemo } from '../experiments/session8/FidelityLadderDemo';
import { PaperRunDemo } from '../experiments/session8/PaperRunDemo';
import { LinkPlayDemo } from '../experiments/session8/LinkPlayDemo';
import { StatesProtoDemo } from '../experiments/session8/StatesProtoDemo';
import { TokenApplyDemo } from '../experiments/session8/TokenApplyDemo';
import { MicroAnimationDemo } from '../experiments/session8/MicroAnimationDemo';
import { TestSheetDemo } from '../experiments/session8/TestSheetDemo';
import { ProcessMapDemo } from '../experiments/session4/ProcessMapDemo';

/** Session 8 live demos. Each fills the content box (1824 x ~671 px) and is run by the lecturer. */
export const CUSTOM8: Record<Custom8Key, React.ComponentType> = {
  PacksMapDemo,
  FidelityLadderDemo,
  PaperRunDemo,
  LinkPlayDemo,
  StatesProtoDemo,
  TokenApplyDemo,
  MicroAnimationDemo,
  TestSheetDemo,
  ProcessMapPrototype: () => <ProcessMapDemo here="prototype" />,
};
