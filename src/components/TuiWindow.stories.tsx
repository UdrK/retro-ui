import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton } from './TuiButton';
import { TuiWindow, type TuiWindowProps } from './TuiWindow';

export default {
  title: 'Components/TuiWindow',
  component: TuiWindow,
} satisfies Meta<typeof TuiWindow>;

export const Basic: StoryFn = () => (
  <TuiWindow
    title="System Monitor"
    badge="ONLINE"
    hotkey="F1"
    footerLeft="MEM: 640K OK"
    footerRight="UPTIME: 04:12:09"
  >
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <p style={{ margin: 0 }}>
        Connected to local node <strong>retro-bbs.local</strong>.
      </p>
      <div style={{ display: 'flex', gap: '8px' }}>
        <TuiButton variant="accent" hotkey="R">
          Refresh
        </TuiButton>
        <TuiButton variant="ghost" hotkey="Q">
          Disconnect
        </TuiButton>
      </div>
    </div>
  </TuiWindow>
);

export const Interactive: StoryFn<Omit<TuiWindowProps, 'children'>> = (args) => (
  <TuiWindow {...args}>
    <p style={{ margin: 0 }}>
      Edit title, badge, hotkey, and footer props from the Ladle Controls panel.
    </p>
  </TuiWindow>
);

Interactive.args = {
  title: 'Terminal Session',
  badge: 'TTY1',
  hotkey: 'F2',
  footerLeft: 'READY',
  footerRight: 'UTF-8',
};
