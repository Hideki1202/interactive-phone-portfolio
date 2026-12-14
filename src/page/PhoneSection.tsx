import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PhoneHints } from './PhoneHints';

/**
 * Seção do celular: aparelho centralizado, link "Summary" fora das zonas de gesto
 * e uma entrada breve (aproximação) quando o aparelho aparece na tela.
 */
export function PhoneSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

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
      <PhoneHints visible={revealed} />
      <a className="phone-section__summary" href="#summary">
        Summary <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
