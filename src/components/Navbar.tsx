import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Github, Mail, Menu, X } from 'lucide-react';
import { navItems, siteConfig } from '../data/site';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <nav className="glass-nav flex items-center justify-between rounded-2xl px-4 py-2.5 sm:px-5">
          {/* 左侧头像与昵称 */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold tracking-wide text-[#1c1018] shadow-glow transition-transform duration-200 group-hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #fb7185 0%, #fbbf24 100%)',
              }}
            >
              {siteConfig.avatarText}
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-ink">
                {siteConfig.nickname}
              </div>
              <div className="text-[11px] font-medium text-ink-muted">
                {siteConfig.role}
              </div>
            </div>
          </Link>

          {/* 中间桌面端导航胶囊 */}
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'font-semibold text-[#1c1018] shadow-glow'
                      : 'text-ink-muted hover:bg-white/10 hover:text-ink',
                  ].join(' ')
                }
                style={({ isActive }) =>
                  isActive
                    ? {
                        background:
                          'linear-gradient(135deg, #fb7185 0%, #f97316 58%, #fbbf24 100%)',
                      }
                    : undefined
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {item.badge && (
                      <span
                        className={[
                          'rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none',
                          isActive
                            ? 'bg-black/15 text-[#1c1018]'
                            : 'bg-rose-400/15 text-rose-200',
                        ].join(' ')}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* 右侧社交图标 & 移动端菜单按钮 */}
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-ink-muted transition-colors hover:border-rose-300/40 hover:bg-white/15 hover:text-dawn-peach"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.email}
              aria-label="发送邮件"
              title={siteConfig.social.emailText}
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-ink-muted transition-colors hover:border-rose-300/40 hover:bg-white/15 hover:text-dawn-peach sm:flex"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="切换导航菜单"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-ink md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* 移动端下拉导航 */}
        {mobileOpen && (
          <div className="glass-card mt-2 rounded-2xl p-2 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    [
                      'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'font-semibold text-[#1c1018] shadow-sm'
                        : 'text-ink-muted hover:bg-white/10 hover:text-ink',
                    ].join(' ')
                  }
                  style={({ isActive }) =>
                    isActive
                      ? {
                          background:
                            'linear-gradient(135deg, #fb7185 0%, #fbbf24 100%)',
                        }
                      : undefined
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {item.badge && (
                        <span
                          className={[
                            'rounded-full px-2 py-0.5 text-[11px] font-semibold',
                            isActive
                              ? 'bg-black/15 text-[#1c1018]'
                              : 'bg-rose-400/15 text-rose-200',
                          ].join(' ')}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
