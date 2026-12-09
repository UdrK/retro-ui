import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiStatusMatrix } from './TuiStatusMatrix';

export default {
  title: 'Components/TuiStatusMatrix',
  component: TuiStatusMatrix,
} satisfies Meta<typeof TuiStatusMatrix>;

export const Default: StoryFn = () => (
  <div style={{ maxWidth: '480px' }}>
    <TuiStatusMatrix
      columns={4}
      items={[
        { id: 'c0', label: 'CORE-00', status: 'ok' },
        { id: 'c1', label: 'CORE-01', status: 'ok' },
        { id: 'c2', label: 'CORE-02', status: 'warn' },
        { id: 'c3', label: 'CORE-03', status: 'danger' },
        { id: 's0', label: 'VAULT', status: 'ok' },
        { id: 's1', label: 'SQLITE', status: 'ok' },
        { id: 's2', label: 'SYNC', status: 'idle' },
        { id: 's3', label: 'BACKUP', status: 'warn' },
      ]}
    />
  </div>
);
