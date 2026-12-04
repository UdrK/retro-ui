import type { Story } from '@ladle/react';
import { TuiBadge } from './TuiBadge';
import { TuiHeader } from './TuiHeader';

export const Default: Story = () => (
  <TuiHeader
    left={<strong>RETRO-BBS // NODE 01</strong>}
    center={<span style={{ color: 'var(--theme-muted)' }}>14.4K BAUD</span>}
    right={<TuiBadge variant="success">CONNECTED</TuiBadge>}
  />
);
