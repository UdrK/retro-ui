import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiTimePicker, type TuiTimePickerProps } from './TuiTimePicker';

export default {
  title: 'Components/TuiTimePicker',
  component: TuiTimePicker,
} satisfies Meta<typeof TuiTimePicker>;

export const Default: StoryFn = () => {
  const [time, setTime] = useState('21:30');

  return (
    <div style={{ minHeight: 320 }}>
      <TuiTimePicker prompt="TIME:" value={time} onChange={setTime} />
    </div>
  );
};

export const Interactive: StoryFn<TuiTimePickerProps> = (args) => {
  const [val, setVal] = useState(args.value || '09:30');
  return (
    <div style={{ minHeight: 320 }}>
      <TuiTimePicker {...args} value={val} onChange={setVal} />
    </div>
  );
};

Interactive.args = {
  prompt: 'AT:',
  value: '09:30',
};
