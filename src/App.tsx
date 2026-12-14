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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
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
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
