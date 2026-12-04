import type { Story } from '@ladle/react';
import { useTheme } from '../hooks/useTheme';
import { TuiThemeSelector } from './TuiThemeSelector';

export const Default: Story = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div style={{ maxWidth: 520 }}>
      <TuiThemeSelector value={theme} onChange={setTheme} />
    </div>
  );
};
