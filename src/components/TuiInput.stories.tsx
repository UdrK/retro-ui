import { useState } from 'react';
import type { Story } from '@ladle/react';
import { TuiInput, type TuiInputProps } from './TuiInput';

export const Default: Story = () => {
  const [value, setValue] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: 420 }}>
      <TuiInput
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter command..."
      />
      <TuiInput prompt="C:\>" defaultValue="dir /w" />
      <TuiInput prompt="$" placeholder="Disabled input" disabled />
    </div>
  );
};

export const Interactive: Story<TuiInputProps> = (args) => (
  <div style={{ maxWidth: 420 }}>
    <TuiInput {...args} />
  </div>
);

Interactive.args = {
  prompt: '>',
  placeholder: 'Type here...',
  disabled: false,
};
