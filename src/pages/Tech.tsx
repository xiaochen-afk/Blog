import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Code2, Cpu, Database, Flame, Server, Terminal } from 'lucide-react';
import { soloStatement, techCategories } from '../data/site';

const categoryIcons: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  data: Database,
  devops: Terminal,
};

const levelStyles: Record<string, string> = {
  主力: 'bg-rose-400/18 text-rose-200 border-rose-300/30',
  熟练: 'bg-amber-400/16 text-amber-200 border-amber-300/25',
  实践: 'bg-white/10 text-ink-muted border-white/20',
};

export function Tech() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get('cat') || 'all';

  const visibleCategories = useMemo(() => {
    if (selected === 'all') return techCategories;
    const filtered = techCategories.filter((c) => c.id === selected);
    return filtered.length > 0 ? filtered : techCategories;
  }, [selected]);

  const handleSelect = (id: string) => {
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ cat: id });
    }
  };

  return (
    <div className="page-enter space-y-6">
      {/* 页面头与分类筛选 */}
      <section className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-dawn-secondary">
              <Cpu className="h-3.5 w-3.5" />
              Tech Stack
            </span>
            <h1 className="mt-2 font-serif text-3xl font-bold text-ink">
              全栈技术图谱
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
              覆盖前端跨端、后端开发、数据库与服务器工程化的核心技术栈，能够独立完成从界面到上线的完整闭环。
            </p>
          </div>
          <div className="font-mono text-xs text-ink-soft">
            {techCategories.length} 大领域 ·{' '}
            {techCategories.reduce((sum, c) => sum + c.skills.length, 0)} 项技术
          </div>
        </div>

        {/* 筛选按钮 */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleSelect('all')}
            className={[
              'rounded-full px-4 py-1.5 text-xs font-medium transition-all',
              selected === 'all'
                ? 'dawn-btn-primary'
                : 'border border-white/15 bg-white/[0.08] text-ink-muted hover:border-rose-300/35 hover:bg-white/15 hover:text-ink',
            ].join(' ')}
          >
            全部领域
          </button>
          {techCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelect(cat.id)}
              className={[
                'rounded-full px-4 py-1.5 text-xs font-medium transition-all',
                selected === cat.id
                  ? 'dawn-btn-primary'
                  : 'border border-white/15 bg-white/[0.08] text-ink-muted hover:border-rose-300/35 hover:bg-white/15 hover:text-ink',
              ].join(' ')}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </section>

      {/* 技术领域卡片网格 */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleCategories.map((category) => {
          const Icon = categoryIcons[category.id] ?? Code2;
          return (
            <article
              key={category.id}
              className="glass-card glass-card-hover rounded-3xl p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} text-[#1c1018] shadow-sm`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-ink">
                      {category.title}
                    </h2>
                    <p className="text-xs text-ink-muted">{category.subtitle}</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-ink-soft">
                  {category.skills.length}
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="glass-subcard rounded-2xl px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-ink">
                        {skill.name}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${levelStyles[skill.level]}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {skill.note}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </section>

      {/* 合并后的独立全栈宣言大卡 */}
      <section className="glass-card relative overflow-hidden rounded-3xl px-6 py-8 text-center sm:px-10 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(251, 113, 133, 0.24), rgba(251, 191, 36, 0.16), transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-14 -left-12 h-44 w-44 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(251, 191, 36, 0.16), rgba(251, 113, 133, 0.14), transparent 72%)',
          }}
        />

        <div className="relative">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/25 bg-amber-400/12 px-3 py-1 font-mono text-xs font-semibold text-dawn-secondary">
            <Flame className="h-3.5 w-3.5" />
            <span>{soloStatement.badge}</span>
          </div>

          <h2 className="mt-4 font-serif text-2xl font-bold tracking-wide text-ink sm:text-3xl">
            <span className="dawn-gradient-text">{soloStatement.quote}</span>
          </h2>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {soloStatement.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-xs font-medium text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
