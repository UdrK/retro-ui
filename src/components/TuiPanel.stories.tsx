import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiPanel, type TuiPanelProps } from './TuiPanel';

export default {
  title: 'Components/TuiPanel',
  component: TuiPanel,
} satisfies Meta<typeof TuiPanel>;

export const Default: StoryFn = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
    <TuiPanel title="SYSTEM STATUS">
      <p style={{ margin: 0 }}>All local services operational.</p>
    </TuiPanel>
    <TuiPanel title="TELEMETRY // NODE-01" variant="telemetry">
      <p style={{ margin: 0 }}>
        Direct link connection established. Phosphor glow &amp; telemetry framing active.
      </p>
    </TuiPanel>
    <TuiPanel title="WARNING // REFUSED" variant="hazard">
      <p style={{ margin: 0 }}>
        REMOTE OVERRIDE REJECTED — PRIORITY: HIGH
      </p>
    </TuiPanel>
    <TuiPanel>
      <p style={{ margin: 0 }}>Untitled panel container for grouped content.</p>
    </TuiPanel>
  </div>
);

export const Interactive: StoryFn<Omit<TuiPanelProps, 'children'>> = (args) => (
  <TuiPanel {...args}>
    <p style={{ margin: 0 }}>Panel body content.</p>
  </TuiPanel>
);

Interactive.args = {
  title: 'MEMORY MAP',
  variant: 'default',
};

Interactive.argTypes = {
  variant: {
    options: ['default', 'telemetry', 'hazard'],
    control: { type: 'select' },
  },
};
