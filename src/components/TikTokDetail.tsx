import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { ArrowDownRight, ArrowRight, Clapperboard, Images, Layers3, LayoutGrid, Pause, Play, Sparkles, ZoomIn } from 'lucide-react';
import { CustomVideoPlayer } from './CustomVideoPlayer';
import { PortfolioCastGallery } from './PortfolioCastGallery';
import { CrateVideoCases } from './CrateVideoCases';
import { PortfolioFilmGallery } from './PortfolioFilmGallery';
import { useExperienceTabHistory } from '../utils/experienceTabHistory';
import './TikTokDetail.css';

const AiVideoWorkflowShowcase = lazy(() =>
  import('./AiVideoWorkflowShowcase').then((module) => ({ default: module.AiVideoWorkflowShowcase }))
);

type Tab = 'overview' | 'assets' | 'drama' | 'crate' | 'visual' | 'video-cases';
type Stills = readonly (readonly [src: string, caption: string, width?: number, height?: number])[];
interface MediaProps {
  language: 'zh' | 'en';
  setLightboxUrl: (url: string) => void;
}

const media = '/media/bytedance/';
const image = '/images/';
const tabs = [
  { id: 'overview', label: '经历概览', icon: LayoutGrid },
  { id: 'assets', label: '剧集资产库', icon: Layers3 },
  { id: 'drama', label: 'AI 短剧制作', icon: Clapperboard },
  { id: 'crate', label: 'Crate 创作工作流', icon: Sparkles },
  { id: 'video-cases', label: 'AI 创意 Skill 设计', icon: Clapperboard },
  { id: 'visual', label: '美术设计与创意', icon: Images },
] as const;

const tabIds = tabs.map(({ id }) => id);

const look = (file: string, caption: string) => [media + file + '.webp', caption] as const;

const projects = [
  {
    tab: 'assets', title: '剧集资产库', summary: '把人物参考、定妆和分场妆造做成可检索、可调用的生产素材。',
    still: look('cast/tristan-1', '《I Closed the Portal After the Knight Betrayed Me》角色档案'),
  },
  {
    tab: 'drama', title: 'AI 短剧制作', summary: '从光影样片到镜头 Prompt，看病房、星夜和校园如何呈现不同情绪。',
    still: look('expansion/featured-film', 'AI 短剧光影样片'),
  },
  {
    tab: 'crate', title: 'Crate 创作工作流', summary: '用参考图起镜，控制表演和运镜，定点修改画面，再进入剪辑交付。',
    still: look('crate-video/tvc', 'Crate 折叠屏视频广告'),
  },
  {
    tab: 'visual', title: '美术设计与创意', summary: '把市场主题落成主视觉、角色延展、标题与动效物料。',
    still: [image + '20260823004543750.webp', '美区万圣节主视觉'],
  },
] as const;

const castingFlow = [
  ['拆剧本', '按场次整理人物身份、关系、外观和出镜状态。先找会贯穿全剧的人物，也给独立承担剧情的配角留出位置。'],
  ['找参考', '在人物库内先筛真人或动画、年龄等基本条件，再结合角色身份和气质找三张参考。候选贴合度接近时，优先选不同来源。'],
  ['定基础形象', '把三张参考里的发型、剪裁、体态或光影拆开取用，按剧本生成一个新的形象。从正面肖像或全身卡确认人物。'],
  ['让造型跟剧情走', '同一角色保留面貌、体态和穿衣习惯，再按不同场合设计妆发、衣着和状态。连续场次沿用同一件衣服。'],
] as const;

