import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton } from './TuiButton';
import { TuiClock } from './TuiClock';
import { TuiFooterBar } from './TuiFooterBar';
import { TuiHeader } from './TuiHeader';
import { TuiPanel } from './TuiPanel';
import { TuiTopNav } from './TuiTopNav';

export default {
  title: 'Components/TuiTopNav',
  component: TuiTopNav,
} satisfies Meta<typeof TuiTopNav>;

const SECTIONS = [
  { id: 'log', prefix: '1.', label: 'LOG', hotkey: 'F2', mobileKey: '1' },
  { id: 'timeline', prefix: '2.', label: 'TIMELINE', hotkey: 'F3', mobileKey: '2' },
  { id: 'plugins', prefix: '3.', label: 'PLUGINS', hotkey: 'F4', mobileKey: '3' },
  { id: 'config', prefix: '4.', label: 'CONFIG', hotkey: 'F5', mobileKey: '4' },
];

export const Default: StoryFn = () => {
  const [active, setActive] = useState('log');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <TuiTopNav
        ariaLabel="Main navigation"
        items={SECTIONS.map((s) => ({
          id: s.id,
          prefix: s.prefix,
          label: s.label,
          hotkey: s.hotkey,
          active: active === s.id,
        }))}
        onSelect={setActive}
        right={
          <>
            <span style={{ color: 'var(--theme-accent)' }}>PLUGINS:</span>
            <span style={{ color: 'var(--theme-success)' }}>[2/3 ON] ●</span>
          </>
        }
      />
      <TuiPanel title="ACTIVE VIEW">
        Selected section: <strong>{active.toUpperCase()}</strong>
      </TuiPanel>
    </div>
  );
};

export const AppShellPreview: StoryFn = () => {
  const [active, setActive] = useState('log');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '360px',
        border: '1px solid var(--theme-border-dim)',
        backgroundColor: 'var(--theme-bg)',
      }}
    >
      <TuiHeader
        left={
          <div className="tui-header-group">
            <span className="tui-header-brand">┌─[ RLL-TUI ]</span>
            <span className="tui-header-meta">
              ──[ LOGS: <span style={{ color: 'var(--theme-success)' }}>42 SAVED</span> ]──
            </span>
          </div>
        }
        center={<span className="tui-header-title">RLLOGGER // REAL-LIFE EVENT LOGGER</span>}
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

      <TuiTopNav
        ariaLabel="Main navigation"
        hideOnMobile
        items={SECTIONS.map((s) => ({
          id: s.id,
          prefix: s.prefix,
          label: s.label,
          hotkey: s.hotkey,
          active: active === s.id,
        }))}
        onSelect={setActive}
        right={
          <>
            <span style={{ color: 'var(--theme-accent)' }}>NODE:</span>
            <span style={{ color: 'var(--theme-success)' }}>[LIVE] ●</span>
          </>
        }
      />

      <div style={{ flex: 1, padding: '12px' }}>
        <TuiPanel title={`SECTION // ${active.toUpperCase()}`}>
          Desktop shows TuiTopNav + TuiFooterBar. Resize below 768px (or open from mobile) to preview
          the compact bottom navigation bar.
        </TuiPanel>
      </div>

      <TuiFooterBar
        items={[
          { id: 'help', hotkey: 'F1', label: 'Help', onClick: () => {} },
          ...SECTIONS.map((s) => ({
            id: s.id,
            hotkey: s.hotkey,
            label: s.label,
            active: active === s.id,
            onClick: () => setActive(s.id),
          })),
        ]}
        mobileItems={SECTIONS.map((s) => ({
          id: s.id,
          hotkey: s.mobileKey,
          label: s.label,
          active: active === s.id,
          onClick: () => setActive(s.id),
        }))}
        mobileAriaLabel="Mobile navigation"
        right={<span style={{ color: 'var(--theme-muted)' }}>ZIMABLADE // TUI</span>}
      />
    </div>
  );
};
