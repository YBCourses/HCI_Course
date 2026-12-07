import React from 'react';
import { SlideData } from '../../types';
import { SLIDES_DATA_SESSION_8, ACTS_METADATA_SESSION_8 } from '../../data/slidesSession8';
import type { Content8 } from '../../data/session8Types';
import type { Content3 } from '../../data/session3Types';
import { MAIN_CLASS, SlideFrame, SlideHeading } from '../session2/primitives';
import { renderContent3 } from './SlideRendererSession3';
import { CUSTOM8 } from '../session8/registry';

interface Props {
  slide: SlideData;
  onNextSlide: () => void;
  onOpenTimer: (seconds: number, label: string) => void;
}

/** Draws one piece of Session 8 content (also used by the dev harness): Session 3's renderer plus Session 8's demos. */
export const renderContent8 = (
  c: Content8,
  frame: { actLabel: string; index: number; total: number },
  onNext: () => void,
): React.ReactNode => {
  if (c.kind !== 'custom') return renderContent3(c as Content3, frame, onNext);
  const Demo = CUSTOM8[c.component];
  return (
    <SlideFrame actLabel={frame.actLabel} index={frame.index} total={frame.total}>
      <main className={MAIN_CLASS}>
        <SlideHeading heading={c.heading} />
        <div className="flex-1 min-h-0 flex flex-col">
          <Demo />
        </div>
      </main>
    </SlideFrame>
  );
};

/** Session 8 renderer (earlier sessions' renderers are untouched). */
export const SlideRendererSession8: React.FC<Props> = ({ slide, onNextSlide }) => {
  const full = SLIDES_DATA_SESSION_8.find((s) => s.id === slide.id) ?? SLIDES_DATA_SESSION_8[0];
  const act = ACTS_METADATA_SESSION_8.find((a) => a.id === full.act);
  return (
    <>
      {renderContent8(
        full.content,
        { actLabel: act?.title ?? full.actTitle, index: SLIDES_DATA_SESSION_8.indexOf(full) + 1, total: SLIDES_DATA_SESSION_8.length },
        onNextSlide,
      )}
    </>
  );
};
