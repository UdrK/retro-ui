import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiDeckSwitch } from './TuiDeckSwitch';

export default {
  title: 'Components/TuiDeckSwitch',
  component: TuiDeckSwitch,
} satisfies Meta<typeof TuiDeckSwitch>;

export const PianoAndLed: StoryFn = () => {
  const [view, setView] = useState('artists');
  const [range, setRange] = useState('24h');
  const [lang, setLang] = useState('en');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 460 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 11, color: 'var(--theme-muted)', fontFamily: 'var(--theme-font-mono)' }}>
          1. Piano variant (3A) — without numbers
        </div>
        <TuiDeckSwitch
          variant="piano"
          value={view}
          onChange={setView}
          items={[
            { id: 'artists', label: 'Artists' },
            { id: 'playlists', label: 'Playlists' },
            { id: 'config', label: 'Config' },
          ]}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 11, color: 'var(--theme-muted)', fontFamily: 'var(--theme-font-mono)' }}>
          2. LED variant (3B) — improved vertical breathing room
        </div>
        <TuiDeckSwitch
          variant="led"
          value={range}
          onChange={setRange}
          items={[
            { id: '1h', label: '1H' },
            { id: '6h', label: '6H' },
            { id: '24h', label: '24H' },
            { id: '7d', label: '7D' },
            { id: '30d', label: '30D' },
          ]}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 11, color: 'var(--theme-muted)', fontFamily: 'var(--theme-font-mono)' }}>
          3. Compact size (sm) + optional hotkeys
        </div>
        <TuiDeckSwitch
          variant="piano"
          size="sm"
          value={lang}
          onChange={setLang}
          items={[
            { id: 'en', hotkey: '1', label: 'English' },
            { id: 'it', hotkey: '2', label: 'Italiano' },
          ]}
        />
      </div>
    </div>
  );
};
