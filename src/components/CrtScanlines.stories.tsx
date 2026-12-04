import type { Story } from '@ladle/react';
import { CrtScanlines, type CrtScanlinesProps } from './CrtScanlines';
import { TuiPanel } from './TuiPanel';

export const Default: Story<CrtScanlinesProps> = (args) => (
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
