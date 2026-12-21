import { useEffect, useState } from 'react';
import { blogHash, type View } from './route';
import { applyTheme, readTheme, type Theme } from './theme';

const SECTIONS = [
  { id: 'phone', label: 'Phone' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Seção que está no centro da tela. Com `enabled` falso (página de projeto), nenhuma fica destacada.
 */
function useActiveSection(enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') {
      setActive(null);
      return;
    }
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      // Faixa estreita no meio da tela: a seção que cruza o centro é a ativa.
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);

  return active;
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

/**
 * Navbar. Na home, destaca a seção no centro da tela; nas rotas do blog, destaca "Blog".
 * Fora da home, os itens de seção (`#projects`) levam de volta ao portfólio, na seção certa.
 */
export function SiteNav({ view }: { view: View }) {
  const section = useActiveSection(view.kind === 'home');
  const onBlog = view.kind === 'blog-list' || view.kind === 'blog-post';
  const [theme, setTheme] = useState<Theme>(readTheme);

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    setTheme(next);
  }

  return (
    <nav className="site-nav" aria-label="Site">
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="#top" aria-label="Back to top">
          MH
        </a>
        <ul className="site-nav__segment segmented">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={section === s.id ? 'true' : undefined}>
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={blogHash()} aria-current={onBlog ? 'page' : undefined}>
              Blog
            </a>
          </li>
        </ul>
        <button
          type="button"
          className="site-nav__theme"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        <a className="site-nav__cta" href="#contact">
          Get in touch
        </a>
      </div>
    </nav>
  );
}
