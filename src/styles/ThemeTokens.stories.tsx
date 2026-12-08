import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiBadge } from '../components/TuiBadge';
import { TuiButton } from '../components/TuiButton';
import { TuiHeader } from '../components/TuiHeader';
import { TuiPanel } from '../components/TuiPanel';
import { availableThemes, type ThemeName } from '../hooks/useTheme';

export default {
  title: 'Theme/ThemeTokens',
} satisfies Meta;

const COLOR_TOKENS = [
  '--theme-bg',
  '--theme-surface',
  '--theme-panel',
  '--theme-card',
  '--theme-active-bg',
  '--theme-header-bg',
  '--theme-header-fg',
  '--theme-fg',
  '--theme-text',
  '--theme-text-bright',
  '--theme-muted',
  '--theme-text-dim',
  '--theme-border',
  '--theme-border-dim',
  '--theme-border-subtle',
  '--theme-accent',
  '--theme-accent-hover',
  '--theme-accent-contrast',
  '--theme-highlight',
  '--theme-success',
  '--theme-danger',
  '--theme-badge-bg',
  '--theme-badge-fg',
  '--theme-scroll-thumb',
  '--theme-scroll-hover',
] as const;

function ThemeShowcase({ label }: { label?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {label && (
        <div
          style={{
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--theme-accent)',
            borderBottom: '1px solid var(--theme-border-dim)',
            paddingBottom: '4px',
          }}
        >
          [ {label} ]
        </div>
      )}

      {/* Header status contrast check (NODE: ONLINE) */}
      <TuiHeader
        left={
          <div className="tui-header-group">
            <span className="tui-header-brand">┌─[ QN-TUI ]</span>
            <span className="tui-header-meta">
              ──[ NODE:{' '}
              <span style={{ color: 'var(--theme-success)', fontWeight: 700 }}>
                ONLINE
              </span>{' '}
              ]──
            </span>
          </div>
        }
        center={<span className="tui-header-title">HEADER CONTRAST CHECK</span>}
        right={
          <div className="tui-header-group">
            <TuiBadge>BADGE</TuiBadge>
            <TuiButton variant="accent" size="sm">
              ACCENT
            </TuiButton>
          </div>
        }
      />

      {/* Surface / Panel / Card / Active-BG layering */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
        }}
      >
        <div
          style={{
            background: 'var(--theme-surface)',
            border: '1px solid var(--theme-border-dim)',
            padding: '10px',
          }}
        >
          <div style={{ fontSize: '11px', color: 'var(--theme-muted)', marginBottom: '6px' }}>
            --theme-surface
          </div>
          <div
            style={{
              background: 'var(--theme-card)',
              border: '1px solid var(--theme-border-subtle)',
              padding: '8px',
              fontSize: '12px',
            }}
          >
            <div style={{ color: 'var(--theme-text)' }}>Card on surface (--theme-card)</div>
            <div style={{ color: 'var(--theme-text-bright)', fontWeight: 700 }}>
              Bright text (--theme-text-bright)
            </div>
            <div style={{ color: 'var(--theme-highlight)' }}>
              Highlight (--theme-highlight)
            </div>
          </div>
        </div>

        <TuiPanel title="Panel & Active State">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
            <div
              style={{
                background: 'var(--theme-active-bg)',
                border: '1px solid var(--theme-border-dim)',
                padding: '6px 8px',
              }}
            >
              <div style={{ color: 'var(--theme-text-bright)', fontWeight: 700 }}>
                Active/Hover BG (--theme-active-bg)
              </div>
              <div style={{ color: 'var(--theme-accent)' }}>
                Accent on active-bg (--theme-accent)
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              <TuiButton size="sm">DEFAULT</TuiButton>
              <TuiButton size="sm" variant="accent">
                ACCENT
              </TuiButton>
              <TuiButton size="sm" variant="ghost">
                GHOST
              </TuiButton>
              <TuiButton size="sm" variant="danger">
                DANGER
              </TuiButton>
            </div>
          </div>
        </TuiPanel>
      </div>
    </div>
  );
}

export const ActiveTheme: StoryFn = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
    <ThemeShowcase />

    <TuiPanel title="All Theme Color Tokens">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '8px',
        }}
      >
        {COLOR_TOKENS.map((token) => (
          <div
            key={token}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 8px',
              background: 'var(--theme-card)',
              border: '1px solid var(--theme-border-subtle)',
              fontSize: '11px',
            }}
          >
            <span
              style={{
                width: '18px',
                height: '18px',
                flexShrink: 0,
                background: `var(${token})`,
                border: '1px solid var(--theme-border-dim)',
              }}
            />
            <span style={{ color: 'var(--theme-text)' }}>{token}</span>
          </div>
        ))}
      </div>
    </TuiPanel>
  </div>
);

export const AllThemesComparison: StoryFn = () => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
      gap: '16px',
    }}
  >
    {availableThemes.map((opt) => (
      <div
        key={opt.id}
        data-theme={opt.id as ThemeName}
        style={{
          background: 'var(--theme-bg)',
          color: 'var(--theme-text)',
          fontFamily: 'var(--theme-font-mono)',
          border: '1px solid var(--theme-border)',
          padding: '12px',
        }}
      >
        <ThemeShowcase label={opt.tag} />
      </div>
    ))}
  </div>
);
