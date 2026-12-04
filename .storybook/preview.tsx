import type { Preview } from '@storybook/react-vite';
import { TuiButton } from '../src/components/TuiButton';
import { availableThemes, useTheme } from '../src/hooks/useTheme';
import '../src/styles/styles.css';

function RetroThemeDecorator({ Story }: { Story: () => React.JSX.Element }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      style={{
        background: 'var(--theme-bg)',
        color: 'var(--theme-text)',
        fontFamily: 'var(--theme-font-mono)',
        minHeight: '100vh',
        padding: '16px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          paddingBottom: '12px',
          marginBottom: '16px',
          borderBottom: '1px solid var(--theme-border-dim)',
        }}
      >
        <span style={{ color: 'var(--theme-muted)', fontSize: '12px' }}>
          THEME:
        </span>
        {availableThemes.map((opt) => (
          <TuiButton
            key={opt.id}
            variant={theme === opt.id ? 'accent' : 'ghost'}
            onClick={() => setTheme(opt.id)}
          >
            {opt.tag}
          </TuiButton>
        ))}
      </div>
      <Story />
    </div>
  );
}

const preview: Preview = {
  decorators: [(Story) => <RetroThemeDecorator Story={Story} />],
  parameters: {
    layout: 'fullscreen',
  },
};

export default preview;
