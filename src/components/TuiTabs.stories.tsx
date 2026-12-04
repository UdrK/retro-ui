import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiTabs } from './TuiTabs';

export default {
  title: 'Components/TuiTabs',
  component: TuiTabs,
} satisfies Meta<typeof TuiTabs>;

export const Default: StoryFn = () => {
  const [tab, setTab] = useState('overview');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <TuiTabs
        value={tab}
        onChange={setTab}
        options={[
          { id: 'overview', label: 'OVERVIEW' },
          { id: 'network', label: 'NETWORK' },
          { id: 'storage', label: 'STORAGE' },
          { id: 'logs', label: 'LOGS' },
        ]}
      />
      <div>Selected tab: <strong>{tab.toUpperCase()}</strong></div>
    </div>
  );
};
