import { siteConfig } from '../data/site';

export function Footer() {
  return (
    <footer className="relative z-10 px-4 pb-8 pt-6 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-ink-muted sm:flex-row">
        <div>
          © {siteConfig.copyrightYear} {siteConfig.nickname} · {siteConfig.role}
        </div>
        <div className="flex items-center gap-4">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-dawn-peach"
          >
            GitHub
          </a>
          <a
            href={siteConfig.social.email}
            className="transition-colors hover:text-dawn-peach"
          >
            Email
          </a>
          <span className="text-ink-soft">Hosted on GitHub Pages</span>
        </div>
      </div>
    </footer>
  );
}