const productionSteps = [
  {
    label: '剧本拆解', title: '把文本拆成可开拍的场次',
    desc: '先理清角色动机、关键冲突和反转。把大段背景信息改成能在镜头里发生的动作、对白和反应，定下整部剧的影调。',
    stills: [[image + '20260823001446451.webp', '剧本适配工作区'], [image + '20260823001507538.webp', '分场拆解路径']],
  },
  {
    label: '资产提取', title: '找出需要反复出现的角色、场景和道具',
    desc: '从情节中整理出镜人物、空间与叙事道具。例如餐厅既是故事发生的地方，也要交代柜台、座位和走位。支票则承担剧情反转，要为特写准备可读的版式。',
    stills: [[image + '20260823001518936.webp', '人物与关键元素提取'], [image + '20260823001856907.webp', '餐厅空间资产']],
  },
  {
    label: '视觉定型', title: '用人物卡和空间参考稳住跨镜头画面',
    desc: '按统一光线和视角制作全身三视图与人物肖像。分镜调用同一套资产图，近景看脸，远景对照体型和服装。',
    stills: [[image + '20260823001653241.webp', '人物全身三视图与肖像'], [image + '20260823001704016.webp', '另一角色的造型资产'], [image + '20260823001714194.webp', '西装角色的全身与脸部参考']],
  },
  {
    label: '分集节奏', title: '把一集安排成能被感知的情绪转折',
    desc: '给每段戏安排起点、转折和落点。把对白之间的停顿、反应镜头和集尾悬念放入细纲，用来控制剪辑与生成时长。',
    stills: [[image + '20260823001957652.webp', '分集细纲工作区'], [image + '20260823002030902.webp', '角色的情绪变化轨迹']],
  },
  {
    label: '逐镜分镜', title: '从细纲落实到机位、景别和表演',
    desc: '用建立镜头交代空间，特写留给关键道具和表情，反应镜头承接冲突。把人物方向、视线和道具位置写进分镜，让相邻镜头接得上。',
    stills: [[image + '20260823002101029.webp', '分镜编排节点'], [image + '20260823002116107.webp', '镜头与首帧的对应关系']],
  },
  {
    label: '镜头生成', title: '把镜头要求写成模型能执行的输入',
    desc: '为每组镜头绑定定妆参考、场景和关键动作。把机位、景别、运镜、台词和表演节奏拆开描述，生成后按同一场戏检查动作与轴线衔接。',
    stills: [[image + '20260823002153746.webp', '视频提示词与角色参考绑定']],
  },
  {
    label: '成片与宣发', title: '从镜头片段到剪辑、封面和发布物料',
    desc: '把生成片段按剧情顺序组接，加对白、字幕和配乐。封面提取人物关系和剧情钩子，按竖屏画幅设计，让成片与封面保持相同的影调。',
    stills: [[image + '20260823002455683.webp', '从人物资产到封面的画布'], [image + '20260823002523720.webp', '竖屏发布海报']],
  },
] as const;

const marketVisuals = [
  [image + '20260823004513076.webp', '美区 · 冬日壁炉'],
  [image + '20260823004534552.webp', '美区 · 限时榜单'],
  [image + '20260823004543750.webp', '美区 · 万圣节活动'],
  [image + '20260823004554431.webp', '巴西 · 宝石收集活动'],
  [image + '20260823004603275.webp', '日本 · 邀请活动'],
  [image + '20260823004611443.webp', 'IP 角色 · Din Din'],
] as const;

function Block({ title, children, description, id }: { title: string; children: ReactNode; description?: string; id?: string }) {
  return (
    <section className="tt-work-block" id={id} tabIndex={id ? -1 : undefined}>
      <div className="tt-work-block-head">
        <h4>{title}</h4>
        {description && <p>{description}</p>}
      </div>
      {children}
    </section>
  );
}

function Intro({ title, children }: { title: string; children: ReactNode }) {
  return <header className="tt-work-intro"><h3>{title}</h3><p>{children}</p></header>;
}

