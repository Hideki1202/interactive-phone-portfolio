import type { ReactNode } from 'react';
import { EMAIL, EMAIL_HREF, GITHUB_URL, LINKEDIN_URL, PROFILE } from '../../content/contact';
import { Avatar } from '../../components/photos';
import { useNavigation } from '../../state/navigation';

const icon = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

interface ContactAction {
  id: string;
  label: string;
  href: string;
  external: boolean;
  glyph: ReactNode;
}

const ACTIONS: readonly ContactAction[] = [
  {
    id: 'mail',
    label: 'mail',
    href: EMAIL_HREF,
    external: false,
    glyph: (
      <svg {...icon}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3.5 7l8.5 6 8.5-6" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'linkedin',
    href: LINKEDIN_URL,
    external: true,
    glyph: (
      <svg {...icon}>
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
        <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'github',
    href: GITHUB_URL,
    external: true,
    glyph: (
      <svg {...icon}>
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
      </svg>
    ),
  },
];

const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** App Contacts: abre direto no cartão de contato do próprio autor. */
export function ContactsApp() {
  const nav = useNavigation();

  return (
    <div className="app-full contacts-app">
      <div className="contacts-nav">
        <button type="button" className="contacts-back" onClick={nav.goBack}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
          Home
        </button>
      </div>

      <header className="contact-header">
        <Avatar photo={PROFILE.photo} initials={PROFILE.initials} className="contact-avatar" eager />
        <h1 className="contact-name">{PROFILE.name}</h1>
        <p className="contact-title">{PROFILE.title}</p>
      </header>

      <nav className="contact-actions" aria-label="Contact actions">
        {ACTIONS.map((action) => (
          <a
            key={action.id}
            className="contact-action"
            href={action.href}
            {...(action.external ? externalProps : {})}
          >
            {action.glyph}
            <span>{action.label}</span>
          </a>
        ))}
      </nav>

      <section className="contact-card">
        <span className="contact-card__label">email</span>
        <a href={EMAIL_HREF}>{EMAIL}</a>
      </section>

      <section className="contact-card">
        <span className="contact-card__label">linkedin</span>
        <a href={LINKEDIN_URL} {...externalProps}>
          {LINKEDIN_URL}
        </a>
      </section>

      <section className="contact-card">
        <span className="contact-card__label">github</span>
        <a href={GITHUB_URL} {...externalProps}>
          {GITHUB_URL}
        </a>
      </section>

      <section className="contact-card contact-card--notes">
        <span className="contact-card__label">Notes</span>
        <p>{PROFILE.notes}</p>
      </section>

      <a className="contact-send" href={EMAIL_HREF}>
        Send Message
      </a>
    </div>
  );
}
