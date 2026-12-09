import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton } from './TuiButton';
import { TuiToast } from './TuiToast';

export default {
  title: 'Components/TuiToast',
  component: TuiToast,
} satisfies Meta<typeof TuiToast>;

export const Variants: StoryFn = () => {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '380px' }}>
      <TuiToast inline open variant="info" title="INFO" message="Telemetry stream connected." />
      <TuiToast inline open variant="success" title="SAVED" message="Vault configuration persisted." />
      <TuiToast inline open variant="warning" title="CAUTION" message="Disk usage above 75%." />
      <TuiToast
        inline
        open={open}
        variant="danger"
        title="ERROR"
        message="Connection to NODE-03 timed out."
        onClose={() => setOpen(false)}
      />
      {!open && (
        <TuiButton size="sm" onClick={() => setOpen(true)}>
          REOPEN TOAST
        </TuiButton>
      )}
    </div>
  );
};
