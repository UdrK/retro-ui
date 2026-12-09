import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiBadge, type TuiBadgeProps } from './TuiBadge';

export default {
  title: 'Components/TuiBadge',
  component: TuiBadge,
} satisfies Meta<typeof TuiBadge>;

export const Variants: StoryFn = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
    <TuiBadge variant="default">DEFAULT</TuiBadge>
    <TuiBadge variant="accent">ACCENT</TuiBadge>
    <TuiBadge variant="success">ONLINE</TuiBadge>
    <TuiBadge variant="warning">CAUTION</TuiBadge>
    <TuiBadge variant="danger">ERROR</TuiBadge>
    <TuiBadge variant="hazard">REFUSED</TuiBadge>
  </div>
);

export const Interactive: StoryFn<TuiBadgeProps> = (args) => (
  <TuiBadge {...args} />
);

Interactive.args = {
  children: 'NODE-01',
  variant: 'accent',
};

Interactive.argTypes = {
  variant: {
    options: ['default', 'accent', 'success', 'warning', 'danger', 'hazard'],
    control: { type: 'select' },
  },
};
