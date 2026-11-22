import { useEffect, useRef, useState } from 'react';
import { isSettled, stepTowards } from './cursorMath';

const FINE_POINTER = '(pointer: fine)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function matches(query: string): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(query).matches;
}

/**
 * Bolinha que segue o ponteiro dentro da tela do aparelho. Só existe com
 * ponteiro fino. Com movimento reduzido ela continua visível, mas acompanha
 * o ponteiro sem atraso nem animação, em vez de sumir.
 */
export function CursorBall() {
  const [fine, setFine] = useState<boolean>(() => matches(FINE_POINTER));
  const [reduced, setReduced] = useState<boolean>(() => matches(REDUCED_MOTION));

  useEffect(() => {
    if (!window.matchMedia) return;
    const fineQuery = window.matchMedia(FINE_POINTER);
    const reducedQuery = window.matchMedia(REDUCED_MOTION);
    const onFine = () => setFine(fineQuery.matches);
    const onReduced = () => setReduced(reducedQuery.matches);
    fineQuery.addEventListener('change', onFine);
    reducedQuery.addEventListener('change', onReduced);
    return () => {
      fineQuery.removeEventListener('change', onFine);
      reducedQuery.removeEventListener('change', onReduced);
    };
  }, []);

  if (!fine) return null;
  return <FollowingBall smooth={!reduced} />;
}

function FollowingBall({ smooth }: { smooth: boolean }) {
  const ballRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const ball = ballRef.current;
    const area = ball?.parentElement;
    if (!ball || !area) return;

    const render = () => {
      ball.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
    };

    const tick = () => {
      pos.current = {
        x: stepTowards(pos.current.x, target.current.x),
        y: stepTowards(pos.current.y, target.current.y),
      };
      render();
      if (isSettled(pos.current, target.current)) {
        pos.current = { ...target.current };
        render();
        frame.current = null;
        return;
      }
      frame.current = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      ball.style.opacity = '1';
      if (!smooth) {
        pos.current = { ...target.current };
        render();
        return;
      }
      if (frame.current === null) frame.current = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      ball.style.opacity = '0';
    };

    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);
    return () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    };
  }, [smooth]);

  return <div ref={ballRef} className="cursor-ball" aria-hidden="true" />;
}
