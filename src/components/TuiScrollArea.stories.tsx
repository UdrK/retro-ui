import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiPanel } from './TuiPanel';
import { TuiScrollArea } from './TuiScrollArea';

export default {
  title: 'Components/TuiScrollArea',
  component: TuiScrollArea,
} satisfies Meta<typeof TuiScrollArea>;

const BOOKMARKS = [
  { label: 'Hardware Monitor', url: 'http://zimablade.local:8101' },
  { label: 'Click Out Of Two', url: 'http://zimablade.local:8102' },
  { label: 'Quarter Note', url: 'http://zimablade.local:8103' },
  { label: 'RLLogger', url: 'http://zimablade.local:8105' },
  { label: 'Retro UI Storybook', url: 'https://udrk.github.io/retro-ui/' },
  { label: 'CasaOS Dashboard', url: 'http://zimablade.local/' },
  { label: 'Syncthing Admin', url: 'http://zimablade.local:8384' },
  { label: 'Local Docs', url: 'http://zimablade.local:8080' },
];

export const Default: StoryFn = () => (
  <div style={{ maxWidth: '480px' }}>
    <TuiPanel title="BOOKMARKS">
      <TuiScrollArea maxHeight={180} gutter>
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          {BOOKMARKS.map((item) => (
            <li
              key={item.label}
              style={{
                padding: '6px 8px',
                backgroundColor: 'var(--theme-bg)',
                border: '1px solid var(--theme-border-dim)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              <strong>{item.label}</strong>
              <span style={{ fontSize: '11px', color: 'var(--theme-muted)' }}>{item.url}</span>
            </li>
          ))}
        </ul>
      </TuiScrollArea>
    </TuiPanel>
  </div>
);

export const Bordered: StoryFn = () => (
  <div style={{ maxWidth: '480px' }}>
    <TuiScrollArea maxHeight={160} bordered gutter>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px' }}>
        {Array.from({ length: 18 }, (_, idx) => (
          <div key={idx}>
            [{String(idx + 1).padStart(2, '0')}] SYSTEM TELEMETRY PACKET OK
          </div>
        ))}
      </div>
    </TuiScrollArea>
  </div>
);
