import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useNotices, type Notice } from '../shell/notices';

/** Dicas que chegam como notificações quando o celular aparece. */
const TIPS: Notice[] = [
  { app: null, title: 'Welcome to my phone', text: 'Each app is a part of my story. Tap one to open it.' },
  { app: null, title: 'Going home', text: 'Tap or swipe up on the bottom bar.' },
  { app: null, title: 'Going back', text: 'Swipe in from either side edge of the screen.' },
];

const FOLLOW_TIP: Notice = {
  app: null,
  title: 'Scroll the page',
  text: 'The phone follows along and opens the app for each section.',
};

/**
 * Seção do celular: aparelho centralizado, link "Summary" fora das zonas de gesto
 * e uma entrada breve (aproximação) quando o aparelho aparece na tela.
 * Quando o aparelho aparece, as dicas de uso chegam como notificações.
 */
export function PhoneSection({ children, follows }: { children: ReactNode; follows: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const { enqueue } = useNotices();
  const tipsSent = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!revealed || tipsSent.current) return;
    tipsSent.current = true;
    enqueue(follows ? [...TIPS, FOLLOW_TIP] : TIPS);
  }, [revealed, follows, enqueue]);

  return (
    <section
      id="phone"
      ref={ref}
      className="phone-section"
      data-reveal={revealed ? 'done' : 'pending'}
      aria-label="Interactive phone"
      tabIndex={-1}
    >
      {children}
      <a className="phone-section__summary" href="#summary">
        Summary <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
