import type { Meta, StoryFn } from '@storybook/react-vite';
import { CrtScanlines, type CrtScanlinesProps } from './CrtScanlines';
import { TuiPanel } from './TuiPanel';

export default {
  title: 'Components/CrtScanlines',
  component: CrtScanlines,
} satisfies Meta<typeof CrtScanlines>;

export const Default: StoryFn<CrtScanlinesProps> = (args) => (
  <>
    <CrtScanlines {...args} />
    <TuiPanel title="CRT DISPLAY" variant="telemetry">
      <p style={{ margin: 0 }}>
        Toggle <code>enabled</code> and <code>intensity</code> in the Controls panel to preview the CRT scanlines overlay.
      </p>
    </TuiPanel>
  </>
);

Default.args = {
  enabled: true,
  intensity: 'medium',
};

Default.argTypes = {
  intensity: {
    options: ['subtle', 'medium', 'heavy'],
    control: { type: 'select' },
  },
};
