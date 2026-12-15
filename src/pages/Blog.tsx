import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock3,
  PenLine,
  Search,
} from 'lucide-react';
import { blogRoadmap } from '../data/site';
import { sortedPosts } from '../data/posts';

export function Blog() {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('全部');

  const tags = useMemo(
    () => ['全部', ...Array.from(new Set(sortedPosts.flatMap((p) => p.tags)))],
    []
  );

  const filteredPosts = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return sortedPosts.filter((post) => {
      const matchesTag = activeTag === '全部' || post.tags.includes(activeTag);
      const matchesQuery =
        !keyword ||
        [post.title, post.summary, post.category, ...post.tags]
          .join(' ')
          .toLowerCase()
          .includes(keyword);
      return matchesTag && matchesQuery;
    });
  }, [activeTag, query]);

  return (
    <div className="page-enter space-y-5">
      <section className="glass-card rounded-3xl p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-dawn-secondary">
          <BookOpen className="h-3.5 w-3.5" />
          Writing
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold text-ink">博客文章</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
          记录项目复盘、工程实践和踩坑笔记。作品集证明我做过什么，这里记录我是怎么想的。
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <span className="sr-only">搜索文章</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索标题、摘要或标签…"
              className="w-full rounded-full border border-white/15 bg-black/25 py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-soft focus:border-rose-300/50 focus:outline-none"
            />
          </label>
          <span className="font-mono text-xs text-ink-soft">
            共 {sortedPosts.length} 篇
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={[
                'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                activeTag === tag
                  ? 'dawn-btn-primary'
                  : 'border border-white/15 bg-white/[0.08] text-ink-muted hover:border-rose-300/35 hover:bg-white/15 hover:text-ink',
              ].join(' ')}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        {filteredPosts.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="glass-card glass-card-hover group block rounded-3xl p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-soft">
              <span className="dawn-pill-tag rounded-full px-2.5 py-0.5 font-medium">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock3 className="h-3.5 w-3.5" />
                约 {post.readingMinutes} 分钟
              </span>
            </div>
            <h2 className="mt-3 font-serif text-xl font-bold leading-snug text-ink group-hover:text-dawn-peach sm:text-2xl">
              {post.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {post.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span key={tag} className="font-mono text-[11px] text-ink-soft">
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-dawn-peach">
                阅读全文
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}

        {filteredPosts.length === 0 && (
          <div className="glass-card rounded-3xl p-8 text-center text-sm text-ink-muted">
            没有找到匹配的文章，换个关键词试试。
          </div>
        )}
      </section>

      <section className="glass-card rounded-3xl p-6 sm:p-7">
        <div className="flex items-center gap-2">
          <PenLine className="h-4 w-4 text-dawn-peach" />
          <h2 className="text-base font-bold text-ink">接下来想写</h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {blogRoadmap.map((item) => (
            <div key={item.topic} className="glass-subcard rounded-2xl p-4">
              <div className="text-sm font-bold text-ink">{item.topic}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
