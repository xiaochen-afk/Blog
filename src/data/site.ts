export interface NavItem {
  label: string;
  to: string;
  badge?: string;
}

export interface TechSkill {
  name: string;
  level: '主力' | '熟练' | '实践';
  note: string;
}

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: TechSkill[];
}

export interface SoloStatement {
  badge: string;
  quote: string;
  tags: string[];
}

export interface ProjectAward {
  competition: string;
  prize: string;
  tier: 'national' | 'regional';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  category: string;
  status: string;
  role: string;
  year?: string;
  featured: boolean;
  openSource: boolean;
  tags: string[];
  highlights: string[];
  awardSummary?: string;
  awards?: ProjectAward[];
  repoUrl?: string;
  demoUrl?: string;
}

/**
 * 站点集中配置：修改这里即可快速替换个人资料、技术栈与项目作品
 */
export const siteConfig = {
  nickname: 'xiaochen',
  avatarText: 'XC',
  role: '全栈开发',
  greeting: "Hi, I'm",
  headline: '把想法打磨成清晰、好用且有质感的数字产品。',
  bio: '全栈开发工程师，横跨现代 Web 开发、OpenHarmony 鸿蒙端交互与通信，以及 ROS / 视觉 SLAM 机器人系统实践。这里集中展示我的技术栈、核心项目以及即将上线的个人博客。',
  status: '持续构建与打磨产品中',
  focusAreas: ['全栈 Web 开发', 'OpenHarmony 鸿蒙端', '设备与 ROS 通信', 'ORB_SLAM2 视觉定位'],
  // 上线前请替换为你自己的真实链接
  social: {
    github: 'https://github.com/xiaochen-afk',
    email: 'mailto:xiaochen@example.com',
    emailText: 'xiaochen@example.com',
  },
  copyrightYear: 2026,
};

export const navItems: NavItem[] = [
  { label: '首页', to: '/' },
  { label: '技术', to: '/tech' },
  { label: '项目', to: '/projects' },
  { label: '博客', to: '/blog', badge: 'Soon' },
];

export const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    title: '前端与跨端',
    subtitle: '专注 Web 界面体验、多端应用与互动视觉开发',
    accent: 'from-rose-400 to-orange-400',
    skills: [
      { name: 'Vue', level: '主力', note: '现代 Web 前端界面构建、组件化开发与交互状态管理' },
      { name: 'Flutter', level: '主力', note: '高性能跨端应用开发，统一多平台视觉与交互体验' },
      { name: "Ren'Py", level: '熟练', note: '视觉小说与互动叙事开发，脚本逻辑编排、界面定制与跨平台打包' },
    ],
  },
  {
    id: 'backend',
    title: '后端开发',
    subtitle: '稳健的业务服务架构与高并发接口能力',
    accent: 'from-amber-400 to-rose-400',
    skills: [
      { name: 'Java', level: '主力', note: '企业级后端服务开发、业务逻辑建模与系统稳定性保障' },
      { name: 'Go', level: '主力', note: '轻量高并发服务端开发、接口服务与系统工具编写' },
    ],
  },
  {
    id: 'data',
    title: '数据库',
    subtitle: '关系型数据建模、缓存加速与查询优化',
    accent: 'from-fuchsia-400 to-rose-400',
    skills: [
      { name: 'MySQL', level: '主力', note: '核心业务表结构设计、索引优化与日常数据持久化' },
      { name: 'Redis', level: '主力', note: '热点数据缓存、会话管理与高并发读写加速' },
      { name: 'PostgreSQL', level: '熟练', note: '复杂关系查询、事务一致性与扩展型数据存储' },
    ],
  },
  {
    id: 'devops',
    title: '工程化与部署',
    subtitle: '从服务器运维到容器化交付的独立上线闭环',
    accent: 'from-indigo-400 to-sky-400',
    skills: [
      { name: 'Linux', level: '主力', note: '服务器环境配置、命令行运维管理与线上排障' },
      { name: 'Nginx', level: '主力', note: '反向代理、静态资源托管、路由转发与 HTTPS 配置' },
      { name: 'Docker', level: '主力', note: '应用容器化打包、多服务编排与环境一致性部署' },
    ],
  },
];

