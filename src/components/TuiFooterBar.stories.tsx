import { useState } from 'react';
import type { Story } from '@ladle/react';
import { TuiFooterBar } from './TuiFooterBar';

export const Default: Story = () => {
  const [activeId, setActiveId] = useState('files');

  return (
    <TuiFooterBar
      items={[
        { id: 'help', hotkey: 'F1', label: 'Help', active: activeId === 'help', onClick: () => setActiveId('help') },
        { id: 'files', hotkey: 'F2', label: 'Files', active: activeId === 'files', onClick: () => setActiveId('files') },
        { id: 'logs', hotkey: 'F3', label: 'Logs', active: activeId === 'logs', onClick: () => setActiveId('logs') },
        { id: 'quit', hotkey: 'F10', label: 'Quit', active: activeId === 'quit', onClick: () => setActiveId('quit') },
      ]}
      right={<span style={{ color: 'var(--theme-muted)' }}>ACTIVE: {activeId.toUpperCase()}</span>}
    />
  );
};
