import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiSegmentDisplay, type TuiSegmentDisplayProps } from './TuiSegmentDisplay';

export default {
  title: 'Components/TuiSegmentDisplay',
  component: TuiSegmentDisplay,
} satisfies Meta<typeof TuiSegmentDisplay>;

export const Variants: StoryFn = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-end' }}>
    <TuiSegmentDisplay label="ACTIVE TIME REMAINING" value="04:59:87" size="lg" color="highlight" />
    <TuiSegmentDisplay label="CORE TEMP" value="42.5°C" size="md" color="success" />
    <TuiSegmentDisplay label="SYNC RATIO" value="98.4%" size="sm" color="danger" />
  </div>
);

export const Interactive: StoryFn<TuiSegmentDisplayProps> = (args) => (
  <TuiSegmentDisplay {...args} />
);

Interactive.args = {
  value: '19:38:23',
  size: 'lg',
  color: 'accent',
  label: 'SYSTEM CLOCK',
};

Interactive.argTypes = {
  size: { options: ['sm', 'md', 'lg'], control: { type: 'select' } },
  color: { options: ['accent', 'highlight', 'success', 'danger'], control: { type: 'select' } },
};
