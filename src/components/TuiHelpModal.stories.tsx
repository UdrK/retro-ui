import { useState } from 'react';
import type { Story } from '@ladle/react';
import { TuiButton } from './TuiButton';
import { TuiHelpModal } from './TuiHelpModal';

export const Default: Story = () => {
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
