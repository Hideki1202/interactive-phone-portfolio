import { useState, type FormEvent } from 'react';
import { EMAIL_HREF, PROFILE } from '../../content/contact';
import { Avatar } from '../../components/photos';
import { useNavigation } from '../../state/navigation';

/** App Messages: o visitante escreve e o envio abre o e-mail (mailto) com o texto pronto. */
export function MessagesApp() {
  const nav = useNavigation();
  const [text, setText] = useState('');
  const [sent, setSent] = useState<string[]>([]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    const body = text.trim();
    if (!body) return;
    setSent((list) => [...list, body]);
    setText('');
    window.location.href = `${EMAIL_HREF}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="app-full messages-app">
      <div className="ms-bar">
        <button type="button" className="ms-back" onClick={nav.goBack} aria-label="Back to home">
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
        </button>
        <Avatar photo={PROFILE.photo} initials={PROFILE.initials} className="ms-avatar" eager />
        <span className="ms-name">{PROFILE.name}</span>
      </div>

      <div className="ms-thread">
        <p className="ms-bubble ms-bubble--in">
          Hi! Thanks for visiting my portfolio. Leave me a message and it will open in your email app.
        </p>
        {sent.map((m, i) => (
          <p key={`${i}-${m}`} className="ms-bubble ms-bubble--out">
            {m}
          </p>
        ))}
      </div>

      <form className="ms-composer" onSubmit={send}>
        <input
          type="text"
          placeholder="Message"
          aria-label="Message"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" aria-label="Send message" disabled={!text.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
