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
