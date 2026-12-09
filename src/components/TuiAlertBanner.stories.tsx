import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiAlertBanner } from './TuiAlertBanner';
import { TuiButton } from './TuiButton';

export default {
  title: 'Components/TuiAlertBanner',
  component: TuiAlertBanner,
} satisfies Meta<typeof TuiAlertBanner>;

export const Variants: StoryFn = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <TuiAlertBanner variant="info" title="SYSTEM NOTICE">
      NODE-01 direct link established in ADMIN mode.
    </TuiAlertBanner>
    <TuiAlertBanner variant="success" title="NOMINAL">
      All cluster health checks passed within nominal range.
    </TuiAlertBanner>
    <TuiAlertBanner variant="warning" title="CAUTION">
      NVMe thermal margin approaching threshold limit.
    </TuiAlertBanner>
    <TuiAlertBanner
      variant="hazard"
      title="REFUSED"
      action={
        <TuiButton size="sm" variant="accent">
          RETRY
        </TuiButton>
      }
    >
      VAULT UNLOCK REJECTED BY NODE-03
    </TuiAlertBanner>
  </div>
);
