export type CreatorRole =
  | "AI短剧导演"
  | "AI漫剧创作者"
  | "AI广告创作者"
  | "角色视觉开发"
  | "工作流专家"
  | "剪辑包装";

export type Creator = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  skills: CreatorRole[];
  tools: string[];
  availableForCooperation: boolean;
  representativeWorks: string[];
  cooperationCases: string[];
  cooperationTypes: string[];
  followers?: string;
};

export const creatorFilters: Array<"全部" | CreatorRole> = [
  "全部",
  "AI短剧导演",
  "AI漫剧创作者",
  "AI广告创作者",
  "角色视觉开发",
  "工作流专家",
  "剪辑包装"
];

export const creators: Creator[] = [
  {
    id: "creator-001",
    name: "Losseven",
    role: "AI影视创作者 / 产品设计师",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=320&q=80",
    bio: "关注AI短剧、AI漫剧、AI视频工作流和内容平台产品化。",
    skills: ["AI短剧导演", "工作流专家", "剪辑包装"],
    tools: ["Seedance", "ComfyUI", "Figma", "剪映"],
    availableForCooperation: true,
    representativeWorks: ["work-001", "work-008"],
    cooperationCases: ["短剧预告概念样片", "AI视频工作流评测"],
    cooperationTypes: ["AI短剧概念片", "平台产品顾问", "工作流培训"],
    followers: "8.2k"
  },
  {
    id: "creator-002",
    name: "Mira Chen",
    role: "AI漫剧主创 / 分镜导演",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=320&q=80",
    bio: "擅长把小说角色转化为高识别度漫剧视觉，并建立稳定的竖屏分镜节奏。",
    skills: ["AI漫剧创作者", "角色视觉开发"],
    tools: ["Midjourney", "Runway", "Photoshop"],
    availableForCooperation: true,
    representativeWorks: ["work-002", "work-009"],
    cooperationCases: ["女频小说漫剧样章", "角色视觉提案"],
    cooperationTypes: ["AI漫剧视觉开发", "IP视觉化", "分镜样章"],
    followers: "12.5k"
  },
  {
    id: "creator-003",
    name: "Nolan Xu",
    role: "品牌AI影像导演",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&q=80",
    bio: "服务消费品牌和科技产品，擅长把品牌关键词变成可执行的AI广告镜头语言。",
    skills: ["AI广告创作者", "剪辑包装"],
    tools: ["Kling", "After Effects", "DaVinci Resolve"],
    availableForCooperation: true,
    representativeWorks: ["work-003", "work-010"],
    cooperationCases: ["新品概念广告", "社媒短片矩阵"],
    cooperationTypes: ["品牌AI广告短片", "产品发布视觉", "营销素材包"],
    followers: "6.7k"
  },
  {
    id: "creator-004",
    name: "Yuki Lin",
    role: "AI音乐影像创作者",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=320&q=80",
    bio: "将音乐情绪、舞台灯光和影像叙事融合，适合MV、演出视觉和宣发短视频。",
    skills: ["剪辑包装", "AI广告创作者"],
    tools: ["Suno", "Luma", "Premiere"],
    availableForCooperation: false,
    representativeWorks: ["work-004", "work-012"],
    cooperationCases: ["独立音乐MV", "现场视觉短片"],
    cooperationTypes: ["AI MV", "演出视觉", "歌曲宣发"],
    followers: "3.9k"
  },
  {
    id: "creator-005",
    name: "Aster Wong",
    role: "角色视觉开发 / 美术前期",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=320&q=80",
    bio: "专注人物设定、服化道参考和风格统一，适合剧本前期、美术提案与招商材料。",
    skills: ["角色视觉开发", "AI漫剧创作者"],
    tools: ["Stable Diffusion", "ComfyUI", "Figma"],
    availableForCooperation: true,
    representativeWorks: ["work-005", "work-011"],
    cooperationCases: ["古装悬疑角色包", "IP世界观视觉板"],
    cooperationTypes: ["小说视觉化", "剧本美术前期", "角色概念设计"],
    followers: "9.4k"
  },
  {
    id: "creator-006",
    name: "Kai Studio",
    role: "AI影视流程顾问团队",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=320&q=80",
    bio: "帮助小团队建立从脚本、分镜、生成、剪辑到交付的AI影视制作流程。",
    skills: ["工作流专家", "AI短剧导演"],
    tools: ["ChatGPT", "ComfyUI", "Premiere", "Notion"],
    availableForCooperation: true,
    representativeWorks: ["work-006", "work-013"],
    cooperationCases: ["48小时预告片流程", "AI影像团队内训"],
    cooperationTypes: ["工作流培训", "项目制片支持", "创作者资源推荐"],
    followers: "15.1k"
  }
];
