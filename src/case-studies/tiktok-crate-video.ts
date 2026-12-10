const media = '/media/bytedance/';

type CaseMedia =
  | { kind: 'image'; src: string; caption: string }
  | { kind: 'video'; src: string; poster: string; caption: string; portrait?: boolean };

interface VideoCase {
  id: string;
  label: string;
  title: string;
  credit: string;
  description: string;
  cover: string;
  layout?: 'featured' | 'portrait';
  media: readonly CaseMedia[];
  steps: readonly (readonly [title: string, description: string])[];
  details?: readonly CaseMedia[];
}

const still = (name: string, caption: string): CaseMedia => ({
  kind: 'image', src: media + 'crate-video/' + name + '.webp', caption,
});

const film = (name: string, poster: string, caption: string, portrait = false): CaseMedia => ({
  kind: 'video', src: media + name + '.mp4', poster: media + 'crate-video/' + poster + '.webp', caption, portrait,
});

export const crateVideoCases: readonly VideoCase[] = [
  {
    id: 'image-to-video',
    label: '参考图起镜',
    title: '一张产品图，做出一条折叠屏广告',
    credit: 'Crate 案例 · 一张图搞定一部 TVC',
    description: '先用产品图定下折叠形态、紫色材质和镜头模组，再把静态信息拆成边框掠光、镜头特写和开合揭晓。每个镜头只讲清一个产品卖点。',
    cover: 'tvc',
    layout: 'featured',
    media: [
      still('tvc-input', '输入 · 折叠屏产品图与紫色晶体'),
      film('crate-video/tvc', 'tvc', '输出 · 折叠屏广告，可直接播放'),
    ],
    steps: [
      ['定视觉锚点', '用产品图锁住机身轮廓、镜头数量和金属边缘，后续镜头沿用这组特征。'],
      ['先排分镜，再写运动', '把全貌、材质和结构拆开排成九宫格，连到视频节点，再安排掠光、推进和开合的先后。'],
      ['看信息能否看清', '镜头从侧边高光推进到镜组拆解，最后让折叠屏与紫色晶体在同一画面完成揭晓。'],
    ],
    details: [
      still('tvc-board', '生成输入 · 九宫格分镜'),
      still('tvc-lens', '成片取帧 · 拆解镜头结构'),
      still('tvc-reveal', '成片取帧 · 屏幕展开揭晓'),
    ],
  },
  {
    id: 'subject',
    label: '定点修改',
    title: '同一条镜头，定点换 U 盘与耳饰',
    credit: 'Crate 案例 · 视频主体修改',
    description: '在时间轴定位后半段的道具与人物特写，框选需要改动的主体，再用一句话写明要换的材质和颜色。画布生成独立结果节点，便于并排看片。',
    cover: 'edit-earring-after',
    media: [
      film('crate-video-original', 'edit-usb-before', '输入 · 修改前原片'),
      film('crate-video-edited', 'edit-usb-after', '输出 · 修改后的片段'),
    ],
    steps: [
      ['找到关键帧', '打开主体修改，在 U 盘出现在手心、耳饰出现在近景的位置分别加选区。'],
      ['写清变动与约束', 'U 盘外壳改为亮蓝磨砂，沿用原接口和外形。金色几何耳饰改为银边镶绿色宝石。'],
      ['对照改动范围', '前段街景与骑行仍沿用原来的镜头。后段可以直接对照道具颜色、耳饰造型和表演连续性。'],
    ],
    details: [still('edit-mask', '操作 · 在视频帧上框选手中的 U 盘')],
  },
  {
    id: 'motion',
    label: '动作和运镜',
    title: '把动作参考转给另一组角色',
    credit: 'Crate 案例 · 深度视频复刻',
    description: '同一段调度可以用不同角色和画风重做。这里先把参考视频解析成灰阶深度，再把深度序列和街头服装角色图交给生成节点。',
    cover: 'motion-result',
    media: [
      still('motion-inputs', '输入 · 真人动作参考与灰阶深度预览'),
      still('motion-result', '输出取帧 · 生成后的风格化角色镜头'),
    ],
    steps: [
      ['提取运动结构', '深度序列用明暗交代人物前后距离、遮挡和移动，提供动作和机位参考。'],
      ['换角色与光线', '另接服装与人物图，由角色图决定造型和材质，由动作参考决定调度。'],
      ['看片判断跟随程度', '观察谁在前景、谁被挡住，以及机位变化时人物关系是否清楚。'],
    ],
    details: [
      still('motion-characters', '生成输入 · 独立准备的角色服装参考'),
      still('motion-06', '成片约 00:06 · 用近景交代人物位置'),
      still('motion-18', '成片约 00:18 · 切到全景看动作和距离'),
    ],
  },
  {
    id: 'storyboard',
    label: '多镜头动画',
    title: '同一场戏，按分镜生成不同景别',
    credit: 'Crate 案例 · 如何在 Crate 里生成动画',
    description: '以洞穴、烛光、铜镜和人偶组成一场戏。先锁角色妆造与道具，再从同一组参考衍生侧面、局部特写和反应镜头。',
    cover: 'animation-start',
    media: [
      still('animation-references', '输入 · 角色定妆和洞穴烛光分镜'),
      still('animation-start', '输出取帧 · 人物、人偶与烛光进入同一镜头'),
    ],
    steps: [
      ['先建立空间', '用人物、人偶、铜镜和烛台确定位置关系，让观众知道视线指向哪里。'],
      ['按表演拆景别', '人物近景交代反应，镜面与人偶的特写承接变化。各镜头继续引用同一角色设定。'],
      ['把段落剪成一场戏', '先看烛光方向和道具位置能否接上，再决定在哪个表情或动作上切镜。'],
    ],
    details: [
      still('animation-detail', '成片取帧 · 用局部构图读人物反应'),
      still('animation-end', '成片取帧 · 从面部过渡到动作'),
    ],
  },
  {
    id: 'character',
    label: '角色连贯',
    title: '角色图、屋顶和灯泡道具共同进入镜头',
    credit: 'Crate 案例 · Toped Adv Part 2 · David Yusito',
    description: '用多张参考固定绿色吉祥物的眼睛、手柄和毛绒轮廓，再按时间写清屋顶从日景过渡到夜景、角色抬头、灯泡出现的顺序。',
    cover: 'toped',
    layout: 'portrait',
    media: [
      still('toped-references', '输入 · 成片节点实际引用的三张静态素材'),
      film('crate-video/toped', 'toped', '输出 · 竖屏角色广告，可直接播放', true),
    ],
    steps: [
      ['绑定角色特征', '画布引用吉祥物与场景素材，在提示词里锁定绿色绒毛、短翅和黑色手柄。'],
      ['给动作安排时间', '先完成屋顶的空间位移和天色变化，再把抬头与灯泡显现接到下一拍。'],
      ['利用竖屏留白', '人物留在下半画面，灯泡占上方。场景变化时，两个元素依然方便阅读。'],
    ],
  },
  {
    id: 'cutout',
    label: '动态抠像',
    title: '把活动主体做成可叠加的动态图层',
    credit: 'Crate 案例 · 视频抠像',
    description: '把促销礼袋先做成动效，再移除蓝底。透明背景的结果可以叠进其他海报与活动画面，让同一个主体跟着不同版式复用。',
    cover: 'cutout-input',
    media: [
      still('cutout-input', '输入 · 蓝色背景上的促销礼袋'),
      still('cutout-result', '输出取帧 · 礼袋与底座保留，棋盘格表示透明区域'),
    ],
    steps: [
      ['生成主体动效', '用礼袋参考图起镜，保留袋身、吊牌和底座，再观察小物件的运动。'],
      ['在视频节点去背景', '抠出移动中的主体，重点查看提手、吊牌、细小物件和底座边缘。'],
      ['准备多种版位', '画布示例有宽幅和方形两种结果，透明素材可继续进入不同版式。'],
    ],
    details: [still('cutout-flow', '实际画布 · 起镜、剪辑与透明背景结果')],
  },
  {
    id: 'timeline',
    label: '多轨剪辑',
    title: '把分散的片段排成可交付时间轴',
    credit: 'Crate 案例 · 时间轴 Timeline',
    description: '把多个视频节点接入同一时间轴，裁掉空拍，把需要一起移动的片段设成联动组，再从画布里检查剪辑顺序。',
    cover: 'timeline-inputs',
    media: [
      still('timeline-inputs', '输入 · 同一画布上的多段视频素材'),
      still('timeline-flow', '实际画布 · 多段素材汇入时间轴，分两条轨道编排'),
    ],
    steps: [
      ['收集可用镜头', '把生成片段集中到时间轴节点，保持画布里的源素材可追溯。'],
      ['裁切和分割', '移动播放头定切点，调整片段间距。绑定需要一起裁剪或变速的片段。'],
      ['预览并交付', '按目标版位确认画幅与播放顺序，再导出视频或保存工程继续修改。'],
    ],
    details: [
      still('timeline-node', '操作 · 在视频旁添加时间轴节点'),
      still('timeline-add', '操作 · 从画布选择素材并放到轨道'),
    ],
  },
  {
    id: 'opening',
    label: '照片变片头',
    title: '从旅行照片里提取片头母题',
    credit: 'Crate 案例 · 把旅行随拍变成经典片头',
    description: '从植物、海洋生物和旅行照片中选出能一眼认出的形状，把它们变成统一纸纹和配色的插画，再组织成同一段标题序列。',
    cover: 'opening-design',
    layout: 'featured',
    media: [
      still('opening-photo', '输入 · 旅途中拍摄的黄色花朵与蕨叶'),
      still('opening-design', '中间结果 · 把颜色和叶片轮廓变成版画画面'),
    ],
    steps: [
      ['选可复用的形状', '用实拍定母题，保留花瓣、叶片和枝干的主要轮廓。'],
      ['统一片头风格', '把不同地点的素材放到同一纸纹、笔触和构图里，为标题预留空间。'],
      ['编排主题切换', '按植物、动物和水下场景推进，靠配色与边缘运动把几组图接起来。'],
    ],
    details: [still('opening-result', '成片取帧 · 版画风格与片头文字叠合')],
  },
];

export const subjectEditFrames = [
  {
    name: '00:07 · U 盘',
    frames: [
      still('edit-usb-before', '原画面 · 黑色外壳'),
      still('edit-usb-after', '修改后 · 亮蓝外壳，保留金属接口'),
    ],
  },
  {
    name: '00:09 · 耳饰',
    frames: [
      still('edit-earring-before', '原画面 · 金色几何耳饰'),
      still('edit-earring-after', '修改后 · 银色边框和绿色宝石'),
    ],
  },
] as const;

export type { CaseMedia };