function StillGallery({ stills, setLightboxUrl, columns = 2, format = 'wide' }: {
  stills: Stills;
  setLightboxUrl: MediaProps['setLightboxUrl'];
  columns?: 2 | 3 | 4 | 6;
  format?: 'wide' | 'portrait' | 'native';
}) {
  return (
    <div className={`tt-work-gallery tt-work-cols-${columns} tt-work-format-${format}`}>
      {stills.map(([src, caption, width, height]) => (
        <figure className="tt-work-figure" key={src}>
          <button type="button" className="tt-work-image" onClick={() => setLightboxUrl(src)} aria-label={`放大查看 ${caption}`}>
            <img src={src} alt={caption} width={width} height={height} loading="lazy" decoding="async" />
            <ZoomIn size={15} aria-hidden="true" />
          </button>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function GifDemo({ name, poster, title, description }: { name: string; poster: string; title: string; description: string }) {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  return (
    <figure className="tt-work-gif">
      <img src={media + (playing ? name + '.gif' : poster + '.webp')} alt={title} loading="lazy" decoding="async" />
      <figcaption>
        <div><strong>{title}</strong><p>{description}</p></div>
        <button type="button" aria-label={`${playing ? '暂停' : '播放'}${title}动图`} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </figcaption>
    </figure>
  );
}

function FilmPlayer({ name, title, language, portrait = false }: { name: string; title: string; language: MediaProps['language']; portrait?: boolean }) {
  return (
    <figure className="tt-work-figure">
      <CustomVideoPlayer src={media + name + '.mp4'} poster={media + name + '.webp'} language={language}
        aspectRatio={portrait ? 'aspect-[9/16]' : 'aspect-video'} />
      <figcaption>{title}</figcaption>
    </figure>
  );
}

function Overview({ open }: { open: (tab: Tab) => void }) {
  return (
    <>
      <Intro title="项目概览">
        从角色长什么样、镜头怎么拍，到活动视觉如何呈现，我把创意落成具体的图像和影像，也把用得顺手的做法整理成能交给团队继续创作的流程。
      </Intro>
      <div className="tt-work-projects">
        {projects.map((project) => (
          <button type="button" key={project.tab} className="tt-work-project" onClick={() => open(project.tab)}>
            <img src={project.still[0]} alt="" loading="lazy" />
            <span><strong>{project.title}</strong><span>{project.summary}</span></span>
            <ArrowDownRight size={22} aria-hidden="true" />
          </button>
        ))}
      </div>
    </>
  );
}

function SectionJump({ target, label, detail }: { target: string; label: string; detail: string }) {
  return (
    <button className="tt-work-jump" type="button" onClick={() => {
      const section = document.getElementById(target);
      section?.scrollIntoView({ block: 'start' });
      section?.focus({ preventScroll: true });
    }}>
      <span><strong>{label}</strong><small>{detail}</small></span>
      <ArrowDownRight size={20} aria-hidden="true" />
    </button>
  );
}

function Assets({ setLightboxUrl }: MediaProps) {
  return (
    <>
      <Intro title="让角色从一张参考图走进整部剧">
        我参与整理海外经典影视和 TikTok 短剧的角色参考，并把「读剧本、找参考、定形象、做妆造」串成一个 Skill。角色参考可按来源、画风、题材与人物定位筛选。Skill 把查到的参考变成剧本角色自己的形象，再交给分镜和视频继续用。
      </Intro>
      <div className="tt-work-jumps">
        <SectionJump target="tiktok-cast-gallery" label="浏览剧集角色与妆造" detail="从奇幻王国到现代日常，看设计如何随剧情变化" />
        <SectionJump target="tiktok-assets-impact" label="团队协作与收益" detail="看角色卡怎样进入分镜、生成和补拍" />
      </div>
      <ol className="tt-work-steps">
        {castingFlow.map(([title, desc]) => <li key={title}><h4>{title}</h4><p>{desc}</p></li>)}
      </ol>
      <Block title="从检索到选角，实际怎么操作">
        <div className="tt-work-pair">
          <GifDemo name="library-search" poster="search-demo" title="在库里找角色参考" description="输入人物记忆点或剧名，用分类缩小范围，再浏览形象和多视图。" />
          <GifDemo name="library-casting" poster="casting-demo" title="从人物描述进入选角" description="填写角色信息或导入剧本，按人物条件匹配参考，进入定妆和阵容查看。" />
        </div>
        <StillGallery stills={[look('drama-library', '剧集资产库的搜索与筛选'), look('drama-casting-case', '《Underworld Boss》阵容与参考角色')]} setLightboxUrl={setLightboxUrl} />
      </Block>

      <Block id="tiktok-cast-gallery" title="剧集角色与妆造档案"
        description="先看奇幻与现代双线故事中的人物。点选角色，可以看铠甲、宫装、现代便服如何跟着身份和场景变化。">
        <PortfolioCastGallery onImage={setLightboxUrl} />
      </Block>

      <Block title="在阵容里管理多套造型"
        description="制作时可以从整组阵容点进某个角色，先确认基础形象，再按办公、会议或晚宴等场次看造型。角色有变化时，还能保留旧形象供后续镜头回看。">
        <StillGallery format="native" stills={[[
          media + 'wardrobe-prd.webp', '交互演示 · 同一角色的基础形象与分场造型', 1450, 741,
        ]]} setLightboxUrl={setLightboxUrl} />
      </Block>

      <Block id="tiktok-assets-impact" title="团队协作 · 一次定妆，整部剧沿用"
        description="我把选角经验交付成可搜索的资产库和可调用的 Skill。美术定好的角色、场景和关键道具能直接交给分镜与视频制作，接手一个场次就能找到它该用的参考。">
        <div className="tt-work-method-row">
          <div><h5>美术把形象定下来</h5><p>角色卡同时带着肖像、全身参考与分场妆造，团队在排镜前就能确定这一场该穿什么。</p></div>
          <div><h5>分镜和生成共用参考</h5><p>餐厅一场用同一角色与空间参考排正反打，支票特写沿用独立的道具图，保持画面关系。</p></div>
          <div><h5>补拍只换有变化的素材</h5><p>某一场要改衣服，就更新该场的妆造并重做相关镜头。定好的角色面貌、空间和其他场次继续沿用。</p></div>
        </div>
        <StillGallery columns={3} stills={[
          [image + '20260823001653241.webp', '全身多视图与肖像'],
          [image + '20260823001856907.webp', '餐厅内景与空间关系'],
          [image + '20260823001907318.webp', '关键道具 · 百万支票'],
        ]} setLightboxUrl={setLightboxUrl} />
        <details className="tt-work-estimate">
          <summary>效率示例 · 同一角色出现在多个场次时</summary>
          <p>以同一角色出现在 6 场戏为例。若每场重新找参考需 10 分钟，共 60 分钟。先用 20 分钟建卡，再用每场 2 分钟调取，共 32 分钟，人工整理时间可省约 47%。示例按上述假设计算，只计找图、建卡和调用耗时。</p>
        </details>
      </Block>
    </>
  );
}

function Drama({ language, setLightboxUrl }: MediaProps) {
  const [step, setStep] = useState(0);
  const current = productionSteps[step];
  return (
    <>
      <div id="tiktok-film-gallery" className="tt-film-first">
        <Intro title="AI 短剧制作">
          从病房的冷白窗光，到星夜柱廊的蓝金反差，再到校园的暖色逆光，光线跟着人物情绪换场。先看短片，再选镜头看构图、用光与表演怎么写进 Prompt。
        </Intro>
        <PortfolioFilmGallery language={language} />
      </div>
      <SectionJump target="tiktok-drama-impact" label="团队协作与上线结果" detail="从并行制片、局部补拍到账号发布" />
      <Block title="另一部短剧的制作与剪辑"
        description="从剧本拆解、角色与场景设计做到分镜、生成和剪辑。用实拍思路安排走位、眼线和镜头衔接。">
        <div className="tt-work-drama-lead">
          <FilmPlayer name="drama-edit" title="竖屏剪辑样片 · 约 1 分钟" language={language} portrait />
          <div>
            <h4>从画布分镜到一段完整的戏</h4>
            <p>先把剧本拆成能生成的镜头组，在画布里把角色卡、场景首帧、台词和运动提示连起来。生成素材之后再回到剪辑，处理镜头衔接和对白节奏。</p>
            <StillGallery format="native" stills={[[image + '20260823000723178.webp', '从剧本到发布海报的短剧画布']]} columns={2} setLightboxUrl={setLightboxUrl} />
          </div>
        </div>
      </Block>
      <Block title="从剧本到成片的七个制作环节" description="每一步展示它交给下一步的具体素材。">
        <div className="tt-work-workbench">
          <div role="group" aria-label="制作环节" className="tt-work-step-nav">
            {productionSteps.map((item, index) => (
              <button type="button" key={item.label} aria-pressed={index === step} onClick={() => setStep(index)}>{item.label}</button>
            ))}
          </div>
          <div className="tt-work-step-view" aria-live="polite">
            <h5>{current.title}</h5>
            <p>{current.desc}</p>
            <StillGallery stills={current.stills} columns={current.stills.length === 3 ? 3 : 2} format="native" setLightboxUrl={setLightboxUrl} />
          </div>
        </div>
      </Block>

      <Block title="先看镜头组，再看成片迭代"
        description="分段生成便于分别处理人物动作和机位，合成时再统一画面质感与镜头节奏。两段镜头素材与前后两版样片都可以直接播放。">
        <div className="tt-work-film-grid">
          <FilmPlayer name="drama-beat-a" title="生成片段一 · 约 30 秒" language={language} portrait />
          <FilmPlayer name="drama-beat-b" title="生成片段二 · 约 30 秒" language={language} portrait />
          <FilmPlayer name="drama-first-pass" title="画面迭代 · 初版" language={language} portrait />
          <FilmPlayer name="drama-after" title="画面迭代 · 调整后" language={language} portrait />
        </div>
      </Block>
      <Block id="tiktok-drama-impact" title="团队协作 · 从分段制作到剧集上线"
        description="我把剧本、人物卡、分镜和生成片段接入同一套制作流程，并把影调和剧情钩子延续到正片、封面与发布物料。团队可以按镜头组分工，剪辑拿到同样的参考和交付顺序。">
        <div className="tt-work-method-row">
          <div><h5>分镜定下来就能并行制作</h5><p>制作成员共用人物、场景和动作要求，能同时推进不同段落。合片时按分镜顺序还原叙事。</p></div>
          <div><h5>发现问题就回到对应镜头</h5><p>表演、机位或道具需要调整时，沿用原参考重做这一组，其余片段可以先剪、加字幕和配乐。</p></div>
          <div><h5>成片和封面能一并交接</h5><p>正片的角色关系和情绪延续到竖屏封面，运营能直接看到这一集的剧情钩子与成片对应关系。</p></div>
        </div>
        <div className="tt-work-publication">
          <div>
            <p className="tt-work-stat-label">发布案例 · 剧集页</p>
            <h5>Winning Her Back, One Kid at a Time</h5>
            <p className="tt-work-stat"><strong>约 38 万</strong><span>次观看</span></p>
            <StillGallery stills={[[image + '20260823001431959.webp', 'TikTok 剧集页 · 观看数据见右侧剧集封面']]} setLightboxUrl={setLightboxUrl} />
          </div>
          <div>
            <p className="tt-work-stat-label">发布渠道 · 账号累计</p>
            <h5>ShortDramaDrop</h5>
            <p className="tt-work-stat"><strong>约 37 万</strong><span>粉丝</span><strong>640 万</strong><span>获赞</span></p>
            <StillGallery stills={[look('shortdramadrop', 'TikTok 公开主页 · 2026 年 12 月 10 日截取')]} setLightboxUrl={setLightboxUrl} />
          </div>
        </div>
      </Block>
    </>
  );
}

function Crate({ language, setLightboxUrl }: MediaProps) {
  return (
    <>
      <Intro title="视频创作 · 从参考图到成片">
        我用参考图定首帧，用视频试动作和运镜，也在成片里单独调整道具和造型。点选案例，可以对照 Crate 画布里的参考素材、操作和结果。
      </Intro>
      <CrateVideoCases language={language} onImage={setLightboxUrl} />

      <Block title="图像 · 从主视觉到一套能继续制作的素材"
        description="做活动主视觉时，我先定主角、色调、标题区和视觉层级，再把角色姿态、道具和背景拆成不同节点，在同一画布中试图、精修、抠图和做不同尺寸。下面三个 Crate 平台样例展示了同一活动主题如何做成不同色调和动作组合。">
        <StillGallery columns={3} stills={[
          look('crate-kv-a', 'Crate 平台样例 · 圣诞红'),
          look('crate-kv-b', 'Crate 平台样例 · 电光蓝'),
          look('crate-kv-c', 'Crate 平台样例 · 翡翠绿'),
        ]} setLightboxUrl={setLightboxUrl} />
        <StillGallery stills={[
          [image + '20260823004740729.webp', '我的项目记录 · 万圣节画布推演'],
          [image + '20260823005038132.webp', '我的项目记录 · 从提示词到壁炉成图'],
        ]} setLightboxUrl={setLightboxUrl} />
      </Block>

      <Block title="Skill · 把创作方法写进可重复使用的流程"
        description="我把短剧和视觉制作里的共用做法整理成固定输入、画布操作和交付要求。例如短剧镜头先读剧本和人物卡，再生成一组分镜与镜头提示词。创作者在画布里用 @ 引用素材，用 / 选择 Skill，生成结果仍能回到画布继续剪、换图或改写。">
        <StillGallery format="native" stills={[
          look('crate-skills', 'Skill 广场 · 手绘实拍、微表情与创意短片等入口'),
        ]} setLightboxUrl={setLightboxUrl} />
        <div className="tt-work-method-row">
          <div><h5>模板</h5><p>保留节点连接和版式。换参考图、主题词或角色，就能沿原路径继续出图。</p></div>
          <div><h5>Skill</h5><p>把制作顺序与输出要求写给 Agent，适合剧本拆解、电影感分镜和海报动效等任务。</p></div>
          <div><h5>案例</h5><p>先看实际效果，再拆构图、素材和控制节点，把同样的做法移到新的创作里。</p></div>
        </div>
      </Block>
      <Block title="创意与社区 · 把成品和做法一起展示"
        description="我参与把做出来的主视觉、短剧和创意素材沉淀为案例与教程。按使用场景展示输入、关键节点和成品，方便创作者从图像、动态或创意专题找到能用的方向。">
        <StillGallery columns={3} stills={[
          [image + '20260823005642828.webp', '创作主页与案例入口'],
          [image + '20260823005650942.webp', '专题与创作指引'],
          [image + '20260823005700451.webp', '社区案例展示'],
        ]} setLightboxUrl={setLightboxUrl} />
      </Block>
    </>
  );
}

function Visual({ setLightboxUrl }: MediaProps) {
  return (
    <>
      <Intro title="让同一个创意适配不同的市场与物料">
        我做过活动 KV、角色 IP 延展和运营标题物料。先根据场景确定用户第一眼应该看到什么，再把角色、道具、颜色和字形放进一套能适配不同运营页面的视觉体系。
      </Intro>
      <Block title="活动视觉作品"
        description="美区冬日与万圣节用主题场景和道具建立氛围，巴西活动用明快色块突出任务，日本邀请活动以角色动作和奖励做阅读重心。">
        <StillGallery columns={3} stills={marketVisuals} setLightboxUrl={setLightboxUrl} />
      </Block>
      <Block title="三类视觉生产流程">
        <div className="tt-work-method-row">
          <div><h5>活动主视觉</h5><p>先找视觉钩子和排版留白，再生成角色与主道具，精修后延展不同版位和短动效。</p></div>
          <div><h5>IP 角色延展</h5><p>用三视图定角色，保持轮廓和辨识特征，按活动需要改变动作、服饰或背景。</p></div>
          <div><h5>标题物料</h5><p>先用文本探索字形和材质，生成后进行抠图和拆件，方便进入 Figma 组合排版。</p></div>
        </div>
        <StillGallery columns={3} stills={[
          [image + '20260823004722116.webp', '活动视觉 · 从构思到物料拆分'],
          [image + '20260823004803580.webp', 'IP 延展 · 角色与动作候选'],
          [image + '20260823004814650.webp', '标题设计 · 字形生成与延展'],
        ]} setLightboxUrl={setLightboxUrl} />
      </Block>
      <Block title="把风格描述变成可控的设计变量"
        description="在做吉祥物、3D 物件或插画时，我把参考拆成结构、材质、光线和构图，分别对比模型的结果。比如固定角色轮廓后，只换表情或光线，就能评估这次变化是否符合视觉方向。">
        <StillGallery columns={3} stills={[
          [image + '20260823005015538.webp', '3D 资产 · 结构化提示词'],
          [image + '20260823004932069.webp', '吉祥物 · 表情变化'],
          [image + '20260823004941682.webp', '吉祥物 · 光影变化'],
        ]} setLightboxUrl={setLightboxUrl} />
      </Block>
    </>
  );
}

const detailViews: Record<string, { tab: Tab; target?: string }> = {
  film: { tab: 'drama', target: 'tiktok-film-gallery' },
  expansion: { tab: 'drama', target: 'tiktok-film-gallery' },
  cast: { tab: 'assets', target: 'tiktok-cast-gallery' },
  crate: { tab: 'crate' },
  'drama-impact': { tab: 'drama', target: 'tiktok-drama-impact' },
  'asset-impact': { tab: 'assets', target: 'tiktok-assets-impact' },
};

export function TikTokDetail(props: MediaProps) {
  const [initialView] = useState(() => {
    const search = new URLSearchParams(window.location.search);
    const view = search.get('view');
    return search.get('experience') === 'tiktok' && view && Object.hasOwn(detailViews, view) ? detailViews[view] : undefined;
  });
  const [active, setActive] = useExperienceTabHistory(1, tabIds, initialView?.tab ?? 'overview');
  const wrapper = useRef<HTMLElement>(null);
  const tabButtons = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const target = initialView?.target;
    if (!target) return;
    const frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [initialView]);

  const open = (tab: Tab, focusTab = false) => {
    setActive(tab);
    wrapper.current?.closest('[role="dialog"]')?.scrollTo({ top: 0, behavior: 'instant' });
    if (focusTab) {
      requestAnimationFrame(() => tabButtons.current[tabs.findIndex(({ id }) => id === tab)]?.focus());
    }
  };
  const handleTabsKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const offsets = { ArrowLeft: -1, ArrowRight: 1 };
    let next = index;
    if (event.key in offsets) next = (index + offsets[event.key as keyof typeof offsets] + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    open(tabs[next].id);
    tabButtons.current[next]?.focus();
  };

  return (
    <article className="tt-work" ref={wrapper}>
      {active === 'overview' ? (
        <header className="tt-work-hero">
          <div className="tt-work-wrap tt-work-hero-grid">
            <div className="tt-work-hero-copy">
              <p className="tt-work-team">字节跳动 · TikTok Design</p>
              <h2 id="tiktok-work-title">AIGC 影像创作<br />与美术设计</h2>
              <p>我做 AI 短剧、角色资产和活动视觉。<br className="tt-work-hero-break" />从剧本、形象和镜头出发，把创意做到能看的成片。</p>
              <span>AI产品经理·AIGC设计师</span>
            </div>
            <div className="tt-work-hero-visual" aria-hidden="true">
              <img className="tt-work-hero-scene" src={image + '20260823001856907.webp'} alt="" />
              <img className="tt-work-hero-poster" src={image + '20260823002523720.webp'} alt="" />
            </div>
          </div>
        </header>
      ) : (
        <header className="tt-work-titlebar">
          <div className="tt-work-wrap"><h2 id="tiktok-work-title">AIGC 影像创作与美术设计</h2><span>字节跳动 · TikTok Design</span></div>
        </header>
      )}

      <div className="tt-work-nav-wrap">
        <div className="tt-work-wrap tt-work-nav" role="tablist" aria-label="字节跳动经历板块">
          {tabs.map(({ id, label, icon: Icon }, index) => (
            <button key={id} id={`tt-tab-${id}`} type="button" role="tab" tabIndex={id === active ? 0 : -1} aria-selected={id === active}
              aria-controls={`tt-panel-${id}`} ref={(el) => { tabButtons.current[index] = el; }}
              onClick={() => open(id)} onKeyDown={(event) => handleTabsKey(event, index)}>
              <Icon size={16} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
      </div>
      {tabs.map(({ id }) => (
        <div className="tt-work-wrap tt-work-panel" id={`tt-panel-${id}`} role="tabpanel" aria-labelledby={`tt-tab-${id}`}
          tabIndex={0} hidden={id !== active} key={id}>
          {id === active && <>
            {active === 'overview' && <Overview open={(tab) => open(tab, true)} />}
            {active === 'assets' && <Assets {...props} />}
            {active === 'drama' && <Drama {...props} />}
            {active === 'crate' && <Crate {...props} />}
            {active === 'visual' && <Visual {...props} />}
            {active === 'video-cases' && (
              <Suspense fallback={<p className="py-8 text-zinc-400">正在加载案例…</p>}>
                <AiVideoWorkflowShowcase setLightboxUrl={props.setLightboxUrl} />
              </Suspense>
            )}
            {active !== 'overview' && <div className="tt-work-footer">
              <button type="button" onClick={() => open('overview', true)}>返回经历概览 <ArrowRight size={16} aria-hidden="true" /></button>
            </div>}
          </>}
        </div>
      ))}
    </article>
  );
}
