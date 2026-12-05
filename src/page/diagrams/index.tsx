import type { ComponentType } from 'react';
import { KronosDiagrams } from './kronos';
import { ConstrooDiagrams, PortfolioDiagrams } from './others';

/** Diagramas de cada projeto, pelo id de content/projects.ts. Projetos sem entrada não mostram a seção. */
export const PROJECT_DIAGRAMS: Record<string, ComponentType> = {
  kronos: KronosDiagrams,
  constroo: ConstrooDiagrams,
  portfolio: PortfolioDiagrams,
};
