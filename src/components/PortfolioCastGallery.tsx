import { useRef, useState } from 'react';
import { ArrowUp, ZoomIn } from 'lucide-react';
import catalogue from '../case-studies/tiktok-cast.json';

const root = '/media/bytedance/cast/';

export function PortfolioCastGallery({ onImage }: { onImage: (url: string) => void }) {
  const [showIndex, setShowIndex] = useState(0);
  const [selectedRole, setSelectedRole] = useState(catalogue[0].cast[0].id);
  const roster = useRef<HTMLDivElement>(null);
  const looks = useRef<HTMLElement>(null);
  const show = catalogue[showIndex];
  const current = show.cast.find(({ id }) => id === selectedRole) ?? show.cast[0];

  const chooseShow = (index: number) => {
    setShowIndex(index);
    setSelectedRole(catalogue[index].cast[0].id);
  };

  const chooseRole = (role: string) => {
    setSelectedRole(role);
    if (looks.current && looks.current.getBoundingClientRect().top > window.innerHeight - 130) {
      looks.current.scrollIntoView({ block: 'start' });
      looks.current.focus({ preventScroll: true });
    }
  };

  return (
    <div className="tt-cast">
      <div className="tt-cast-show-nav" role="group" aria-label="题材与剧集">
        {catalogue.map(({ title, genre }, index) => (
          <button type="button" key={title} aria-pressed={index === showIndex} onClick={() => chooseShow(index)}>
            <strong>{genre}</strong>
            <span>{title}</span>
          </button>
        ))}
      </div>
      <div className="tt-cast-intro">
        <h5>{show.title}</h5>
        <p>{show.description}</p>
      </div>
      <div className="tt-cast-roster" role="group" ref={roster} aria-label="阵容角色">
        {show.cast.map((person) => (
          <button key={person.id} type="button" className="tt-cast-person" aria-pressed={person.id === current.id}
            aria-label={`${person.name} · ${person.role}`} onClick={() => chooseRole(person.id)}>
            <img src={root + person.outfits[0].file + '.webp'} alt="" loading="lazy" decoding="async" />
            <span>{person.name}</span>
          </button>
        ))}
      </div>
      <section className="tt-cast-looks" aria-labelledby="tt-cast-current" ref={looks} tabIndex={-1}>
        <div className="tt-cast-looks-head">
          <div>
            <button className="tt-cast-back" type="button" onClick={() => {
              roster.current?.scrollIntoView({ block: 'start' });
              roster.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
            }}><ArrowUp size={13} aria-hidden="true" />返回阵容</button>
            <h5 id="tt-cast-current">{current.name}</h5>
            <p>{current.role}</p>
          </div>
          <p>{current.description}</p>
        </div>
        <div className="tt-cast-look-grid">
          {current.outfits.map(({ file, label }) => (
            <figure key={file} className="tt-work-figure">
              <button type="button" className="tt-work-image" aria-label={`放大查看 ${current.name} · ${label}`}
                onClick={() => onImage(root + file + '.webp')}>
                <img src={root + file + '.webp'} alt={`${current.name} · ${label}`} loading="lazy" decoding="async" />
                <ZoomIn size={15} aria-hidden="true" />
              </button>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
