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
  const [tagDraft, setTagDraft] = useState<string>('');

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

      <TuiPanel title="2. HAZARD (SAFE WELL -> ARMED + STRIPED TRIGGER)" variant="telemetry">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <TuiGuardedButton
            variant="hazard"
            tone="danger"
            onConfirm={() => setLog('Executed: DEL (hazard)')}
          >
            DEL
          </TuiGuardedButton>
          <TuiGuardedButton
            variant="hazard"
            tone="accent"
            onConfirm={() => setLog('Executed: WIPE (hazard)')}
          >
            WIPE
          </TuiGuardedButton>
        </div>
      </TuiPanel>

      <TuiPanel title="3. BOLT (MECHANICAL DEADBOLT LATCH)" variant="telemetry">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <TuiGuardedButton
            variant="bolt"
            tone="danger"
            onConfirm={() => setLog('Executed: EJECT (bolt)')}
          >
            EJECT
          </TuiGuardedButton>
          <TuiGuardedButton
            variant="bolt"
            tone="accent"
            armedLabel="UNLOCKED"
            onConfirm={() => setLog('Executed: OVERRIDE (bolt)')}
          >
            OVERRIDE
          </TuiGuardedButton>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="text"
              value={tagDraft}
              onChange={(e) => setTagDraft(e.target.value)}
              placeholder="+ New tag"
              style={{
                padding: '4px 8px',
                fontSize: '12px',
                fontFamily: 'var(--theme-font-mono)',
                background: 'var(--theme-bg)',
                color: 'var(--theme-fg)',
                border: '1px solid var(--theme-border-dim)',
              }}
            />
            <TuiGuardedButton
              variant="bolt"
              tone="accent"
              armed={tagDraft.trim().length > 0}
              allowManualArm={false}
              onConfirm={() => {
                setLog(`Executed: + TAG (${tagDraft.trim()})`);
                setTagDraft('');
              }}
            >
              + TAG
            </TuiGuardedButton>
          </div>
        </div>
      </TuiPanel>

      <div style={{ fontSize: '12px', color: 'var(--theme-accent)' }}>
        &gt; {log}
      </div>
    </div>
  );
};
