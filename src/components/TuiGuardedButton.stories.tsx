import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiGuardedButton } from './TuiGuardedButton';
import { TuiPanel } from './TuiPanel';

export default {
  title: 'Components/TuiGuardedButton',
  component: TuiGuardedButton,
} satisfies Meta<typeof TuiGuardedButton>;

export const Alternatives: StoryFn = () => {
  const [log, setLog] = useState<string>('Waiting for two-step confirmation...');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '580px' }}>
      <TuiPanel title="1. COVER (FLIP-UP SAFETY CAP)" variant="telemetry">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <TuiGuardedButton
            variant="cover"
            tone="danger"
            onConfirm={() => setLog('Executed: PURGE BACKUPS (cover)')}
          >
            PURGE BACKUPS
          </TuiGuardedButton>
          <TuiGuardedButton
            variant="cover"
            tone="accent"
            guardLabel="SAFETY"
            onConfirm={() => setLog('Executed: REBOOT NODE (cover)')}
          >
            REBOOT NODE
          </TuiGuardedButton>
        </div>
      </TuiPanel>

      <TuiPanel title="2. SPLIT (TWO-CHAMBER GUARD + TRIGGER)" variant="telemetry">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <TuiGuardedButton
            variant="split"
            tone="danger"
            onConfirm={() => setLog('Executed: DELETE VAULT (split)')}
          >
            DELETE VAULT
          </TuiGuardedButton>
          <TuiGuardedButton
            variant="split"
            tone="accent"
            onConfirm={() => setLog('Executed: FLUSH CACHE (split)')}
          >
            FLUSH CACHE
          </TuiGuardedButton>
        </div>
      </TuiPanel>

      <div style={{ fontSize: '12px', color: 'var(--theme-accent)' }}>
        &gt; {log}
      </div>
    </div>
  );
};
