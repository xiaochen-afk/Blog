import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { FallingParticles } from './components/FallingParticles';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Tech } from './pages/Tech';
import { Projects } from './pages/Projects';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { getPostBySlug } from './data/posts';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'xiaochen · 全栈开发',
    description: 'xiaochen 的个人主页：全栈开发、OpenHarmony、ROS / 视觉 SLAM 项目与博客文章。',
  },
  '/tech': {
    title: '技术图谱 · xiaochen',
    description: 'xiaochen 的全栈技术图谱：前端与跨端、后端、数据库、工程化与部署。',
  },
  '/projects': {
    title: '项目作品 · xiaochen',
    description: 'xiaochen 的精选项目：OpenHarmony 智能家居系统与地下车库消防机器人，含职责与获奖记录。',
  },
  '/blog': {
    title: '博客文章 · xiaochen',
    description: 'xiaochen 的博客：项目复盘、工程实践与踩坑笔记。',
  },
};

function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const postMatch = pathname.match(/^\/blog\/(.+)$/);
    const post = postMatch ? getPostBySlug(postMatch[1]) : undefined;
    const meta = post
      ? { title: `${post.title} · xiaochen`, description: post.summary }
      : pageMeta[pathname] ?? pageMeta['/'];
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description);
  }, [pathname]);
  return null;
}

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <PageMeta />
      <div className="relative flex min-h-screen flex-col">
        <AmbientBackdrop />
        <FallingParticles />
        <Navbar />
        <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 pb-8 pt-6 sm:px-6 sm:pt-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tech" element={<Tech />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
