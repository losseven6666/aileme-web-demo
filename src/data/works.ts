export type WorkCategory = "AI短剧" | "AI漫剧" | "AI广告" | "AI MV" | "角色设定" | "工作流案例";

export type Work = {
  id: string;
  title: string;
  category: WorkCategory;
  creatorId: string;
  cover: string;
  video: string;
  description: string;
  tools: string[];
  duration: string;
  productionTime: string;
  productionCost: string;
  cooperationStatus: "可合作" | "预约中" | "展示中";
  tags: string[];
  workflow: string[];
  cooperationDirections: string[];
  palette: string;
};

export const workCategories: Array<"全部" | WorkCategory> = [
  "全部",
  "AI短剧",
  "AI漫剧",
  "AI广告",
  "AI MV",
  "角色设定",
  "工作流案例"
];

const demoVideo = "/videos/demo-short.mp4";

export const works: Work[] = [
  {
    id: "work-001",
    title: "一帆戏",
    category: "AI短剧",
    creatorId: "creator-001",
    cover: "/images/poster-drama-004.png",
    video: demoVideo,
    description: "暖金色调的短剧概念海报，适合爱情、命运与人物关系向预告片。",
    tools: ["Seedance", "ComfyUI", "剪映"],
    duration: "60s",
    productionTime: "3 days",
    productionCost: "低成本实验",
    cooperationStatus: "可合作",
    tags: ["短剧预告", "人物海报", "暖色电影感"],
    workflow: ["故事钩子", "人物视觉", "竖版海报", "镜头生成", "声音包装"],
    cooperationDirections: ["短剧概念片", "IP视觉化", "招商预告"],
    palette: "from-amber-300 via-orange-500 to-red-600"
  },
  {
    id: "work-002",
    title: "戏台",
    category: "AI短剧",
    creatorId: "creator-002",
    cover: "/images/poster-drama-005.png",
    video: demoVideo,
    description: "剧场与年代质感结合的竖版视觉，适合舞台、悬疑和人物命运题材。",
    tools: ["Midjourney", "Runway", "CapCut"],
    duration: "45s",
    productionTime: "4 days",
    productionCost: "概念样片",
    cooperationStatus: "可合作",
    tags: ["年代戏", "舞台视觉", "竖版叙事"],
    workflow: ["年代参考", "空间设定", "主视觉海报", "动态镜头", "字幕包装"],
    cooperationDirections: ["短剧预告", "舞台影像", "活动发布页"],
    palette: "from-slate-300 via-teal-600 to-stone-900"
  },
  {
    id: "work-003",
    title: "Tokyo 25",
    category: "AI广告",
    creatorId: "creator-003",
    cover: "/images/poster-drama-006.png",
    video: demoVideo,
    description: "强文字、强色块的城市视觉实验，适合品牌短片和视觉测试。",
    tools: ["Kling", "After Effects", "Photoshop"],
    duration: "30s",
    productionTime: "2 days",
    productionCost: "视觉实验",
    cooperationStatus: "预约中",
    tags: ["品牌广告", "东京视觉", "红黑海报"],
    workflow: ["品牌关键词", "摄影参考", "字体版式", "动态排版", "社媒切条"],
    cooperationDirections: ["品牌AI广告", "视觉提案", "海外短剧本地化"],
    palette: "from-red-500 via-zinc-800 to-black"
  },
  {
    id: "work-004",
    title: "重返庭审现场",
    category: "AI短剧",
    creatorId: "creator-004",
    cover: "/images/poster-drama-007.png",
    video: demoVideo,
    description: "迷宫、法庭和证据线索构成的悬疑短剧主视觉。",
    tools: ["ComfyUI", "Runway", "Premiere"],
    duration: "75s",
    productionTime: "5 days",
    productionCost: "小团队试制",
    cooperationStatus: "可合作",
    tags: ["悬疑", "法庭", "剧情拆解"],
    workflow: ["案件设定", "道具视觉", "角色站位", "线索动画", "预告剪辑"],
    cooperationDirections: ["悬疑短剧样片", "普法内容包装", "IP视觉化"],
    palette: "from-stone-200 via-amber-500 to-neutral-950"
  },
  {
    id: "work-005",
    title: "将军，你好娇啊",
    category: "AI短剧",
    creatorId: "creator-005",
    cover: "/images/poster-drama-008.png",
    video: demoVideo,
    description: "古装甜宠短剧视觉，用高情绪人物关系制造第一眼吸引力。",
    tools: ["Midjourney", "Kling", "剪映"],
    duration: "60s",
    productionTime: "3 days",
    productionCost: "短剧海报测试",
    cooperationStatus: "展示中",
    tags: ["古装甜宠", "人物关系", "竖屏短剧"],
    workflow: ["人设关键词", "服化参考", "海报合成", "标题字测试", "投放素材"],
    cooperationDirections: ["古装短剧包装", "角色海报", "短剧投流素材"],
    palette: "from-orange-300 via-red-500 to-zinc-950"
  },
  {
    id: "work-006",
    title: "夫人她专治不服",
    category: "AI短剧",
    creatorId: "creator-006",
    cover: "/images/poster-drama-009.png",
    video: demoVideo,
    description: "强标题、强情绪的古装短剧海报，适合付费短剧封面测试。",
    tools: ["ComfyUI", "Photoshop", "CapCut"],
    duration: "12 episodes",
    productionTime: "6 days",
    productionCost: "系列包装",
    cooperationStatus: "可合作",
    tags: ["古装", "付费短剧", "标题设计"],
    workflow: ["爆款标题", "男女主视觉", "海报系列", "短视频切片", "封面AB测试"],
    cooperationDirections: ["短剧封面批量化", "剧集包装", "宣发物料"],
    palette: "from-yellow-300 via-red-600 to-black"
  },
  {
    id: "work-007",
    title: "重返大学，我靠先知横扫商界",
    category: "AI漫剧",
    creatorId: "creator-001",
    cover: "/images/poster-drama-010.png",
    video: demoVideo,
    description: "校园重生题材的角色群像封面，适合漫剧和短剧双版本开发。",
    tools: ["Midjourney", "AnimateDiff", "剪映"],
    duration: "8 episodes",
    productionTime: "7 days",
    productionCost: "轻量化试制",
    cooperationStatus: "预约中",
    tags: ["校园", "重生", "角色群像"],
    workflow: ["角色群像", "校园场景", "分集封面", "动态预告", "社群物料"],
    cooperationDirections: ["漫剧开发", "校园短剧", "小说视觉化"],
    palette: "from-blue-500 via-violet-600 to-cyan-400"
  },
  {
    id: "work-008",
    title: "Neon Dynasty",
    category: "AI短剧",
    creatorId: "creator-002",
    cover: "/images/work-001.svg",
    video: demoVideo,
    description: "赛博古风题材的AI短剧预告片，主打角色一致性与高概念世界观。",
    tools: ["Seedance", "ComfyUI", "剪映"],
    duration: "60s",
    productionTime: "3 days",
    productionCost: "低成本实验",
    cooperationStatus: "可合作",
    tags: ["赛博古风", "角色一致性", "预告片"],
    workflow: ["世界观设定", "角色锁定", "分镜生成", "镜头筛选", "声音包装"],
    cooperationDirections: ["IP视觉化样片", "短剧招商预告", "角色概念测试"],
    palette: "from-cyan-400 via-violet-500 to-rose-500"
  },
  {
    id: "work-009",
    title: "Moonline Courier",
    category: "AI漫剧",
    creatorId: "creator-003",
    cover: "/images/work-002.svg",
    video: demoVideo,
    description: "月面快递员题材的漫剧样章，将漫画构图和短视频节奏结合。",
    tools: ["Midjourney", "Runway", "CapCut"],
    duration: "4 episodes",
    productionTime: "5 days",
    productionCost: "小团队试制",
    cooperationStatus: "可合作",
    tags: ["漫剧样章", "科幻治愈", "竖屏叙事"],
    workflow: ["角色设定", "关键帧出图", "局部动态", "竖屏剪辑", "标题测试"],
    cooperationDirections: ["小说漫剧改编", "短内容孵化", "角色视觉开发"],
    palette: "from-sky-300 via-indigo-500 to-fuchsia-500"
  },
  {
    id: "work-010",
    title: "Signal Bloom",
    category: "AI广告",
    creatorId: "creator-004",
    cover: "/images/work-003.svg",
    video: demoVideo,
    description: "面向新消费品牌的AI概念广告，用植物与数据流表现产品心智。",
    tools: ["Kling", "After Effects", "Photoshop"],
    duration: "30s",
    productionTime: "2 days",
    productionCost: "概念样片",
    cooperationStatus: "预约中",
    tags: ["品牌广告", "产品概念", "视觉风格"],
    workflow: ["品牌关键词", "情绪板", "视觉隐喻", "镜头生成", "后期合成"],
    cooperationDirections: ["品牌AI广告短片", "发布会视觉", "社媒Campaign"],
    palette: "from-emerald-300 via-cyan-500 to-blue-700"
  },
  {
    id: "work-011",
    title: "Ghost Market",
    category: "角色设定",
    creatorId: "creator-005",
    cover: "/images/work-004.svg",
    video: demoVideo,
    description: "围绕夜市、灵异摊位和角色阵营搭建的角色视觉开发案例。",
    tools: ["ComfyUI", "Photoshop", "Figma"],
    duration: "Character Pack",
    productionTime: "4 days",
    productionCost: "角色包",
    cooperationStatus: "可合作",
    tags: ["角色设定", "世界观", "灵异商业街"],
    workflow: ["角色谱系", "服装轮廓", "道具设计", "统一色彩", "设定集排版"],
    cooperationDirections: ["角色视觉开发", "IP设定集", "漫剧前期"],
    palette: "from-lime-300 via-emerald-700 to-black"
  },
  {
    id: "work-012",
    title: "Dream Archive",
    category: "AI MV",
    creatorId: "creator-006",
    cover: "/images/work-005.svg",
    video: demoVideo,
    description: "梦境档案主题AI MV，用光影、碎片记忆和人声采样形成叙事。",
    tools: ["Runway", "Suno", "DaVinci Resolve"],
    duration: "90s",
    productionTime: "4 days",
    productionCost: "音乐影像实验",
    cooperationStatus: "展示中",
    tags: ["AI MV", "梦境", "音乐视觉"],
    workflow: ["歌词意象", "镜头情绪", "音乐生成", "节奏剪辑", "调色输出"],
    cooperationDirections: ["音乐视觉", "MV概念片", "舞台背景影像"],
    palette: "from-fuchsia-400 via-purple-600 to-indigo-900"
  },
  {
    id: "work-013",
    title: "Factory of Light",
    category: "工作流案例",
    creatorId: "creator-001",
    cover: "/images/work-006.svg",
    video: demoVideo,
    description: "展示从脚本、分镜、角色一致性到剪辑交付的AI影视工作流案例。",
    tools: ["Notion", "ComfyUI", "Premiere"],
    duration: "Workflow",
    productionTime: "2 days",
    productionCost: "教学案例",
    cooperationStatus: "可合作",
    tags: ["工作流", "案例库", "教学"],
    workflow: ["需求拆解", "资产表", "镜头表", "生成批次", "交付模板"],
    cooperationDirections: ["团队培训", "项目流程搭建", "工作流咨询"],
    palette: "from-amber-300 via-orange-500 to-zinc-900"
  },
  {
    id: "work-014",
    title: "Orbit Motel",
    category: "AI短剧",
    creatorId: "creator-002",
    cover: "/images/work-007.svg",
    video: demoVideo,
    description: "公路科幻短剧预告，讲述一家漂浮在轨道边缘的汽车旅馆。",
    tools: ["Kling", "ComfyUI", "剪映"],
    duration: "50s",
    productionTime: "3 days",
    productionCost: "预告片实验",
    cooperationStatus: "可合作",
    tags: ["公路片", "科幻", "短剧预告"],
    workflow: ["场景设定", "角色关系", "海报预览", "镜头生成", "结尾钩子"],
    cooperationDirections: ["科幻短剧", "概念预告", "IP孵化"],
    palette: "from-orange-300 via-sky-500 to-black"
  }
];
