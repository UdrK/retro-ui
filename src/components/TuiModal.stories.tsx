import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton } from './TuiButton';
import { TuiModal } from './TuiModal';

export default {
  title: 'Components/TuiModal',
  component: TuiModal,
} satisfies Meta<typeof TuiModal>;

export const Default: StoryFn = () => {
  const [open, setOpen] = useState(true);

  return (
    <>
      <TuiButton variant="accent" onClick={() => setOpen(true)}>
        Open Modal
      </TuiButton>
      <TuiModal
        open={open}
        title="CONFIRM ACTION"
        badge="PROMPT"
        hotkey="ESC"
        onClose={() => setOpen(false)}
        footerLeft="PRESS ESC TO CLOSE"
        footerRight={
          <div style={{ display: 'flex', gap: '8px' }}>
            <TuiButton variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </TuiButton>
            <TuiButton variant="accent" onClick={() => setOpen(false)}>
              Confirm
            </TuiButton>
          </div>
        }
      >
        <p style={{ margin: 0 }}>
          Proceed with writing configuration to local storage?
        </p>
      </TuiModal>
    </>
  );
};
