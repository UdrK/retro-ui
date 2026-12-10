import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton } from './TuiButton';
import { TuiClock } from './TuiClock';
import { TuiHeader } from './TuiHeader';

export default {
  title: 'Components/TuiHeader',
  component: TuiHeader,
} satisfies Meta<typeof TuiHeader>;

export const StructuredDefault: StoryFn = () => (
  <TuiHeader
    brand="RETRO-BBS"
    meta="NODE: ONLINE"
    title="14.4K BAUD WORKSTATION"
    right={
      <>
        <TuiClock />
        <TuiButton variant="accent" hotkey="F1">
          HELP
        </TuiButton>
      </>
    }
  />
);

export const CustomDecorator: StoryFn = () => (
  <TuiHeader
    brand="ZG-TUI"
    meta="LINKS: 8"
    title="GATEWAY // SEARCH"
    decorator={{
      brandPrefix: '>> ',
      brandSuffix: '',
      metaPrefix: '// ',
      metaSuffix: '',
      corner: '',
    }}
    right={
      <>
        <TuiClock />
        <TuiButton variant="accent" hotkey="F1">
          HELP
        </TuiButton>
      </>
    }
  />
);

export const LegacySlots: StoryFn = () => (
  <TuiHeader
    left={
      <div className="tui-header-group">
        <span className="tui-header-brand">┌─[ RETRO-BBS ]</span>
        <span className="tui-header-meta">──[ NODE: ONLINE ]──</span>
      </div>
    }
    center={<span className="tui-header-title">14.4K BAUD WORKSTATION</span>}
    right={
      <div className="tui-header-group">
        <TuiClock />
        <TuiButton variant="accent" hotkey="F1">
          HELP
        </TuiButton>
        <span className="tui-header-corner">─┐</span>
      </div>
    }
  />
);
