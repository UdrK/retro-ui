import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton } from './TuiButton';
import { TuiHelpModal } from './TuiHelpModal';

export default {
  title: 'Components/TuiHelpModal',
  component: TuiHelpModal,
} satisfies Meta<typeof TuiHelpModal>;

export const Default: StoryFn = () => {
  const [open, setOpen] = useState(true);

  return (
    <>
      <TuiButton hotkey="F1" onClick={() => setOpen(true)}>
        Show Help
      </TuiButton>
      <TuiHelpModal
        open={open}
        title="KEYBOARD SHORTCUTS"
        closeLabel="Close [ESC]"
        bannerText="=== RETRO-UI COMMAND REFERENCE ==="
        shortcuts={[
          { key: 'F1', description: 'Open help modal' },
          { key: 'F2', description: 'Save current state' },
          { key: 'ESC', description: 'Close active dialog' },
          { key: '/', description: 'Focus command input' },
        ]}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
