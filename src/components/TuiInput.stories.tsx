import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiInput, type TuiInputProps } from './TuiInput';

export default {
  title: 'Components/TuiInput',
  component: TuiInput,
} satisfies Meta<typeof TuiInput>;

export const Default: StoryFn = () => {
  const [value, setValue] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: 420 }}>
      <TuiInput
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onClear={() => setValue('')}
        placeholder="Enter command..."
      />
      <TuiInput prompt="C:\>" defaultValue="dir /w" />
      <TuiInput prompt="$" placeholder="Disabled input" disabled />
    </div>
  );
};

export const Interactive: StoryFn<TuiInputProps> = (args) => (
  <div style={{ maxWidth: 420 }}>
    <TuiInput {...args} />
  </div>
);

Interactive.args = {
  prompt: '>',
  placeholder: 'Type here...',
  disabled: false,
};
