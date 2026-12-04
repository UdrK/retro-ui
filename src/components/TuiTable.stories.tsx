import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiBadge } from './TuiBadge';
import { TuiTable } from './TuiTable';

export default {
  title: 'Components/TuiTable',
  component: TuiTable,
} satisfies Meta<typeof TuiTable>;

export const WithData: StoryFn = () => (
  <TuiTable
    headers={['PID', 'PROCESS', 'CPU', 'STATUS']}
    rows={[
      ['101', 'httpd.service', '0.4%', <TuiBadge key="101" variant="success">RUNNING</TuiBadge>],
      ['204', 'sqlite-sync', '1.2%', <TuiBadge key="204" variant="accent">IDLE</TuiBadge>],
      ['319', 'modem-tty0', '0.0%', <TuiBadge key="319" variant="danger">HALTED</TuiBadge>],
    ]}
  />
);

export const Empty: StoryFn = () => (
  <TuiTable
    headers={['PID', 'PROCESS', 'STATUS']}
    rows={[]}
    emptyText="NO ACTIVE PROCESSES FOUND"
  />
);
