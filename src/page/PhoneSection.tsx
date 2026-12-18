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
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6l-1 6 4 3v2H6v-2l4-3-1-6Z" />
      <path d="M12 14v7" />
    </svg>
  );
}

/** Fixar ou soltar o celular (só no layout em que ele fica ao lado do resumo). */
export interface PhonePin {
  pinned: boolean;
  toggle: () => void;
}

export function PhoneSection({ children, follows, pin }: { children: ReactNode; follows: boolean; pin?: PhonePin }) {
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
      {pin && (
        <button
          type="button"
          className="phone-pin"
          onClick={pin.toggle}
          aria-pressed={pin.pinned}
          title={pin.pinned ? 'The phone follows the scroll. Click to leave it at the top.' : 'Click to keep the phone beside the page as you scroll.'}
        >
          <PinIcon />
          {pin.pinned ? 'Pinned while scrolling' : 'Pin while scrolling'}
        </button>
      )}
      {children}
      <a className="phone-section__summary" href="#summary">
        Summary <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
