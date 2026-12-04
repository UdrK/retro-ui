import type { Story } from '@ladle/react';
import { TuiProgressBar, type TuiProgressBarProps } from './TuiProgressBar';

export const States: Story = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <TuiProgressBar value={0} />
    <TuiProgressBar value={35} />
    <TuiProgressBar value={72} />
    <TuiProgressBar value={100} />
  </div>
);

export const Interactive: Story<TuiProgressBarProps> = (args) => (
  <TuiProgressBar {...args} />
);

Interactive.args = {
  value: 64,
  max: 100,
  width: 20,
  showPercent: true,
};
