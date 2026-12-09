import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiToggle } from './TuiToggle';

export default {
  title: 'Components/TuiToggle',
  component: TuiToggle,
} satisfies Meta<typeof TuiToggle>;

export const Default: StoryFn = () => {
  const [crt, setCrt] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(false);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
      <TuiToggle label="CRT SCANLINES" checked={crt} onChange={setCrt} />
      <TuiToggle
        label="AUTO-REFRESH"
        checked={autoRefresh}
        onChange={setAutoRefresh}
        onLabel="LIVE"
        offLabel="HOLD"
      />
      <TuiToggle label="LOCKED" checked={false} onChange={() => {}} disabled />
    </div>
  );
};
