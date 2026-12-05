import type { ReactNode } from 'react';

/** Primitivas dos diagramas: desenhadas à mão em SVG, sem biblioteca, para ficar nítidas em qualquer tela. */

interface DiagramProps {
  id: string;
  width?: number;
  height: number;
  title: string;
  caption: ReactNode;
  children: ReactNode;
}

/** Quadro do diagrama com seta de referência e legenda embaixo. */
export function Diagram({ id, width = 960, height, title, caption, children }: DiagramProps) {
  return (
    <figure className="diagram" data-animate>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={`${id}-title`}>
        <title id={`${id}-title`}>{title}</title>
        <defs>
          <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#6e6e73" />
          </marker>
        </defs>
        {children}
      </svg>
      <figcaption className="diagram__caption">{caption}</figcaption>
    </figure>
  );
}

/** Marca o SVG com a seta de referência do próprio diagrama. */
export function arrowMarker(id: string): string {
  return `url(#${id}-arrow)`;
}

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string[];
  /** Parte que eu escrevi (commits no histórico do repositório). */
  mine?: boolean;
  /** Parte que existe só na documentação, fora do repositório analisado. */
  external?: boolean;
}

export function Box({ x, y, w, h, title, sub = [], mine, external }: BoxProps) {
  const cls = mine ? 'dg-box dg-box--mine' : external ? 'dg-box dg-box--external' : 'dg-box';
  return (
    <g>
      <rect className={cls} x={x} y={y} width={w} height={h} rx={14} />
      <text className="dg-title" x={x + 14} y={y + 24}>
        {title}
      </text>
      {sub.map((line, i) => (
        <text key={line} className="dg-sub" x={x + 14} y={y + 42 + i * 16}>
          {line}
        </text>
      ))}
      {mine && <Tag x={x + w - 62} y={y - 10} label="MINE" />}
    </g>
  );
}

/** Banco de dados em forma de cilindro. */
export function Cylinder({ x, y, w, h, title, sub = [], mine, external }: BoxProps) {
  const ry = 9;
  const cls = mine ? 'dg-box dg-box--mine' : external ? 'dg-box dg-box--external' : 'dg-box';
  const body = `M${x},${y + ry} L${x},${y + h - ry} A${w / 2},${ry} 0 0 0 ${x + w},${y + h - ry} L${x + w},${y + ry} Z`;
  return (
    <g>
      <path className={cls} d={body} />
      <ellipse className={cls} cx={x + w / 2} cy={y + ry} rx={w / 2} ry={ry} />
      <text className="dg-title" x={x + 14} y={y + ry + 24}>
        {title}
      </text>
      {sub.map((line, i) => (
        <text key={line} className="dg-sub" x={x + 14} y={y + ry + 42 + i * 16}>
          {line}
        </text>
      ))}
      {mine && <Tag x={x + w - 62} y={y - 10} label="MINE" />}
    </g>
  );
}

function Tag({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect className="dg-tag-bg" x={x} y={y} width={52} height={18} rx={9} />
      <text className="dg-tag" x={x + 26} y={y + 13} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

/** Moldura tracejada que agrupa um contexto (por exemplo, SQL ou NoSQL). */
export function Group({
  x,
  y,
  w,
  h,
  label,
  align = 'start',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  align?: 'start' | 'end';
}) {
  const tx = align === 'end' ? x + w - 18 : x + 18;
  return (
    <g>
      <rect className="dg-group" x={x} y={y} width={w} height={h} rx={20} />
      <text className="dg-group-label" x={tx} y={y + 26} textAnchor={align === 'end' ? 'end' : 'start'}>
        {label}
      </text>
    </g>
  );
}

interface ArrowProps {
  id: string;
  /** Caminho SVG (M, L, H, V). */
  d: string;
  dashed?: boolean;
  label?: string[];
  lx: number;
  ly: number;
  anchor?: 'start' | 'middle' | 'end';
}

/** Seta com rótulo opcional (uma ou mais linhas) posicionado em lx, ly. */
export function Arrow({ id, d, dashed, label, lx, ly, anchor = 'start' }: ArrowProps) {
  return (
    <g>
      <path
        className={dashed ? 'dg-line dg-line--dashed' : 'dg-line'}
        d={d}
        markerEnd={arrowMarker(id)}
        pathLength={1}
      />
      {label?.map((line, i) => (
        <text key={line} className="dg-label" x={lx} y={ly + i * 14} textAnchor={anchor}>
          {line}
        </text>
      ))}
    </g>
  );
}

/** Número de passo, usado para ler a sequência do diagrama. */
export function Step({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle className="dg-step" cx={x} cy={y} r={10} />
      <text className="dg-step-text" x={x} y={y + 4} textAnchor="middle">
        {n}
      </text>
    </g>
  );
}
