import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { crateVideoCases, subjectEditFrames } from '../case-studies/tiktok-crate-video';
import type { CaseMedia } from '../case-studies/tiktok-crate-video';
import { CustomVideoPlayer } from './CustomVideoPlayer';

interface Props {
  language: 'zh' | 'en';
  onImage: (src: string) => void;
}

function renderCaseFigure(item: CaseMedia, { onImage, language }: Props) {
  return (
    <figure key={item.src} className={`tt-work-figure tt-crate-figure tt-crate-${item.kind}`}>
      {item.kind === 'video' ? (
        <CustomVideoPlayer src={item.src} poster={item.poster} language={language} showWatermark={false}
          aspectRatio={item.portrait ? 'aspect-[9/16]' : 'aspect-video'} />
      ) : (
        <button type="button" className="tt-work-image" aria-label={`放大查看 ${item.caption}`} onClick={() => onImage(item.src)}>
          <img src={item.src} alt={item.caption} decoding="async" />
          <ZoomIn size={14} aria-hidden="true" />
        </button>
      )}
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

function SubjectEditComparison(props: Props) {
  const [selected, setSelected] = useState(0);
  return (
    <section className="tt-crate-frame-comparison" aria-labelledby="tt-crate-frames-title">
      <div className="tt-crate-frame-head">
        <h5 id="tt-crate-frames-title">同一时点对照</h5>
        <div role="group" aria-label="选择对照时点" className="tt-work-step-nav">
          {subjectEditFrames.map((frame, index) => (
            <button key={frame.name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{frame.name}</button>
          ))}
        </div>
      </div>
      <div className="tt-crate-media tt-crate-pair" aria-live="polite">
        {subjectEditFrames[selected].frames.map((item) => renderCaseFigure(item, props))}
      </div>
    </section>
  );
}

export function CrateVideoCases(props: Props) {
  const [active, setActive] = useState(() => {
    const requested = new URLSearchParams(window.location.search).get('case');
    return crateVideoCases.find((item) => item.id === requested) ?? crateVideoCases[0];
  });

  return (
    <div className="tt-crate-workbench">
      <div className="tt-crate-picker" role="group" aria-label="选择 Crate 视频案例">
        {crateVideoCases.map((item) => (
          <button type="button" key={item.id} aria-pressed={item === active} onClick={() => setActive(item)}>
            <img src={`/media/bytedance/crate-video/${item.cover}.webp`} alt="" />
            <strong>{item.label}</strong>
          </button>
        ))}
      </div>

      <section className="tt-crate-case" key={active.id} aria-labelledby="tt-crate-case-title">
        <header className="tt-crate-case-head" aria-live="polite">
          <p>{active.credit}</p>
          <h4 id="tt-crate-case-title">{active.title}</h4>
          <p>{active.description}</p>
        </header>
        <div className={`tt-crate-media tt-crate-${active.layout ?? 'pair'}`}>
          {active.media.map((item) => renderCaseFigure(item, props))}
        </div>
        <dl className="tt-work-method-row tt-crate-steps">
          {active.steps.map(([title, description]) => (
            <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
          ))}
        </dl>
        {active.id === 'subject' && <SubjectEditComparison {...props} />}
        {active.details && (
          <div className="tt-crate-media tt-crate-detail">
            {active.details.map((item) => renderCaseFigure(item, props))}
          </div>
        )}
      </section>
    </div>
  );
}
