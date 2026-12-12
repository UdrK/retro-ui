import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton } from './TuiButton';
import { TuiLogFeed } from './TuiLogFeed';

export default {
  title: 'Components/TuiLogFeed',
  component: TuiLogFeed,
} satisfies Meta<typeof TuiLogFeed>;

export const Default: StoryFn = () => (
  <div style={{ maxWidth: '580px' }}>
    <TuiLogFeed
      entries={[
        { timestamp: '19:38:20', level: 'info', message: 'Initializing NODE-01 bus interface...' },
        { timestamp: '19:38:21', level: 'ok', message: 'NODE-01 & NODE-02 quorum: APPROVED' },
        { timestamp: '19:38:22', level: 'warn', message: 'Thermal drift detected on sensor BANK-03 (74°C)' },
        { timestamp: '19:38:23', level: 'err', message: 'NODE-03 auth: REFUSED — INVALID KEY' },
      ]}
    />
  </div>
);

export const WithCustomTagsAndActions: StoryFn = () => (
  <div style={{ maxWidth: '640px' }}>
    <TuiLogFeed
      maxHeight="none"
      entries={[
        {
          id: '1',
          timestamp: '12/12 20:10',
          level: 'ok',
          levelLabel: '#meal',
          message: 'Pasta al pesto',
          actions: (
            <TuiButton size="sm" variant="danger">
              DEL
            </TuiButton>
          ),
        },
        {
          id: '2',
          timestamp: '12/12 20:15',
          level: 'err',
          levelLabel: '#health',
          message: 'Ibuprofen 400mg for headache',
          actions: (
            <TuiButton size="sm" variant="danger">
              DEL
            </TuiButton>
          ),
        },
      ]}
    />
  </div>
);
