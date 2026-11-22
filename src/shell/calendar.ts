/** Dias do mês divididos em semanas (domingo a sábado); `null` marca os dias de fora do mês. */
export type CalendarWeek = (number | null)[];

/**
 * Monta as semanas de um mês. `month` vai de 0 (janeiro) a 11 (dezembro).
 * A primeira semana começa no domingo; as células antes do dia 1 e depois do último dia são `null`.
 */
export function buildMonth(year: number, month: number): CalendarWeek[] {
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = Array.from({ length: firstWeekday }, () => null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: CalendarWeek[] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** Milissegundos até a próxima meia-noite, para atualizar o "hoje" na virada do dia. */
export function msUntilMidnight(now: Date): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  return next.getTime() - now.getTime();
}
