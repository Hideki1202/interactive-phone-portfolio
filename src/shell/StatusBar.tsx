import { useEffect, useState } from 'react';

function formatTime(date: Date): string {
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', hour12: false });
}

/** Hora real do dispositivo, atualizada a cada minuto. */
function useClock(): string {
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    let timer: number;
    const schedule = () => {
      const now = new Date();
      const msToNextMinute = 60000 - (now.getSeconds() * 1000 + now.getMilliseconds());
      timer = window.setTimeout(() => {
        setTime(formatTime(new Date()));
        schedule();
      }, msToNextMinute);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, []);

  return time;
}

interface BatteryManagerLike extends EventTarget {
  level: number;
}

/** Nível real da bateria quando a API existe; senão, cheia. */
function useBatteryLevel(): number {
  const [level, setLevel] = useState(1);

  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryManagerLike> };
    if (!nav.getBattery) return;
    let battery: BatteryManagerLike | null = null;
    let cancelled = false;
    const update = () => battery && setLevel(battery.level);

    nav
      .getBattery()
      .then((b) => {
        if (cancelled) return;
        battery = b;
        update();
        b.addEventListener('levelchange', update);
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      battery?.removeEventListener('levelchange', update);
    };
  }, []);

  return level;
}

export function StatusBar() {
  const time = useClock();
  const level = useBatteryLevel();
  const fill = Math.max(2, Math.round(level * 16));

  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-bar__time">{time}</span>
      <span className="status-bar__icons">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5" width="3" height="7" rx="1" />
          <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M1.5 4.2a10 10 0 0 1 14 0" />
          <path d="M4.2 7a6 6 0 0 1 8.6 0" />
          <circle cx="8.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" strokeOpacity="0.5" />
          <rect x="2.5" y="2.5" width={(fill / 16) * 18} height="8" rx="2" fill="currentColor" />
          <path d="M24 4.5v4a2 2 0 0 0 0-4Z" fill="currentColor" fillOpacity="0.5" />
        </svg>
      </span>
    </div>
  );
}
