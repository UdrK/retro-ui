import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiFooterBar, type FooterKeyItem } from './TuiFooterBar';

export default {
  title: 'Components/TuiFooterBar',
  component: TuiFooterBar,
} satisfies Meta<typeof TuiFooterBar>;

export const Default: StoryFn = () => {
  const [activeId, setActiveId] = useState('files');

  return (
    <TuiFooterBar
      items={[
        { id: 'help', hotkey: 'F1', label: 'Help', active: activeId === 'help', onClick: () => setActiveId('help') },
        { id: 'files', hotkey: 'F2', label: 'Files', active: activeId === 'files', onClick: () => setActiveId('files') },
        { id: 'logs', hotkey: 'F3', label: 'Logs', active: activeId === 'logs', onClick: () => setActiveId('logs') },
        { id: 'quit', hotkey: 'F10', label: 'Quit', active: activeId === 'quit', onClick: () => setActiveId('quit') },
      ]}
      right={<span style={{ color: 'var(--theme-muted)' }}>ACTIVE: {activeId.toUpperCase()}</span>}
    />
  );
};

export const NavigationVsActions: StoryFn = () => {
  const [activeTab, setActiveTab] = useState<'artists' | 'playlists' | 'config'>('artists');
  const [queueOpen, setQueueOpen] = useState(false);
  const [crtOn, setCrtOn] = useState(false);

  const navItems: FooterKeyItem[] = [
    { id: 'artists', hotkey: 'F2', label: 'Artists', active: activeTab === 'artists', onClick: () => setActiveTab('artists') },
    { id: 'playlists', hotkey: 'F3', label: 'Plists', active: activeTab === 'playlists', onClick: () => setActiveTab('playlists') },
    { id: 'config', hotkey: 'F4', label: 'Config', active: activeTab === 'config', onClick: () => setActiveTab('config') },
  ];

  const actionItems: FooterKeyItem[] = [
    { id: 'help', hotkey: 'F1', label: 'Help', onClick: () => {} },
    { id: 'play', hotkey: 'Space', label: 'Play/Pause', onClick: () => {} },
    { id: 'search', hotkey: '/', label: 'Search', onClick: () => {} },
    { id: 'queue', hotkey: 'Q', label: 'Queue', active: queueOpen, onClick: () => setQueueOpen((v) => !v) },
    { id: 'crt', hotkey: 'C', label: `CRT: ${crtOn ? 'ON' : 'OFF'}`, active: crtOn, onClick: () => setCrtOn((v) => !v) },
  ];

  return (
    <TuiFooterBar items={navItems} actions={actionItems} />
  );
};

export const MobileNavVariants: StoryFn = () => {
  const [active, setActive] = useState<'artists' | 'playlists' | 'config'>('artists');

  const itemsNoNumbers: FooterKeyItem[] = [
    { id: 'artists', label: 'ARTISTS', active: active === 'artists', onClick: () => setActive('artists') },
    { id: 'playlists', label: 'PLISTS', active: active === 'playlists', onClick: () => setActive('playlists') },
    { id: 'config', label: 'CONFIG', active: active === 'config', onClick: () => setActive('config') },
  ];

  const itemsWithNumbers: FooterKeyItem[] = [
    { id: 'artists', hotkey: '1', label: 'ARTISTS', active: active === 'artists', onClick: () => setActive('artists') },
    { id: 'playlists', hotkey: '2', label: 'PLISTS', active: active === 'playlists', onClick: () => setActive('playlists') },
    { id: 'config', hotkey: '3', label: 'CONFIG', active: active === 'config', onClick: () => setActive('config') },
  ];

  const frameStyle: React.CSSProperties = {
    width: 390,
    border: '1px solid var(--theme-border-dim)',
    backgroundColor: 'var(--theme-bg)',
    fontFamily: 'var(--theme-font-mono)',
    userSelect: 'none',
  };

  const renderDeckPreview = (variant: 'piano' | 'led', items: FooterKeyItem[]) => (
    <nav className={`tui-deck tui-deck--${variant} tui-deck--md`} style={{ display: 'flex' }}>
      {items.map((tab) => {
        const isActive = Boolean(tab.active);
        return (
          <button
            key={tab.id}
            type="button"
            data-active={isActive ? 'true' : 'false'}
            onClick={tab.onClick}
            className="tui-deck-btn"
          >
            {variant === 'led' && <span className="tui-deck-led" aria-hidden="true" />}
            <span className="tui-deck-content">
              {variant === 'piano' && (
                <span className="tui-deck-dot" aria-hidden="true">
                  {isActive ? '●' : '○'}
                </span>
              )}
              {tab.hotkey && <span className="tui-deck-key">{tab.hotkey}</span>}
              <span className="tui-deck-label">{tab.label}</span>
            </span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 11, color: 'var(--theme-muted)', fontFamily: 'var(--theme-font-mono)' }}>
          1. Piano (3A) — without numbers
        </div>
        <div style={frameStyle}>{renderDeckPreview('piano', itemsNoNumbers)}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 11, color: 'var(--theme-muted)', fontFamily: 'var(--theme-font-mono)' }}>
          2. LED (3B) — without numbers, adjusted spacing
        </div>
        <div style={frameStyle}>{renderDeckPreview('led', itemsNoNumbers)}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 11, color: 'var(--theme-muted)', fontFamily: 'var(--theme-font-mono)' }}>
          3. LED (3B) — with optional numbers
        </div>
        <div style={frameStyle}>{renderDeckPreview('led', itemsWithNumbers)}</div>
      </div>
    </div>
  );
};
