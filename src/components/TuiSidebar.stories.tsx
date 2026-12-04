import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiSidebar } from './TuiSidebar';

export default {
  title: 'Components/TuiSidebar',
  component: TuiSidebar,
} satisfies Meta<typeof TuiSidebar>;

export const Default: StoryFn = () => {
  const [active, setActive] = useState('dashboard');

  return (
    <div style={{ display: 'flex', minHeight: 320, border: '1px solid var(--theme-border-dim)' }}>
      <TuiSidebar
        navTitle="MAIN MENU"
        header={<div style={{ fontWeight: 'bold', marginBottom: 8 }}>RETRO-OS v1.0</div>}
        footer={<div style={{ fontSize: 12, color: 'var(--theme-muted)' }}>USER: SYSOP</div>}
        items={[
          { id: 'dashboard', label: 'DASHBOARD', hotkey: '1', active: active === 'dashboard' },
          { id: 'files', label: 'FILE AREA', hotkey: '2', active: active === 'files' },
          { id: 'messages', label: 'MESSAGES', hotkey: '3', active: active === 'messages' },
          { id: 'settings', label: 'SETTINGS', hotkey: '4', active: active === 'settings' },
        ]}
        onSelect={setActive}
      />
      <div style={{ padding: 16 }}>
        Active section: <strong>{active.toUpperCase()}</strong>
      </div>
    </div>
  );
};
