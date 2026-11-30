import React from 'react';
import type { Custom6Key } from '../../data/session6Types';
import { GulfsDemo } from '../experiments/session6/GulfsDemo';
import { SignifierDemo } from '../experiments/session6/SignifierDemo';
import { MappingDemo } from '../experiments/session6/MappingDemo';
import { ConstraintsDemo } from '../experiments/session6/ConstraintsDemo';
import { FlowBuilderDemo } from '../experiments/session6/FlowBuilderDemo';
import { FeedbackTimingDemo } from '../experiments/session6/FeedbackTimingDemo';
import { StatesDemo } from '../experiments/session6/StatesDemo';
import { ErrorPreventionDemo } from '../experiments/session6/ErrorPreventionDemo';
import { ErrorMessageDemo } from '../experiments/session6/ErrorMessageDemo';
import { ProcessMapDemo } from '../experiments/session4/ProcessMapDemo';

/** Session 6 live demos. Each fills the content box (1824 x ~671 px) and is run by the lecturer. */
export const CUSTOM6: Record<Custom6Key, React.ComponentType> = {
  GulfsDemo,
  SignifierDemo,
  MappingDemo,
  ConstraintsDemo,
  FlowBuilderDemo,
  FeedbackTimingDemo,
  StatesDemo,
  ErrorPreventionDemo,
  ErrorMessageDemo,
  ProcessMapInteraction: () => <ProcessMapDemo here="interaction" />,
};
