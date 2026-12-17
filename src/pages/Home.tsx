import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  BookOpen,
  CalendarDays,
  Clock3,
  Layers,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  projects,
  siteConfig,
  techCategories,
  type ProjectItem,
} from '../data/site';
import { ProjectModal } from '../components/ProjectModal';
import { sortedPosts } from '../data/posts';

const categoryIcons: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  data: Database,
  devops: Terminal,
};

export function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const avatarUrl = `${import.meta.env.BASE_URL}${siteConfig.avatar}`;

  const spotlight = featuredProjects[featuredIndex] ?? projects[0];
  const totalAwards = projects.reduce(
    (sum, project) => sum + (project.awards?.length ?? 0),
    0
  );
  const nationalAwards = projects.reduce(
    (sum, project) =>
      sum + (project.awards?.filter((a) => a.tier === 'national').length ?? 0),
    0
  );

  const handlePrev = () => {
    setFeaturedIndex((prev) =>
      prev === 0 ? featuredProjects.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setFeaturedIndex((prev) =>
      prev === featuredProjects.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="page-enter space-y-5">
      {/* Row 1: 个人 Hero + 精选项目主推 Bento 卡片 */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 左侧 Hero 个人名片 */}
        <div className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-rose-300/35 shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-16 sm:w-16">
                <img
                  src={avatarUrl}
                  alt={`${siteConfig.nickname} 头像`}
                  className="h-full w-full scale-[1.06] object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-300/25 bg-white/[0.08] px-3 py-1 text-xs font-medium text-rose-100">
                  <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.85)]" />
                  <span>{siteConfig.status}</span>
                </div>

                <h1 className="mt-2 font-serif text-2xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
                  {siteConfig.greeting}{' '}
                  <span className="dawn-gradient-text">{siteConfig.nickname}</span>.
                </h1>
              </div>
            </div>

            <p className="mt-4 text-base font-semibold text-ink sm:text-lg">
              {siteConfig.role} · {siteConfig.headline}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
              {siteConfig.bio}
            </p>

            <dl className="mt-6 grid max-w-md grid-cols-3 gap-3">
              {[
                { value: projects.length, label: '核心项目' },
                { value: totalAwards, label: '竞赛获奖' },
                { value: nationalAwards, label: '国家级奖项' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-subcard rounded-2xl px-3 py-2.5 text-center"
                >
                  <dt className="order-2 mt-0.5 block text-[11px] text-ink-soft">
                    {stat.label}
                  </dt>
                  <dd className="font-mono text-xl font-bold text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="dawn-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
            >
              <span>浏览项目作品</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/tech"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rose-300/40 hover:bg-white/15"
            >
              <span>查看技术栈</span>
            </Link>
          </div>
        </div>

        {/* 右侧 精选项目主推卡片 */}
        <div className="glass-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 lg:col-span-5">
          {/* 暮霞暖光微晕点缀 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(251, 113, 133, 0.28), rgba(251, 191, 36, 0.16), transparent 72%)',
            }}
          />

          <div className="relative">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-dawn-secondary">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Project
              </span>

              {featuredProjects.length > 1 && (
                <div className="flex items-center gap-1">
                  <span className="mr-1 font-mono text-xs text-ink-soft">
                    {featuredIndex + 1}/{featuredProjects.length}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="上一个精选项目"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-ink-muted transition-colors hover:border-rose-300/40 hover:bg-white/15 hover:text-ink"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="下一个精选项目"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-ink-muted transition-colors hover:border-rose-300/40 hover:bg-white/15 hover:text-ink"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="dawn-pill-tag rounded-full px-2.5 py-0.5 font-medium">
                {spotlight.category}
              </span>
              {spotlight.awardSummary && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-amber-400/18 px-2.5 py-0.5 font-medium text-amber-200">
                  <Award className="h-3 w-3" />
                  <span>{spotlight.awardSummary}</span>
                </span>
              )}
            </div>

            <h2 className="mt-3 font-serif text-xl font-bold leading-snug text-ink">
              {spotlight.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-dawn-peach">
              负责：{spotlight.role}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              {spotlight.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {spotlight.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/15 bg-white/[0.08] px-2 py-0.5 font-mono text-xs text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mt-6 flex items-center justify-between border-t border-white/12 pt-4 text-sm">
            <button
              type="button"
              onClick={() => setActiveProject(spotlight)}
              className="inline-flex items-center gap-1 font-semibold text-dawn-peach transition-colors hover:text-dawn-secondary"
            >
              <span>查看项目亮点</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              to="/projects"
              className="text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              全部 {projects.length} 个项目 →
            </Link>
          </div>
        </div>
      </section>

      {/* Row 2: 核心技术域 + 精选作品速览 */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 左侧 技术域四宫格 */}
        <div className="glass-card rounded-3xl p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-dawn-peach" />
              <h2 className="text-base font-bold text-ink">全栈技术域</h2>
            </div>
            <Link
              to="/tech"
              className="text-xs font-medium text-dawn-peach transition-colors hover:text-dawn-secondary"
            >
              完整图谱 →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {techCategories.map((cat) => {
              const Icon = categoryIcons[cat.id] ?? Code2;
              return (
                <Link
                  key={cat.id}
                  to={`/tech?cat=${cat.id}`}
                  className="glass-subcard glass-subcard-hover group rounded-2xl p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${cat.accent} text-[#1c1018] shadow-sm`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs text-ink-soft">
                      {cat.skills.length} 项
                    </span>
                  </div>
                  <div className="mt-3 text-sm font-bold text-ink group-hover:text-dawn-peach">
                    {cat.title}
                  </div>
                  <div className="mt-1 truncate text-xs text-ink-muted">
                    {cat.skills
                      .slice(0, 2)
                      .map((s) => s.name)
                      .join(' · ')}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* 右侧 最新文章：给访客一个回来的理由 */}
        <div className="glass-card rounded-3xl p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-dawn-peach" />
              <h2 className="text-base font-bold text-ink">最新文章</h2>
            </div>
            <Link
              to="/blog"
              className="text-xs font-medium text-dawn-peach transition-colors hover:text-dawn-secondary"
            >
              全部文章 →
            </Link>
          </div>

          <div className="mt-4 space-y-3.5">
            {sortedPosts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="glass-subcard glass-subcard-hover group block rounded-2xl p-4"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-ink-soft">
                  <span className="dawn-pill-tag rounded-full px-2 py-0.5 font-medium">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3 w-3" />
                    约 {post.readingMinutes} 分钟
                  </span>
                </div>
                <div className="mt-2 text-sm font-bold leading-snug text-ink group-hover:text-dawn-peach">
                  {post.title}
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                  {post.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Row 3: 底部关注方向 + 博客筹备预告条 */}
      <section className="glass-card flex flex-col justify-between gap-4 rounded-3xl px-6 py-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
            当前聚焦
          </span>
          {siteConfig.focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-xs font-medium text-ink"
            >
              {area}
            </span>
          ))}
        </div>

        <Link
          to="/blog"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-dawn-peach transition-colors hover:text-dawn-secondary"
        >
          <span>去博客看看最新文章</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
