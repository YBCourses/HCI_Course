import React from 'react';
import { SlideData } from '../../types';
import { SLIDES_DATA_SESSION_6, ACTS_METADATA_SESSION_6 } from '../../data/slidesSession6';
import type { Content6 } from '../../data/session6Types';
import type { Content3 } from '../../data/session3Types';
import { MAIN_CLASS, SlideFrame, SlideHeading } from '../session2/primitives';
import { renderContent3 } from './SlideRendererSession3';
import { CUSTOM6 } from '../session6/registry';

interface Props {
  slide: SlideData;
  onNextSlide: () => void;
  onOpenTimer: (seconds: number, label: string) => void;
}

/** Draws one piece of Session 6 content (also used by the dev harness): Session 3's renderer plus Session 6's demos. */
export const renderContent6 = (
  c: Content6,
  frame: { actLabel: string; index: number; total: number },
  onNext: () => void,
): React.ReactNode => {
  if (c.kind !== 'custom') return renderContent3(c as Content3, frame, onNext);
  const Demo = CUSTOM6[c.component];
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

/** Session 6 renderer (earlier sessions' renderers are untouched). */
export const SlideRendererSession6: React.FC<Props> = ({ slide, onNextSlide }) => {
  const full = SLIDES_DATA_SESSION_6.find((s) => s.id === slide.id) ?? SLIDES_DATA_SESSION_6[0];
  const act = ACTS_METADATA_SESSION_6.find((a) => a.id === full.act);
  return (
    <>
      {renderContent6(
        full.content,
        { actLabel: act?.title ?? full.actTitle, index: SLIDES_DATA_SESSION_6.indexOf(full) + 1, total: SLIDES_DATA_SESSION_6.length },
        onNextSlide,
      )}
    </>
  );
};
