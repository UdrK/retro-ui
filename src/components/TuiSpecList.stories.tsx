import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiPanel } from './TuiPanel';
import { TuiSpecList } from './TuiSpecList';

export default {
  title: 'Components/TuiSpecList',
  component: TuiSpecList,
} satisfies Meta<typeof TuiSpecList>;

export const Default: StoryFn = () => (
  <div style={{ maxWidth: '340px' }}>
    <TuiPanel title="SYSTEM TELEMETRY" variant="telemetry">
      <TuiSpecList
        items={[
          { label: 'CODE', value: '258' },
          { label: 'FILE', value: 'SYS.CONF' },
          { label: 'HEADING', value: 'N .36  E .18' },
          { label: 'GROUND SPEED', value: '78.26', highlight: true },
          { label: 'PRIORITY', value: 'AAA', highlight: true },
        ]}
      />
    </TuiPanel>
  </div>
);
