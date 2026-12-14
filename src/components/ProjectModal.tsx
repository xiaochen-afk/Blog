import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
  UserCheck,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/site';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasAwards = Boolean(project.awards && project.awards.length > 0);
  const hasLinks = Boolean(project.demoUrl || project.repoUrl);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090c1a]/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-card page-enter relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-7"
        style={{ background: 'rgba(18, 22, 42, 0.94)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭项目详情"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-ink-muted transition-colors hover:border-rose-300/40 hover:bg-white/15 hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2 pr-10 text-xs">
          <span className="dawn-pill-tag rounded-full px-2.5 py-0.5 font-semibold">
            {project.category}
          </span>
          <span className="rounded-full border border-amber-300/25 bg-amber-400/15 px-2.5 py-0.5 font-medium text-amber-200">
            {project.status}
          </span>
          {!project.openSource && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-ink-soft">
              <Lock className="h-3 w-3" />
              未开源
            </span>
          )}
        </div>

        <h3
          id="project-modal-title"
          className="mt-3 font-serif text-2xl font-bold text-ink"
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-dawn-peach">
          {project.subtitle}
        </p>

        {/* 核心职责 */}
        <div className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-ink">
          <UserCheck className="h-3.5 w-3.5 shrink-0 text-dawn-secondary" />
          <span>负责模块：{project.role}</span>
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
          {project.summary}
        </p>

        {/* 获奖成果区 */}
        {hasAwards && (
          <div className="mt-5">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-dawn-secondary">
              <Award className="h-3.5 w-3.5" />
              <span>获奖成果（{project.awards!.length} 项）</span>
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.awards!.map((award) => (
                <li
                  key={`${award.competition}-${award.prize}`}
                  className="glass-subcard flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"
                >
                  <span className="leading-snug text-ink">
                    {award.competition}
                  </span>
                  <span
                    className={[
                      'shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                      award.tier === 'national'
                        ? 'border-amber-300/40 bg-amber-400/20 text-amber-200'
                        : 'border-rose-300/30 bg-rose-400/16 text-rose-200',
                    ].join(' ')}
                  >
                    {award.prize}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            核心工作与技术实现
          </h4>
          <ul className="mt-2.5 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm leading-relaxed text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-dawn-secondary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/15 bg-white/[0.08] px-2.5 py-1 font-mono text-xs text-ink"
            >
              {tag}
            </span>
          ))}
        </div>

        {hasLinks ? (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="dawn-btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm"
              >
                <span>在线预览</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-rose-300/40 hover:bg-white/15"
              >
                <Github className="h-4 w-4" />
                <span>查看源码</span>
              </a>
            )}
          </div>
        ) : (
          !project.openSource && (
            <div className="mt-6 flex items-center gap-2 border-t border-white/12 pt-4 text-xs text-ink-soft">
              <Lock className="h-3.5 w-3.5" />
              <span>本项目为竞赛实践项目，暂未对外开源。</span>
            </div>
          )
        )}
      </div>
    </div>,
    document.body
  );
}
