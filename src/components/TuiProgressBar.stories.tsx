import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiProgressBar, type TuiProgressBarProps } from './TuiProgressBar';

export default {
  title: 'Components/TuiProgressBar',
  component: TuiProgressBar,
} satisfies Meta<typeof TuiProgressBar>;

export const States: StoryFn = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <TuiProgressBar value={0} />
    <TuiProgressBar value={35} />
    <TuiProgressBar value={72} />
    <TuiProgressBar value={100} />
  </div>
);

export const SegmentedThresholds: StoryFn = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <TuiProgressBar value={45} width={24} variant="segmented" />
    <TuiProgressBar value={76} width={24} variant="segmented" />
    <TuiProgressBar value={95} width={24} variant="segmented" />
  </div>
);

export const Interactive: StoryFn<TuiProgressBarProps> = (args) => (
  <TuiProgressBar {...args} />
);

Interactive.args = {
  value: 64,
  max: 100,
  width: 20,
  showPercent: true,
  variant: 'default',
};

Interactive.argTypes = {
  variant: {
    options: ['default', 'segmented'],
    control: { type: 'select' },
  },
};
