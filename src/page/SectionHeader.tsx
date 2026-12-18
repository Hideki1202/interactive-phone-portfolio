import type { ReactNode } from 'react';

/**
 * Cabeçalho das seções do resumo: linha pequena numerada, título grande com um destaque em azul
 * e um subtítulo médio. `align` alterna o lado
 * entre seções para dar ritmo à página.
 */
export function SectionHeader({
  id,
  index,
  label,
  title,
  lead,
  align = 'start',
}: {
  /** id do h2, usado no aria-labelledby da seção. */
  id: string;
  index: number;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'start' | 'end';
}) {
  return (
    <header className={`section-head section-head--${align}`}>
      <p className="section-head__eyebrow">
        <span className="section-head__index">{String(index).padStart(2, '0')}</span>
        <span className="section-head__rule" aria-hidden="true" />
        {label}
      </p>
      <h2 id={id} className="section-head__title">
        {title}
      </h2>
      {lead && <p className="section-head__lead">{lead}</p>}
    </header>
  );
}

/** Palavra em destaque dentro de um título: azul e em itálico. */
export function Hl({ children }: { children: ReactNode }) {
  return <em className="hl">{children}</em>;
}
