import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiClock, type TuiClockProps } from './TuiClock';

export default {
  title: 'Components/TuiClock',
  component: TuiClock,
} satisfies Meta<typeof TuiClock>;

export const Variants: StoryFn = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
    <TuiClock />
    <TuiClock showSeconds={false} />
    <TuiClock label="SYS" />
  </div>
);

export const Interactive: StoryFn<TuiClockProps> = (args) => (
  <TuiClock {...args} />
);

Interactive.args = {
  label: 'TIME',
  showSeconds: true,
};
