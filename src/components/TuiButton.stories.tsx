import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton, type TuiButtonProps } from './TuiButton';

export default {
  title: 'Components/TuiButton',
  component: TuiButton,
} satisfies Meta<typeof TuiButton>;

export const Variants: StoryFn = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
    <TuiButton variant="default">Default</TuiButton>
    <TuiButton variant="accent">Accent</TuiButton>
    <TuiButton variant="danger">Danger</TuiButton>
    <TuiButton variant="ghost">Ghost</TuiButton>
    <TuiButton size="sm">Compact</TuiButton>
    <TuiButton disabled>Disabled</TuiButton>
  </div>
);

export const WithHotkeys: StoryFn = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
    <TuiButton hotkey="F1">Help</TuiButton>
    <TuiButton variant="accent" hotkey="F2">
      Save
    </TuiButton>
    <TuiButton variant="danger" hotkey="DEL">
      Delete
    </TuiButton>
    <TuiButton variant="ghost" hotkey="ESC">
      Cancel
    </TuiButton>
  </div>
);

export const Interactive: StoryFn<TuiButtonProps> = (args) => (
  <TuiButton {...args} />
);

Interactive.args = {
  children: 'Execute Command',
  variant: 'accent',
  hotkey: 'ENTER',
  disabled: false,
};

Interactive.argTypes = {
  variant: {
    options: ['default', 'accent', 'danger', 'ghost'],
    control: { type: 'select' },
  },
};
