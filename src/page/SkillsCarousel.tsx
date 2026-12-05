import { useCallback, useEffect, useRef, useState } from 'react';
import type { SkillItem } from '../content/summary';

const INTERVAL_MS = 4500;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Carrossel das skills: passa sozinho a cada 4,5 s, pausa ao passar o mouse ou focar um controle,
 * só roda enquanto está visível e tem pausa, setas e pontos para escolher uma skill. Funciona por toque.
 */
export function SkillsCarousel({ skills }: { skills: SkillItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [engaged, setEngaged] = useState(false);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[];

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const card = cards()[i];
    if (!el || !card) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({
      left: Math.min(card.offsetLeft - 4, max),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const advance = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    // No fim da fila volta ao começo; senão, avança para o próximo cartão.
    if (el.scrollLeft >= max - 4) goTo(0);
    else goTo(Math.min(index + 1, cards().length - 1));
  }, [goTo, index]);

  // Mantém o ponto ativo em sincronia quando o visitante arrasta o carrossel.
  const syncIndex = () => {
    const el = track.current;
    if (!el) return;
    let current = 0;
    cards().forEach((card, i) => {
      if (card.offsetLeft - 8 <= el.scrollLeft) current = i;
    });
    setIndex(current);
  };

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => setVisible(entries.some((e) => e.isIntersecting)), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || engaged || !visible) return;
    const id = window.setInterval(advance, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, engaged, visible, advance]);

  const step = (dir: 1 | -1) => {
    const next = Math.max(0, Math.min(index + dir, skills.length - 1));
    goTo(next);
  };

  return (
    <div
      className="skill-carousel"
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Skills"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
      onTouchStart={() => setPlaying(false)}
    >
      <ul className="skill-carousel__track" ref={track} onScroll={syncIndex} tabIndex={0}>
        {skills.map((s) => (
          <li key={s.id} className="skill-card">
            {s.symbol && (
              <img className="skill-card__symbol" src={s.symbol.src} alt="" width={56} height={56} loading="lazy" />
            )}
            <h3 className="t-headline">{s.name}</h3>
            <p className="t-secondary">{s.summary}</p>
          </li>
        ))}
      </ul>

      <div className="skill-carousel__nav">
        <button
          type="button"
          className="carousel__btn"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause automatic scrolling' : 'Play automatic scrolling'}
        >
          {playing ? '❚❚' : '▶'}
        </button>
        <button type="button" className="carousel__btn" onClick={() => step(-1)} aria-label="Previous skill">
          ‹
        </button>
        <div className="skill-carousel__dots">
          {skills.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className="skill-carousel__dot"
              aria-label={`Show ${s.name}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button type="button" className="carousel__btn" onClick={() => step(1)} aria-label="Next skill">
          ›
        </button>
      </div>
    </div>
  );
}
