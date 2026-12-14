import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  FolderKanban,
  Github,
  Lock,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { projects, type ProjectItem } from '../data/site';
import { ProjectModal } from '../components/ProjectModal';

export function Projects() {
  const filterOptions = useMemo(
    () => ['全部', ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === '全部') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalAwards = useMemo(
    () => projects.reduce((sum, p) => sum + (p.awards?.length ?? 0), 0),
    []
  );

  return (
    <div className="page-enter space-y-6">
      {/* 顶部标题与筛选栏 */}
      <section className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-dawn-secondary">
              <FolderKanban className="h-3.5 w-3.5" />
              Selected Works
            </span>
            <h1 className="mt-2 font-serif text-3xl font-bold text-ink">
              项目作品集
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
              收录我在 OpenHarmony 智能家居与 ROS / 视觉 SLAM 机器人方向的竞赛实践项目。点击卡片可查看完整职责、技术实现与获奖成果。
            </p>
          </div>
          <div className="font-mono text-xs text-ink-soft">
            共 {filteredProjects.length} 个项目 · {totalAwards} 项获奖
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {filterOptions.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={[
                'rounded-full px-4 py-1.5 text-xs font-medium transition-all',
                selectedCategory === cat
                  ? 'dawn-btn-primary'
                  : 'border border-white/15 bg-white/[0.08] text-ink-muted hover:border-rose-300/35 hover:bg-white/15 hover:text-ink',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 项目卡片网格 */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            onClick={() => setActiveProject(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveProject(project);
              }
            }}
            className="glass-card glass-card-hover group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-6"
          >
            {project.featured && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(251, 113, 133, 0.24), rgba(251, 191, 36, 0.14), transparent 72%)',
                }}
              />
            )}

            <div className="relative">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="dawn-pill-tag rounded-full px-2.5 py-0.5 font-semibold">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-amber-300/25 bg-amber-400/15 px-2.5 py-0.5 font-medium text-amber-200">
                    {project.status}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 font-medium text-dawn-secondary">
                      <Sparkles className="h-3 w-3" />
                      精选
                    </span>
                  )}
                </div>
                {!project.openSource && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-ink-soft">
                    <Lock className="h-3 w-3" />
                    未开源
                  </span>
                )}
              </div>

              <h2 className="mt-4 font-serif text-xl font-bold leading-snug text-ink transition-colors group-hover:text-dawn-peach">
                {project.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-dawn-peach">
                {project.subtitle}
              </p>

              {/* 核心职责条 */}
              <div className="glass-subcard mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-ink">
                <UserCheck className="h-3.5 w-3.5 shrink-0 text-dawn-secondary" />
                <span className="truncate">负责：{project.role}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {project.summary}
              </p>

              {/* 获奖成果列表 */}
              {project.awards && project.awards.length > 0 && (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-dawn-secondary">
                      <Award className="h-3.5 w-3.5" />
                      <span>项目获奖成果</span>
                    </span>
                    <span className="font-mono text-[11px] text-ink-soft">
                      {project.awards.length} 项
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {project.awards.map((award) => (
                      <div
                        key={`${award.competition}-${award.prize}`}
                        className="glass-subcard flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-xs"
                      >
                        <span className="leading-snug text-ink">
                          {award.competition}
                        </span>
                        <span
                          className={[
                            'shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold',
                            award.tier === 'national'
                              ? 'border-amber-300/40 bg-amber-400/20 text-amber-200'
                              : 'border-rose-300/30 bg-rose-400/16 text-rose-200',
                          ].join(' ')}
                        >
                          {award.prize}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/15 bg-white/[0.08] px-2.5 py-0.5 font-mono text-xs text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-6 flex items-center justify-between border-t border-white/12 pt-4">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-dawn-peach">
                <span>查看职责与实现详情</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>

              <div
                className="flex items-center gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} 源码`}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-ink-muted transition-colors hover:border-rose-300/40 hover:bg-white/15 hover:text-ink"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} 预览`}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-ink-muted transition-colors hover:border-rose-300/40 hover:bg-white/15 hover:text-dawn-peach"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
