import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiLoader, type TuiLoaderProps } from './TuiLoader';

export default {
  title: 'Components/TuiLoader',
  component: TuiLoader,
} satisfies Meta<typeof TuiLoader>;

export const Default: StoryFn = () => <TuiLoader />;

export const CustomBootSteps: StoryFn = () => (
  <TuiLoader
    title="SYS // SELF-TEST"
    banner="NODE_PULSE // SYSTEM CHECK"
    subtitle="ZIMABLADE NODE // LOCAL-FIRST MONITOR"
    steps={[
      { label: 'CPU: PROBING CORES & FREQUENCY', status: 'OK' },
      { label: 'MEM: CHECKING RAM ALLOCATION', status: 'OK' },
      { label: 'NET: INITIALIZING I/O INTERFACES', status: 'OK' },
      { label: 'SYS: READING THERMALS & POWER', status: 'OK' },
    ]}
    prompt="SSE: LOADING..."
  />
);

export const Interactive: StoryFn<TuiLoaderProps> = (args) => (
  <TuiLoader {...args} />
);

Interactive.args = {
  title: 'SYS // SELF-TEST',
  banner: 'BOOT SEQUENCE',
  subtitle: 'LOCAL-FIRST TERMINAL',
  prompt: 'MOUNTING ARCHIVE...',
  stepDelayMs: 180,
};
