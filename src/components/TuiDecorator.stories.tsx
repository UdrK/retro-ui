import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiAlertBanner } from './TuiAlertBanner';
import { TuiButton } from './TuiButton';
import { TuiClock } from './TuiClock';
import {
  TuiDecoratorProvider,
  type TuiDecoratorPreset,
  type TuiDecoratorValue,
} from './TuiDecoratorProvider';
import { TuiHeader } from './TuiHeader';
import { useTheme } from '../hooks/useTheme';
import { TuiPanel } from './TuiPanel';
import { TuiTabs } from './TuiTabs';
import { TuiThemeSelector } from './TuiThemeSelector';
import { TuiTopNav } from './TuiTopNav';
import { TuiWindow } from './TuiWindow';

export default {
  title: 'Components/TuiDecoratorProvider',
  component: TuiDecoratorProvider,
} satisfies Meta<typeof TuiDecoratorProvider>;

const PRESETS: TuiDecoratorPreset[] = ['bbs', 'double', 'ascii', 'none'];

export const InteractivePresets: StoryFn = () => {
  const [preset, setPreset] = useState<TuiDecoratorPreset | 'custom'>('bbs');
  const [nav, setNav] = useState('live');
  const [tab, setTab] = useState('1h');
  const { theme, setTheme } = useTheme();

  const value: TuiDecoratorValue =
    preset === 'custom'
      ? {
          header: { brandPrefix: '>> ', brandSuffix: '', metaPrefix: '// ', metaSuffix: '', corner: '' },
          window: { titlePrefix: '// ', titleSuffix: '', badgePrefix: '', badgeSuffix: '', corner: '' },
          panel: { prefix: ':: ', suffix: '' },
          tabs: { prefix: '< ', suffix: ' >' },
          nav: { prefix: '', suffix: '', activeIndicator: '>', inactiveIndicator: ' ' },
          alert: { prefix: '! ', suffix: '' },
          theme: { prefix: '', suffix: '' },
        }
      : preset;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', color: 'var(--theme-muted)' }}>DECORATOR:</span>
        {PRESETS.map((p) => (
          <TuiButton
            key={p}
            size="sm"
            variant={preset === p ? 'accent' : 'default'}
            onClick={() => setPreset(p)}
          >
            {p.toUpperCase()}
          </TuiButton>
        ))}
        <TuiButton
          size="sm"
          variant={preset === 'custom' ? 'accent' : 'default'}
          onClick={() => setPreset('custom')}
        >
          CUSTOM
        </TuiButton>
      </div>

      <TuiDecoratorProvider value={value}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid var(--theme-border-dim)',
          }}
        >
          <TuiHeader
            brand="HW-TUI"
            meta="NODE: ONLINE"
            title="NODE_PULSE // ZIMABLADE"
            right={
              <>
                <TuiClock />
                <TuiButton variant="accent" hotkey="F1">
                  HELP
                </TuiButton>
              </>
            }
          />
          <TuiTopNav
            items={[
              { id: 'live', prefix: '1.', label: 'LIVE', hotkey: 'F2', active: nav === 'live' },
              { id: 'history', prefix: '2.', label: 'HISTORY', hotkey: 'F3', active: nav === 'history' },
              { id: 'config', prefix: '3.', label: 'CONFIG', hotkey: 'F4', active: nav === 'config' },
            ]}
            onSelect={setNav}
          />
          <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <TuiAlertBanner variant="info" title="STATUS">
              All decorators update consistently across Header, TopNav, Window, Panel, Tabs, and Alerts.
            </TuiAlertBanner>

            <TuiWindow title="TELEMETRY" badge="LIVE" hotkey="F2">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <TuiTabs
                  value={tab}
                  onChange={setTab}
                  options={[
                    { id: '1h', label: '1H' },
                    { id: '6h', label: '6H' },
                    { id: '24h', label: '24H' },
                  ]}
                />
                <TuiPanel title="CPU LOAD">
                  Current preset: <strong>{preset.toUpperCase()}</strong>
                </TuiPanel>
                <TuiThemeSelector value={theme} onChange={setTheme} />
              </div>
            </TuiWindow>
          </div>
        </div>
      </TuiDecoratorProvider>
    </div>
  );
};
