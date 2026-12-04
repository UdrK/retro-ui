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
    <TuiPanel title="CRT DISPLAY">
      <p style={{ margin: 0 }}>
        Toggle <code>enabled</code> in the Controls panel to preview the fixed scanline overlay.
      </p>
    </TuiPanel>
  </>
);

Default.args = {
  enabled: true,
};
