import { useEffect, useState } from 'react';
import { TuiPanel } from './TuiPanel';

export interface TuiLoaderStep {
  label: string;
  status?: string;
}

export interface TuiLoaderProps {
  title?: string;
  banner?: string;
  subtitle?: string;
  steps?: TuiLoaderStep[];
  prompt?: string;
  stepDelayMs?: number;
  className?: string;
}

const DEFAULT_STEPS: TuiLoaderStep[] = [
  { label: 'SYS: INITIALIZING INTERFACE', status: 'OK' },
  { label: 'BUS: MOUNTING DATA STREAM', status: 'OK' },
];

/**
 * Retro terminal boot/self-test loading indicator wrapped in a TuiPanel.
 */
export function TuiLoader({
  title = 'SYS // SELF-TEST',
  banner = 'SYSTEM CHECK',
  subtitle,
  steps = DEFAULT_STEPS,
  prompt = 'LOADING...',
  stepDelayMs = 180,
  className = '',
}: TuiLoaderProps) {
  const [visibleSteps, setVisibleSteps] = useState(1);

  useEffect(() => {
    setVisibleSteps(1);
  }, [steps]);

  useEffect(() => {
    if (visibleSteps >= steps.length) return;
    const timer = window.setTimeout(() => {
      setVisibleSteps((n) => Math.min(steps.length, n + 1));
    }, stepDelayMs);
    return () => window.clearTimeout(timer);
  }, [visibleSteps, steps.length, stepDelayMs]);

  return (
    <TuiPanel title={title} className={className}>
      <div className="tui-loader" role="status" aria-live="polite">
        {(banner || subtitle) && (
          <div className="tui-loader-banner">
            {banner && <div>{banner}</div>}
            {subtitle && <div className="tui-loader-subtitle">{subtitle}</div>}
          </div>
        )}

        {steps.length > 0 && (
          <div className="tui-loader-lines">
            {steps.slice(0, visibleSteps).map((step) => (
              <div key={step.label} className="tui-loader-line">
                <span className="tui-loader-label">{step.label}</span>
                <span className="tui-loader-dots" aria-hidden="true" />
                <span className="tui-loader-status">[ {step.status ?? 'OK'} ]</span>
              </div>
            ))}
          </div>
        )}

        <div className="tui-loader-prompt">
          <span className="tui-loader-caret">&gt;</span>{' '}
          <span>{prompt}</span>
          <span className="tui-loader-cursor" aria-hidden="true">_</span>
        </div>
      </div>
    </TuiPanel>
  );
}
