import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiBadge } from './TuiBadge';
import { TuiHeader } from './TuiHeader';

export default {
  title: 'Components/TuiHeader',
  component: TuiHeader,
} satisfies Meta<typeof TuiHeader>;

export const Default: StoryFn = () => (
  <TuiHeader
    left={<strong>RETRO-BBS // NODE 01</strong>}
    center={<span style={{ color: 'var(--theme-muted)' }}>14.4K BAUD</span>}
    right={<TuiBadge variant="success">CONNECTED</TuiBadge>}
  />
);
