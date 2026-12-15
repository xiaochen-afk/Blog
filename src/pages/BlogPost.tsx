import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { getPostBySlug, sortedPosts } from '../data/posts';

export function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [slug]);

  if (!post) return <Navigate to="/blog" replace />;

  const currentIndex = sortedPosts.findIndex((item) => item.slug === post.slug);
  const nextPost = sortedPosts[currentIndex + 1];

  return (
    <div className="page-enter">
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-0.5 bg-gradient-to-r from-rose-400 via-orange-400 to-amber-300 transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />

      <article className="glass-card mx-auto max-w-3xl rounded-3xl p-6 sm:p-10">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-dawn-peach transition-colors hover:text-dawn-secondary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          返回文章列表
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-soft">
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

        <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 border-l-2 border-rose-300/50 pl-4 text-sm leading-relaxed text-ink-muted">
          {post.summary}
        </p>

        <div className="mt-8 space-y-5">
          {post.blocks.map((block, index) => {
            if (block.type === 'heading') {
              return (
                <h2
                  key={index}
                  className="pt-3 font-serif text-xl font-bold text-ink"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'list') {
              return (
                <ul key={index} className="list-disc space-y-2 pl-5">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="text-[15px] leading-7 text-ink-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'quote') {
              return (
                <blockquote
                  key={index}
                  className="rounded-2xl border border-rose-300/25 bg-rose-400/10 px-5 py-4 font-serif text-base font-semibold leading-relaxed text-rose-100"
                >
                  {block.text}
                </blockquote>
              );
            }
            return (
              <p key={index} className="text-[15px] leading-8 text-ink-muted">
                {block.text}
              </p>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap gap-1.5 border-t border-white/12 pt-5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 font-mono text-[11px] text-ink"
            >
              #{tag}
            </span>
          ))}
        </div>

        {nextPost && (
          <Link
            to={`/blog/${nextPost.slug}`}
            className="glass-subcard glass-subcard-hover mt-6 flex items-center justify-between gap-4 rounded-2xl p-4"
          >
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                下一篇
              </span>
              <span className="mt-1 block text-sm font-bold text-ink">
                {nextPost.title}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-dawn-peach" />
          </Link>
        )}
      </article>
    </div>
  );
}
