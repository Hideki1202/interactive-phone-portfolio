import { useEffect, useState } from 'react';
import { buildMonth, msUntilMidnight } from './calendar';

const WEEKDAYS = [
  { short: 'S', full: 'Sunday' },
  { short: 'M', full: 'Monday' },
  { short: 'T', full: 'Tuesday' },
  { short: 'W', full: 'Wednesday' },
  { short: 'T', full: 'Thursday' },
  { short: 'F', full: 'Friday' },
  { short: 'S', full: 'Saturday' },
];

/** Data de hoje, atualizada sozinha na virada do dia. */
function useToday(): Date {
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    let timer: number;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setToday(new Date());
        schedule();
      }, msUntilMidnight(new Date()) + 1000);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, []);

  return today;
}

/** Widget da tela inicial: calendário do mês atual, com o dia de hoje em destaque. */
export function CalendarWidget() {
  const today = useToday();
  const year = today.getFullYear();
  const month = today.getMonth();
  const day = today.getDate();
  const weeks = buildMonth(year, month);

  const monthName = today.toLocaleDateString('en-US', { month: 'long' });
  const todayLabel = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <section className="cal-widget" aria-label={`Calendar. Today is ${todayLabel}`}>
      <header className="cal-widget__head">
        <h2 className="cal-widget__month">{monthName}</h2>
        <span className="cal-widget__year">{year}</span>
      </header>

      <table className="cal-widget__grid">
        <thead>
          <tr>
            {WEEKDAYS.map((d, i) => (
              <th key={i} scope="col">
                <abbr title={d.full}>{d.short}</abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((cell, i) => (
                <td key={i} className={i === 0 || i === 6 ? 'cal-widget__weekend' : undefined}>
                  {cell !== null && (
                    <span
                      className={`cal-widget__day${cell === day ? ' cal-widget__day--today' : ''}`}
                      aria-current={cell === day ? 'date' : undefined}
                    >
                      {cell}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
