import { useRef, useState } from 'react';
import { Clapperboard } from 'lucide-react';
import { featuredFilm, filmChapters, filmScenes } from '../case-studies/tiktok-film-scenes';
import { CustomVideoPlayer } from './CustomVideoPlayer';

const media = '/media/bytedance/expansion/';
const variations = [
  { id: 'detail', label: '主选画面' },
  { id: 'fast', label: '备选画面一' },
  { id: 'reference', label: '备选画面二' },
  { id: 'portrait', label: '表演参考' },
] as const;

const sceneFile = (index: number, take = 'detail') => String(index + 1).padStart(2, '0') + '-' + take;

export function PortfolioFilmGallery({ language }: { language: 'zh' | 'en' }) {
  const [sceneIndex, setSceneIndex] = useState<number | null>(null);
  const [take, setTake] = useState<(typeof variations)[number]>(variations[0]);
  const stage = useRef<HTMLDivElement>(null);
  const scene = sceneIndex === null ? featuredFilm : filmScenes[sceneIndex];
  const chapter = filmChapters.find(({ first, last }) => sceneIndex !== null && sceneIndex >= first && sceneIndex <= last);
  const activeStrip = chapter ?? filmChapters[2];
  const file = sceneIndex === null ? 'featured-film' : sceneFile(sceneIndex, take.id);

  const bringPlayerIntoView = () => {
    if (stage.current && stage.current.getBoundingClientRect().top < 79) {
      stage.current.scrollIntoView({ block: 'start' });
    }
  };
  const selectScene = (index: number | null) => {
    setSceneIndex(index);
    setTake(variations[0]);
    bringPlayerIntoView();
  };
  const selectTake = (next: (typeof variations)[number]) => {
    setTake(next);
    bringPlayerIntoView();
  };

  return (
    <div className="tt-film-gallery">
      <div className="tt-film-stage" ref={stage}>
        <figure className="tt-work-figure tt-film-feature">
          <CustomVideoPlayer key={file} src={media + file + '.mp4'} poster={media + file + '.webp'} language={language} />
          <figcaption>{scene.title}{sceneIndex === null ? ' · 精选剪辑' : ` · ${take.label}`}</figcaption>
        </figure>
        <aside className="tt-film-notes" aria-label="镜头光影与 Prompt">
          <p className="tt-film-chapter">{chapter ? chapter.name : '光影与画风'}</p>
          <h4>{scene.title}</h4>
          <p className="tt-film-direction">{scene.direction}</p>
          <div className="tt-film-prompt">
            <p className="tt-film-prompt-label">镜头 Prompt 示例</p>
            <p>{scene.prompt}</p>
          </div>
        </aside>
      </div>
      <div role="group" className="tt-film-chapters" aria-label="选看影像场景">
        <button type="button" aria-pressed={sceneIndex === null} onClick={() => selectScene(null)}>
          <img src={media + 'featured-film.webp'} alt="" loading="lazy" decoding="async" />
          <span><strong><Clapperboard size={14} aria-hidden="true" /> 光影样片</strong><small>从病房经过星夜，再回到校园</small></span>
        </button>
        {filmChapters.map((item) => (
          <button type="button" key={item.name} aria-pressed={chapter === item} onClick={() => selectScene(item.featured)}>
            <img src={media + item.cover + '.webp'} alt="" loading="lazy" decoding="async" />
            <span><strong>{item.name}</strong><small>{item.light}</small></span>
          </button>
        ))}
      </div>
      <div className="tt-film-shot-list">
        <h4>{activeStrip.name} · 镜头练习</h4>
        <div className="tt-film-scenes" role="group" aria-label={activeStrip.name + '镜头选段'}>
          {filmScenes.slice(activeStrip.first, activeStrip.last + 1).map(({ title }, offset) => {
            const index = activeStrip.first + offset;
            return (
              <button key={title} type="button" aria-pressed={sceneIndex === index} onClick={() => selectScene(index)}>
                <img src={media + sceneFile(index) + '.webp'} alt="" loading="lazy" decoding="async" />
                <span>{title}</span>
              </button>
            );
          })}
        </div>
      </div>
      {sceneIndex !== null && (
        <div className="tt-film-variants">
          <h4>同场镜头素材</h4>
          <div role="group" aria-label="同场镜头素材">
            {variations.map((item) => (
              <button key={item.id} type="button" aria-pressed={take.id === item.id} onClick={() => selectTake(item)}>
                <img src={media + sceneFile(sceneIndex, item.id) + '.webp'} alt="" loading="lazy" decoding="async" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
