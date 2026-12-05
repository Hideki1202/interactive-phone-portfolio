import { useEffect } from 'react';

/**
 * Revela os elementos marcados com `data-animate` quando entram na tela. O CSS deixa esses
 * elementos invisíveis e a classe `is-in` os mostra. Com movimento reduzido, ou sem
 * IntersectionObserver, eles aparecem direto. `key` refaz a busca quando a página muda.
 */
export function useRevealOnScroll(key: string): void {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-animate]:not(.is-in)'));
    if (items.length === 0) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
