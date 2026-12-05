import { useState, type FormEvent } from 'react';
import { EMPTY_MESSAGE, FORM_ENDPOINT, buildMailto, type ContactMessage } from './messageLink';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Formulário de mensagem da seção de contato. `to` é o e-mail que recebe a mensagem sem endpoint. */
export function ContactForm({ to }: { to: string }) {
  const [values, setValues] = useState<ContactMessage>(EMPTY_MESSAGE);
  const [status, setStatus] = useState<Status>('idle');

  const update = (field: keyof ContactMessage) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!FORM_ENDPOINT) {
      window.location.href = buildMailto(values, to);
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setValues(EMPTY_MESSAGE);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} aria-describedby="contact-status">
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" autoComplete="name" required value={values.name} onChange={update('name')} />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={update('email')}
        />
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={5} required value={values.message} onChange={update('message')} />
      </div>
      <button type="submit" className="btn btn--primary contact-form__submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p id="contact-status" className="t-secondary contact-form__status" aria-live="polite">
        {status === 'sent' && 'Thanks! Your message was sent.'}
        {status === 'error' && 'Something went wrong. Please try again or email me directly.'}
      </p>
    </form>
  );
}
