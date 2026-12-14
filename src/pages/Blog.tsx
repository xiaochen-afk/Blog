import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, PenLine } from 'lucide-react';
import { blogRoadmap } from '../data/site';

export function Blog() {
  return (
    <div className="page-enter">
      <section className="glass-card mx-auto max-w-3xl rounded-3xl p-7 text-center sm:p-10">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-[#1c1018] shadow-glow"
          style={{
            background: 'linear-gradient(135deg, #fb7185 0%, #fbbf24 100%)',
          }}
        >
          <PenLine className="h-6 w-6" />
        </div>

        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-rose-300/25 bg-white/[0.08] px-3 py-1 font-mono text-xs font-semibold text-dawn-peach">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Blog · Coming Soon</span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-bold text-ink">
          博客栏目正在筹备中
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
          当前站点优先开放个人主页、全栈技术图谱与精选项目展示。后续会接入本地 Markdown 写作与归档系统，敬请期待。
        </p>

        {/* 后续写作方向预览 */}
        <div className="mt-7 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
          {blogRoadmap.map((item) => (
            <div key={item.topic} className="glass-subcard rounded-2xl p-4">
              <div className="text-sm font-bold text-ink">{item.topic}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/projects"
            className="dawn-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
          >
            <span>先逛逛项目作品</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rose-300/40 hover:bg-white/15"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>返回首页</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
