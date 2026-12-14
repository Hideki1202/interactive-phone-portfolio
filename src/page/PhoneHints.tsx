import { useEffect, useState } from 'react';

/** Tempo que cada aviso fica na tela antes de passar para o próximo. */
const ROTATE_MS = 6000;

/** Avisos que explicam como usar o celular e convidam a navegar por ele. */
const HINTS = [
  {
    title: 'Tap an app to open it',
    text: 'Each app holds a different part of my story. ProjTok has my projects, TechZap my skills, InstaMe my journey and Files my resume.',
  },
  {
    title: 'Go back home',
    text: 'Tap the bottom bar, or swipe up from it, to return to the home screen whenever you want.',
  },
  {
    title: 'Go back one screen',
    text: 'Swipe in from the left or right edge of the phone to go back, the same way you would on a real device.',
  },
];

/**
 * Avisos que giram sozinhos dentro da seção do celular. Param quando o mouse ou o foco está em cima
 * e podem ser fechados. Aparecem só depois que o aparelho entra na tela.
 */
export function PhoneHints({ visible }: { visible: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (!visible || paused || closed) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % HINTS.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [visible, paused, closed]);

  if (!visible || closed) return null;
  const hint = HINTS[index];

  return (
    <aside
      className="phone-hints"
      aria-label="How to use the phone"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="phone-hints__head">
        <p className="t-caption phone-hints__kicker">Try it</p>
        <button type="button" className="phone-hints__close" aria-label="Hide these tips" onClick={() => setClosed(true)}>
          ×
        </button>
      </div>
      <div key={index} className="phone-hints__body" aria-live="polite">
        <h3 className="t-headline">{hint.title}</h3>
        <p className="t-secondary">{hint.text}</p>
      </div>
      <div className="phone-hints__dots" role="group" aria-label="Choose a tip">
        {HINTS.map((h, i) => (
          <button
            key={h.title}
            type="button"
            className="phone-hints__dot"
            aria-label={`Tip ${i + 1}: ${h.title}`}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </aside>
  );
}
