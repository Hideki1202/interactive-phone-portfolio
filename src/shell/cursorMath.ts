/** Fator da mola: fração da distância percorrida a cada quadro. */
export const FOLLOW_FACTOR = 0.18;

/** Distância (px) abaixo da qual a bolinha é considerada parada. */
export const SETTLE_DISTANCE = 0.5;

/** Avança a posição atual em direção ao alvo por uma fração fixa. */
export function stepTowards(current: number, target: number, factor = FOLLOW_FACTOR): number {
  return current + (target - current) * factor;
}

/** Indica se a posição já está perto o bastante do alvo para parar a animação. */
export function isSettled(current: { x: number; y: number }, target: { x: number; y: number }): boolean {
  return Math.hypot(target.x - current.x, target.y - current.y) < SETTLE_DISTANCE;
}
