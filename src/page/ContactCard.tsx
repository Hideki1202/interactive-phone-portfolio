import { EMAIL } from '../content/contact';
import { RESUME_URL, selectContact } from '../content/summary';
import { ContactForm } from './ContactForm';
import { focusPhone } from './focusPhone';
import { Hl } from './SectionHeader';

/**
 * Cartão de contato: chamada, botões de contato, currículo e formulário. Usado no fim do resumo
 * e no fim de cada post do blog. `backToPhone` mostra o link de volta ao celular (só na home).
 */
export function ContactCard({ titleId, backToPhone = true }: { titleId: string; backToPhone?: boolean }) {
  const contact = selectContact();
  return (
    <div className="cta-card">
      <div className="cta-card__intro">
        <h2 id={titleId} className="cta-card__title">
          Let's build something <Hl>together.</Hl>
        </h2>
        <p className="t-secondary cta-card__lead">
          Have a project, an opportunity or just a question in mind? Send a message and I will get back to you.
        </p>
        <ul className="contact">
          {contact.map((c) => (
            <li key={c.id}>
              <a
                className="btn btn--secondary"
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              >
                {c.label}
              </a>
            </li>
          ))}
          <li>
            <a className="btn btn--secondary" href={RESUME_URL} download="resume.pdf">
              Download resume
            </a>
          </li>
        </ul>
        {backToPhone && (
          <p>
            <a className="link" href="#phone" onClick={focusPhone}>
              Back to the phone
            </a>
          </p>
        )}
      </div>
      <ContactForm to={EMAIL} />
    </div>
  );
}
