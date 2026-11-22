import { useCallback, useEffect, useRef, useState } from 'react';
import type { Photo } from '../../content/media';
import { chooseFit } from './imageFit';

/** Fundo sólido padrão quando não dá para descobrir a cor da imagem. */
const DEFAULT_FILL = '#0b0b0d';

interface Loaded {
  w: number;
  h: number;
  /** Cor sólida tirada dos cantos da imagem, para o preenchimento combinar com ela. */
  fill: string | null;
}

/** Média da cor dos quatro cantos da imagem; null se o navegador não permitir ler os pixels. */
function sampleCornerColor(img: HTMLImageElement): string | null {
  try {
    const size = 8;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, size, size);
    const corners: [number, number][] = [
      [0, 0],
      [size - 1, 0],
      [0, size - 1],
      [size - 1, size - 1],
    ];
    const sum = [0, 0, 0];
    for (const [x, y] of corners) {
      const [r, g, b] = ctx.getImageData(x, y, 1, 1).data;
      sum[0] += r;
      sum[1] += g;
      sum[2] += b;
    }
    const [r, g, b] = sum.map((v) => Math.round(v / corners.length));
    return `rgb(${r}, ${g}, ${b})`;
  } catch {
    return null;
  }
}

interface ProjectGalleryProps {
  images: readonly Photo[];
  /** Classe extra no elemento raiz, para ajustar o layout em outros apps (ex.: posts do InstaMe). */
  className?: string;
  /** Onde ficam as imagens inteiras (não cortadas): `top` sobe um pouco; `center` centraliza. */
  align?: 'top' | 'center';
  /** Só o card visível responde ao teclado. */
  active: boolean;
  /** Primeiro card: carrega a imagem logo; os demais, sob demanda. */
  eager: boolean;
  /** Chamado quando nenhuma imagem carrega, para o card voltar ao gradiente. */
  onEmpty: () => void;
}

/**
 * Imagens de um projeto com botões de anterior e próxima. Cada imagem aparece inteira
 * quando a proporção ou a resolução não serve para preencher o card, e o resto é
 * completado com um fundo sólido.
 */
export function ProjectGallery({ images, active, eager, onEmpty, className, align = 'top' }: ProjectGalleryProps) {
  const root = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [bad, setBad] = useState<ReadonlySet<string>>(new Set());
  const [loaded, setLoaded] = useState<Readonly<Record<string, Loaded>>>({});
  const [box, setBox] = useState({ w: 0, h: 0 });

  const list = images.filter((img) => !bad.has(img.src));
  const count = list.length;
  const index = Math.min(slide, Math.max(count - 1, 0));
  const current = list[index];

  useEffect(() => {
    if (count === 0) onEmpty();
  }, [count, onEmpty]);

  // Mede o card para decidir como encaixar a imagem; refaz ao redimensionar.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const go = useCallback(
    (step: number) => {
      if (count < 2) return;
      setSlide((i) => (Math.min(i, count - 1) + step + count) % count);
    },
    [count],
  );

  // Teclado: setas esquerda e direita trocam a imagem do card visível.
  useEffect(() => {
    if (!active || count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, count, go]);

  if (!current) return null;

  const info = loaded[current.src];
  const fit = info ? chooseFit(info.w, info.h, box.w, box.h) : 'contain';
  const fill = current.background ?? info?.fill ?? DEFAULT_FILL;

  return (
    <div className={`pt-gallery${className ? ` ${className}` : ''}`} ref={root} style={{ background: fill }}>
      <img
        key={current.src}
        className="pt-image"
        src={current.src}
        alt={current.alt}
        // Imagens inteiras sobem um pouco, para ficar no espaço livre acima do painel da legenda.
        style={{ objectFit: fit, objectPosition: fit === 'cover' || align === 'center' ? 'center' : '50% 28%' }}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onLoad={(e) => {
          const img = e.currentTarget;
          setLoaded((map) => ({
            ...map,
            [current.src]: { w: img.naturalWidth, h: img.naturalHeight, fill: sampleCornerColor(img) },
          }));
        }}
        onError={() => setBad((set) => new Set(set).add(current.src))}
      />

      {count > 1 && (
        <>
          <button type="button" className="pt-arrow pt-arrow--prev" aria-label="Previous image" onClick={() => go(-1)}>
            <svg width="12" height="18" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 1L2 8l6 7" />
            </svg>
          </button>
          <button type="button" className="pt-arrow pt-arrow--next" aria-label="Next image" onClick={() => go(1)}>
            <svg width="12" height="18" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 1l6 7-6 7" />
            </svg>
          </button>
          <div className="pt-dots" role="status" aria-label={`Image ${index + 1} of ${count}`}>
            {list.map((img, i) => (
              <span key={img.src} className={`pt-dot${i === index ? ' pt-dot--on' : ''}`} aria-hidden="true" />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
