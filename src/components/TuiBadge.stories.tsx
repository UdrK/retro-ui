import type { Story } from '@ladle/react';
import { TuiBadge, type TuiBadgeProps } from './TuiBadge';

export const Variants: Story = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
    <TuiBadge variant="default">DEFAULT</TuiBadge>
    <TuiBadge variant="accent">ACCENT</TuiBadge>
    <TuiBadge variant="success">ONLINE</TuiBadge>
    <TuiBadge variant="danger">ERROR</TuiBadge>
  </div>
);

export const Interactive: Story<TuiBadgeProps> = (args) => (
  <TuiBadge {...args} />
);

Interactive.args = {
  children: 'NODE-01',
  variant: 'accent',
};

Interactive.argTypes = {
  variant: {
    options: ['default', 'accent', 'success', 'danger'],
    control: { type: 'select' },
  },
};
