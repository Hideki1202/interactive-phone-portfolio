import { useRef } from 'react';
import type { AboutCard } from '../content/summary';

/** Carrossel horizontal de cards do About, com rolagem por toque, setas e teclado. */
export function AboutCarousel({ cards }: { cards: AboutCard[] }) {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="carousel">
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
        <button type="button" className="carousel__btn" onClick={() => scroll(-1)} aria-label="Previous cards">
          ‹
        </button>
        <button type="button" className="carousel__btn" onClick={() => scroll(1)} aria-label="Next cards">
          ›
        </button>
      </div>
    </div>
  );
}
