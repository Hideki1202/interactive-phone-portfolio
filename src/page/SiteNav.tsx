import { useEffect, useState } from 'react';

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

export function SiteNav({ enabled }: { enabled: boolean }) {
  const active = useActiveSection(enabled);

  return (
    <nav className="site-nav" aria-label="Site">
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="#top" aria-label="Back to top">
          MH
        </a>
        <ul className="site-nav__segment">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="site-nav__cta" href="#contact">
          Get in touch
        </a>
      </div>
    </nav>
  );
}
