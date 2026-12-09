import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiThresholdBar, type TuiThresholdBarProps } from './TuiThresholdBar';

export default {
  title: 'Components/TuiThresholdBar',
  component: TuiThresholdBar,
} satisfies Meta<typeof TuiThresholdBar>;

export const Examples: StoryFn = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '520px' }}>
    <TuiThresholdBar
      label="THERMAL MARGIN"
      value={12}
      min={-20}
      max={100}
      unit="°C"
      thresholds={[
        { value: 60, label: 'CAUTION', level: 'warn' },
        { value: 85, label: 'DANGER', level: 'danger' },
      ]}
    />
    <TuiThresholdBar
      label="CPU PACKAGE TEMP"
      value={91}
      min={20}
      max={105}
      unit="°C"
      thresholds={[
        { value: 65, label: '65°C WARN', level: 'warn' },
        { value: 85, label: '85°C CRIT', level: 'danger' },
      ]}
    />
  </div>
);

export const Interactive: StoryFn<TuiThresholdBarProps> = (args) => (
  <div style={{ maxWidth: '520px' }}>
    <TuiThresholdBar {...args} />
  </div>
);

Interactive.args = {
  label: 'SYSTEM LOAD',
  value: 68,
  min: 0,
  max: 100,
  width: 28,
  unit: '%',
  showScale: true,
};
