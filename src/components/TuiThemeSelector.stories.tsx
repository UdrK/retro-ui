import type { Meta, StoryFn } from '@storybook/react-vite';
import { useTheme } from '../hooks/useTheme';
import { TuiThemeSelector } from './TuiThemeSelector';

export default {
  title: 'Components/TuiThemeSelector',
  component: TuiThemeSelector,
} satisfies Meta<typeof TuiThemeSelector>;

export const Default: StoryFn = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div style={{ maxWidth: 520 }}>
      <TuiThemeSelector value={theme} onChange={setTheme} />
    </div>
  );
};

export const BorderlessTags: StoryFn = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div style={{ maxWidth: 520 }}>
      <TuiThemeSelector value={theme} onChange={setTheme} decorator="none" />
    </div>
  );
};
