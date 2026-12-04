import { useState } from 'react';
import type { Story } from '@ladle/react';
import { TuiTabs } from './TuiTabs';

export const Default: Story = () => {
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
