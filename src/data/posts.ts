export type PostBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  tags: string[];
  readingMinutes: number;
  blocks: PostBlock[];
}

/**
 * 博客文章数据：在这里新增一篇对象，博客列表、首页最新文章和文章页会自动更新。
 * date 使用 YYYY-MM-DD；blocks 按顺序写段落、标题、列表和引用即可。
 */
export const posts: BlogPost[] = [
  {
    slug: 'from-portfolio-to-growing-space',
    title: '把这个博客，从作品集改成会持续生长的个人空间',
    summary:
      '作品集负责证明我做过什么，博客负责记录我是怎么想的。这篇是这个站点的起点：为什么要开始写，以及接下来准备写什么。',
    date: '2026-12-16',
    category: '站点手记',
    tags: ['博客', '个人主页', '工程实践'],
    readingMinutes: 3,
    blocks: [
      {
        type: 'paragraph',
        text: '这个站点最初更像一张放大的名片：首页介绍我是谁，技术页列出我会什么，项目页展示我做过什么。这些信息当然重要，但它们都是静止的——访客看完一次，就没有再回来的理由，我自己也没有一个地方沉淀做项目时的判断和踩过的坑。',
      },
      {
        type: 'quote',
        text: '作品集负责证明我做过什么，博客负责记录我是怎么想的。',
      },
      { type: 'heading', text: '为什么要开始写' },
      {
        type: 'paragraph',
        text: '做 OpenHarmony 智能家居和地下车库消防机器人这两个项目时，真正花时间的往往不是写代码本身，而是通信链路怎么设计、设备状态如何同步、深度相机的数据流怎样稳定接入、SLAM 在低照度环境里为什么会飘。这些过程如果不写下来，过几个月就只剩一个获奖结果，中间的取舍全部丢失。',
      },
      {
        type: 'paragraph',
        text: '写作是把经验变成可复用资产的最便宜的方式。写给别人看是附带的，先写给未来的自己：下次遇到类似问题时，能直接翻到当时的方案和失败记录。',
      },
      { type: 'heading', text: '接下来准备写什么' },
      {
        type: 'list',
        items: [
          '项目复盘：两个核心项目从方案选型、通信设计到联调排障的完整过程；',
          '工程实践：全栈开发里数据库设计、缓存、部署上线这些环节的真实取舍；',
          '踩坑笔记：那些查了很久才定位的问题，以及最后是怎么解决的。',
        ],
      },
      { type: 'heading', text: '这个站点的组织方式' },
      {
        type: 'paragraph',
        text: '首页放最新文章和精选项目，技术页是能力图谱，项目页是带获奖记录的完整案例，博客则按时间持续更新。视觉上保留暮霞背景和毛玻璃卡片，但正文区提高了底色不透明度，让长文读起来不费眼睛。',
      },
      {
        type: 'paragraph',
        text: '这篇文章就是第一篇。不追求一次写得多完美，先让它开始生长。',
      },
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export function getPostBySlug(slug: string | undefined) {
  return posts.find((post) => post.slug === slug);
}
