import { useEffect, useRef, useState } from 'react';
import type { AboutCard } from '../content/summary';

const INTERVAL_MS = 5000;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Carrossel horizontal de cards do About. Passa sozinho a cada 5 s, para ao passar o mouse
 * ou focar um controle, só roda quando está visível e tem botão de pausar (movimento reduzido
 * começa pausado). Também funciona por toque, setas e teclado.
 */
export function AboutCarousel({ cards }: { cards: AboutCard[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [engaged, setEngaged] = useState(false); // mouse ou foco dentro do carrossel
  const [visible, setVisible] = useState(false);

  const scrollTo = (left: number) => {
    track.current?.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (el) scrollTo(el.scrollLeft + dir * el.clientWidth * 0.8);
  };

  const advance = () => {
    const el = track.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement;
    const max = el.scrollWidth - el.clientWidth;
    const next = [...el.children]
      .map((c) => (c as HTMLElement).offsetLeft - first.offsetLeft)
      .find((p) => p > el.scrollLeft + 8 && p <= max + 8);
    scrollTo(el.scrollLeft >= max - 4 || next === undefined ? 0 : Math.min(next, max));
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
  }, [playing, engaged, visible]);

  return (
    <div
      className="carousel"
      ref={root}
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
      onTouchStart={() => setPlaying(false)}
    >
      <ul className="carousel__track" ref={track} tabIndex={0} aria-label="About me, scroll sideways for more">
        {cards.map((c) => (
          <li key={c.id} className="about-card">
            {c.image && (
              <img className="about-card__image" src={c.image.src} alt={c.image.alt} loading="lazy" decoding="async" />
            )}
            <p className="about-card__text">
              <strong>{c.lead}</strong> {c.text}
            </p>
          </li>
        ))}
      </ul>
      <div className="carousel__nav">
        <button
          type="button"
          className="carousel__btn"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause automatic scrolling' : 'Play automatic scrolling'}
        >
          {playing ? '❚❚' : '▶'}
        </button>
        <button type="button" className="carousel__btn" onClick={() => scrollBy(-1)} aria-label="Previous cards">
          ‹
        </button>
        <button type="button" className="carousel__btn" onClick={() => scrollBy(1)} aria-label="Next cards">
          ›
        </button>
      </div>
    </div>
  );
}
