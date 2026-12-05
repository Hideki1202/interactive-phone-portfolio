/** Barra de navegação do site: âncoras para as seções e para o celular. */
const LINKS = [
  { id: 'phone', label: 'Phone' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Site">
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="#top">
          MH
        </a>
        <ul className="site-nav__links">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
