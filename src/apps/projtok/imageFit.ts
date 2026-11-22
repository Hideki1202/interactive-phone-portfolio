export type ImageFit = 'cover' | 'contain' | 'scale-down';

/** Diferença máxima de proporção (20%) para ainda preencher o card cortando as bordas. */
export const COVER_TOLERANCE = 0.2;

/** Largura mínima, em relação ao card, para ampliar a imagem sem ficar borrada. */
export const MIN_WIDTH_RATIO = 0.85;

/**
 * Decide como mostrar a imagem no card:
 * - `cover`: a proporção e a resolução servem, então preenche o card todo;
 * - `scale-down`: a imagem é menor que o card, então aparece inteira no tamanho original;
 * - `contain`: a proporção é muito diferente, então aparece inteira, ajustada ao card.
 * Nos dois últimos casos o resto do card é completado com um fundo sólido.
 * `nw`/`nh` são o tamanho natural da imagem; `cw`/`ch`, o tamanho do card.
 */
export function chooseFit(nw: number, nh: number, cw: number, ch: number): ImageFit {
  if (!nw || !nh || !cw || !ch) return 'contain';

  const ratioDiff = Math.abs(nw / nh / (cw / ch) - 1);
  const sharpEnough = nw >= cw * MIN_WIDTH_RATIO;

  if (ratioDiff <= COVER_TOLERANCE && sharpEnough) return 'cover';
  if (nw <= cw && nh <= ch) return 'scale-down';
  return 'contain';
}
