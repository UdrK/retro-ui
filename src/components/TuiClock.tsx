import { useEffect, useState } from 'react';

export interface TuiClockProps {
  label?: string;
  showSeconds?: boolean;
  className?: string;
}

function formatClockTime(date: Date, showSeconds: boolean): string {
  return date.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    ...(showSeconds ? { second: '2-digit' } : {}),
  });
}

/**
 * Compact retro status clock displaying `LABEL: HH:MM:SS` inside a framed readout.
 */
export function TuiClock({
  label = 'TIME',
  showSeconds = true,
  className = '',
}: TuiClockProps) {
  const [time, setTime] = useState(() => formatClockTime(new Date(), showSeconds));

  useEffect(() => {
    setTime(formatClockTime(new Date(), showSeconds));
    const timer = setInterval(() => {
      setTime(formatClockTime(new Date(), showSeconds));
    }, 1000);
    return () => clearInterval(timer);
  }, [showSeconds]);

  return (
    <div className={`tui-clock ${className}`.trim()}>
      {label && <span className="tui-clock-label">{label}:</span>}
      <span className="tui-clock-value">{time}</span>
    </div>
  );
}
