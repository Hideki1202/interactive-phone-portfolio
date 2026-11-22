import { useEffect, useRef, useState } from 'react';
import { isSettled, stepTowards } from './cursorMath';

const FINE_POINTER = '(pointer: fine)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** Lê as preferências atuais; `false` em ambientes sem matchMedia. */
function shouldEnable(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(FINE_POINTER).matches && !window.matchMedia(REDUCED_MOTION).matches;
}

/**
 * Bolinha que segue o ponteiro dentro da tela do aparelho, com suavização.
 * Só é montada com ponteiro fino e sem movimento reduzido. A posição alvo
 * fica em ref e o loop de animação roda só enquanto a bolinha se move.
 */
export function CursorBall() {
  const [enabled, setEnabled] = useState<boolean>(shouldEnable);

  useEffect(() => {
    if (!window.matchMedia) return;
    const queries = [window.matchMedia(FINE_POINTER), window.matchMedia(REDUCED_MOTION)];
    const update = () => setEnabled(shouldEnable());
    queries.forEach((q) => q.addEventListener('change', update));
    return () => queries.forEach((q) => q.removeEventListener('change', update));
  }, []);

  if (!enabled) return null;
  return <FollowingBall />;
}

function FollowingBall() {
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

    const start = () => {
      if (frame.current === null) frame.current = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      ball.style.opacity = '1';
      start();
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
  }, []);

  return <div ref={ballRef} className="cursor-ball" aria-hidden="true" />;
}
