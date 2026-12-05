import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiAsciiArt, type TuiAsciiArtProps } from './TuiAsciiArt';
import { TuiWindow } from './TuiWindow';

const SAMPLE_BANNER = [
  '╔════════════════════════════════════════════════════════════════════════╗',
  '║   ____                   __            _   __      __                  ║',
  '║  / __ \\__  ______ ______/ /____  _____/ | / /___  / /____     TUI      ║',
  '║ / / / / / / / __ `/ ___/ __/ _ \\/ ___/  |/ / __ \\/ __/ _ \\    v2.0     ║',
  '║/ /_/ / /_/ / /_/ / /  / /_/  __/ /  / /|  / /_/ / /_/  __/    BBS      ║',
  '║\\___\\_\\__,_/\\__,_/_/   \\__/\\___/_/  /_/ |_/\\____/\\__/\\___/     EDITION  ║',
  '╚════════════════════════════════════════════════════════════════════════╝',
].join('\n');

export default {
  title: 'Components/TuiAsciiArt',
  component: TuiAsciiArt,
} satisfies Meta<typeof TuiAsciiArt>;

export const Basic: StoryFn = () => (
  <TuiWindow title="ASCII Banner Preview" badge="F1">
    <TuiAsciiArt fontSize="10px">{SAMPLE_BANNER}</TuiAsciiArt>
  </TuiWindow>
);

export const Interactive: StoryFn<TuiAsciiArtProps> = (args) => (
  <TuiAsciiArt {...args} />
);

Interactive.args = {
  children: SAMPLE_BANNER,
  fontSize: '10px',
  ariaHidden: true,
};
