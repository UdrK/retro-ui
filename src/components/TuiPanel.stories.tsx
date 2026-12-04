import type { Story } from '@ladle/react';
import { TuiPanel, type TuiPanelProps } from './TuiPanel';

export const Default: Story = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
    <TuiPanel title="SYSTEM STATUS">
      <p style={{ margin: 0 }}>All local services operational.</p>
    </TuiPanel>
    <TuiPanel>
      <p style={{ margin: 0 }}>Untitled panel container for grouped content.</p>
    </TuiPanel>
  </div>
);

export const Interactive: Story<Omit<TuiPanelProps, 'children'>> = (args) => (
  <TuiPanel {...args}>
    <p style={{ margin: 0 }}>Panel body content.</p>
  </TuiPanel>
);

Interactive.args = {
  title: 'MEMORY MAP',
};
