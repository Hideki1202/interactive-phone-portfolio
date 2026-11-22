import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { useNavigation } from '../state/navigation';

/** Distância mínima (px) para contar como arrasto. */
const SWIPE_DISTANCE = 48;
/** Movimento menor que isto é tratado como toque. */
const TAP_DISTANCE = 8;

type Point = { x: number; y: number };

/** Acompanha um arrasto numa zona e entrega o deslocamento ao soltar. */
function useDrag(onEnd: (dx: number, dy: number) => void) {
  const start = useRef<Point | null>(null);

  return {
    onPointerDown: (e: ReactPointerEvent<HTMLElement>) => {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Sem captura (ponteiro sintético): o arrasto ainda funciona dentro da zona.
      }
      start.current = { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: ReactPointerEvent<HTMLElement>) => {
      if (!start.current) return;
      const dx = e.clientX - start.current.x;
      const dy = e.clientY - start.current.y;
      start.current = null;
      onEnd(dx, dy);
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
}

/**
 * Gestos de navegação no estilo de um celular: arrastar para cima a partir da
 * barra inferior volta à home; arrastar para dentro a partir de uma borda
 * lateral volta um passo. Um toque na barra inferior também volta à home.
 */
export function Gestures() {
  const nav = useNavigation();

  const bottom = useDrag((dx, dy) => {
    const tap = Math.hypot(dx, dy) < TAP_DISTANCE;
    if (tap || (dy <= -SWIPE_DISTANCE && Math.abs(dy) > Math.abs(dx))) nav.goHome();
  });

  const left = useDrag((dx, dy) => {
    if (dx >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) nav.goBack();
  });

  const right = useDrag((dx, dy) => {
    if (dx <= -SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) nav.goBack();
  });

  return (
    <>
      <div className="gesture gesture--left" aria-hidden="true" {...left} />
      <div className="gesture gesture--right" aria-hidden="true" {...right} />
      <div
        className="gesture gesture--bottom"
        role="button"
        tabIndex={0}
        aria-label="Go to home screen"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') nav.goHome();
        }}
        {...bottom}
      >
        <span className="home-indicator" aria-hidden="true" />
      </div>
    </>
  );
}