export const soloStatement: SoloStatement = {
  badge: 'SOLO FULL-STACK',
  quote: '合作？不存在的，全是我一个人。',
  tags: ['前端 / 跨端', '后端服务', '数据库', '运维部署'],
};

/**
 * 核心项目列表
 */
export const projects: ProjectItem[] = [
  {
    id: 'openharmony-smart-home',
    title: '基于 OpenHarmony 的智能家居场景控制系统',
    subtitle: '鸿蒙端前端界面设计与多设备通信控制',
    summary:
      '面向智能家居多终端联动场景打造的 OpenHarmony 控制系统，将分散的居家设备状态采集、远程控制与场景模式切换整合至统一的鸿蒙交互界面中。',
    category: '鸿蒙 / IoT',
    status: '核心项目',
    role: '通信模块 · 鸿蒙端前端界面设计',
    featured: true,
    openSource: false,
    tags: ['OpenHarmony', 'ArkTS / ArkUI', '设备通信', '智能家居', '场景联动'],
    highlights: [
      '负责鸿蒙端前端界面与交互设计，打造清晰的设备控制面板、状态反馈展示及多场景切换视图。',
      '负责终端与设备/服务间的通信链路设计与联调，保障控制指令下发与设备状态回传稳定同步。',
      '围绕智能家居典型使用场景完成界面与通信协同，实现多设备联动控制与良好的人机交互体验。',
    ],
    awardSummary: '4 项获奖 · 2 项国奖',
    awards: [
      {
        competition: '第十八届中国大学生计算机设计大赛',
        prize: '国家二等奖',
        tier: 'national',
      },
      {
        competition: '第十六届中国大学生服务外包创新创业大赛',
        prize: '国家三等奖',
        tier: 'national',
      },
      {
        competition: '2025年全国物联网设计竞赛',
        prize: '华东地区一等奖',
        tier: 'regional',
      },
      {
        competition: '第十届网络技术挑战赛',
        prize: '华东二等奖',
        tier: 'regional',
      },
    ],
  },
  {
    id: 'garage-fire-robot',
    title: '地下车库消防机器人',
    subtitle: 'ROS 通信架构与基于 ORB_SLAM2 的环境定位建图',
    summary:
      '针对地下车库低照度、遮挡多及无 GPS 信号等复杂环境设计的消防巡检机器人系统，结合奥比中光 AstraPro 深度相机与 ROS 通信体系，实现自主视觉 SLAM 建图与定位。',
    category: '机器人 / SLAM',
    status: '核心项目',
    role: 'ROS 通信 · SLAM（ORB_SLAM2）· 深度相机接入',
    featured: true,
    openSource: false,
    tags: ['ROS', 'ORB_SLAM2', 'SLAM', '奥比中光 AstraPro', 'RGB-D 深度相机'],
    highlights: [
      '基于 ROS 搭建机器人多节点通信机制，打通视觉传感数据流、SLAM 建图模块与控制节点间的高效协同。',
      '完成奥比中光 AstraPro RGB-D 深度相机接入、驱动适配与彩色/深度图像流采集，为建图提供稳定感知输入。',
      '基于 ORB_SLAM2 实现视觉 SLAM 定位与环境地图构建，针对地下车库复杂空间结构完成建图与位姿跟踪联调。',
    ],
    awardSummary: '4 项获奖 · 3 项国奖',
    awards: [
      {
        competition: '第十九届中国大学生计算机设计大赛',
        prize: '国家二等奖',
        tier: 'national',
      },
      {
        competition: '第十一届网络技术挑战赛',
        prize: '国家二等奖',
        tier: 'national',
      },
      {
        competition: '第九届中国高校智能机器人创意大赛—产教融合赛',
        prize: '国家三等奖',
        tier: 'national',
      },
      {
        competition: '第十七届中国大学生服务外包创新创业大赛',
        prize: '省级三等奖',
        tier: 'regional',
      },
    ],
  },
];

export const blogRoadmap = [
  {
    topic: '全栈工程化实践',
    desc: 'Monorepo、端到端类型校验与前后端协作提效总结',
  },
  {
    topic: '服务端与数据库调优',
    desc: '索引排查、缓存一致性、异步队列与高可用设计记录',
  },
  {
    topic: '项目复盘与踩坑笔记',
    desc: '从 0 到 1 独立上线产品的架构取舍与真实排障日志',
  },
];
