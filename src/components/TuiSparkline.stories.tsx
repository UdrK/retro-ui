import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiSparkline, type TuiSparklineProps } from './TuiSparkline';

export default {
  title: 'Components/TuiSparkline',
  component: TuiSparkline,
} satisfies Meta<typeof TuiSparkline>;

export const Signals: StoryFn = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
    <TuiSparkline
      label="SIGNAL STABILITY"
      data={[18, 24, 21, 35, 48, 42, 61, 55, 72, 68, 84, 79]}
      unit="%"
      variant="success"
    />
    <TuiSparkline
      label="THERMAL DRIFT"
      data={[42, 44, 47, 51, 49, 58, 63, 69, 74, 81, 86, 89]}
      unit="°C"
      variant="danger"
    />
  </div>
);

export const Interactive: StoryFn<TuiSparklineProps> = (args) => (
  <div style={{ maxWidth: '340px' }}>
    <TuiSparkline {...args} />
  </div>
);

Interactive.args = {
  label: 'CPU HISTORY',
  data: [12, 19, 25, 22, 34, 48, 41, 55, 62, 58],
  unit: '%',
  showAxes: true,
  showGrid: true,
  variant: 'accent',
};

Interactive.argTypes = {
  variant: { options: ['accent', 'success', 'danger'], control: { type: 'select' } },
};
