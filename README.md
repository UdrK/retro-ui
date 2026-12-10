# @udrk/retro-ui

Minimalist retro BBS / TUI / CRT React component library and CSS theme tokens.

```text
┌──[ @UDRK/RETRO-UI ]──────────────────────────[ v1.1.0 ]──┐
│  > Themes: cyan | green | amber | ops                    │
│  > Zero runtime dependencies (React peerDependency only) │
│  > Keyboard-first hooks & i18n-agnostic props            │
└──────────────────────────────────────────────[ OK ]──────┘
```

## Key Features

- **Canonical `--theme-*` CSS Tokens**: Instant theme swapping via `[data-theme="..."]` (`cyan`, `green`, `amber`, `ops`).
- **TUI Primitives**: `TuiWindow`, `TuiPanel`, `TuiHeader`, `TuiTopNav`, `TuiSidebar`, `TuiFooterBar`, `TuiModal`, `TuiHelpModal`.
- **Retro Controls**: `TuiButton`, `TuiInput`, `TuiTabs`, `TuiBadge`, `TuiProgressBar`, `CrtScanlines`.
- **Keyboard-First Hooks**: `useTheme` and `useHotkeys` (ignores inputs/textareas automatically).
- **Zero Hardcoded Strings**: All visible labels are passed as props so consuming apps keep full control over i18n.

## Installation

```bash
npm install @udrk/retro-ui
```

## Quick Start

```tsx
import '@udrk/retro-ui/styles.css';
import { TuiWindow, TuiButton, useTheme } from '@udrk/retro-ui';

export function App() {
  const { theme, setTheme } = useTheme();

  return (
    <TuiWindow title="System Monitor" hotkey="F2" badge={theme.toUpperCase()}>
      <TuiButton variant="accent" onClick={() => setTheme('green')}>
        [ PHOSPHOR GREEN ]
      </TuiButton>
    </TuiWindow>
  );
}
```

## Component Showcase (Storybook)

Browse and test all components and retro themes (`cyan`, `green`, `amber`, `ops`) in the live [GitHub Pages Storybook](https://udrk.github.io/retro-ui/) or locally using [Storybook](https://storybook.js.org/) (`devDependency` only, excluded from the published package):

```bash
npm run storybook        # start local Storybook dev server (http://localhost:6006)
npm run build-storybook  # build static showcase into storybook-static/
```

Stories live alongside each component in `src/components/*.stories.tsx`, with a global theme bar configured in `.storybook/preview.tsx`.

## Local Development & Publishing

```bash
npm install
npm run typecheck
npm run build
npm pack --dry-run
npm publish --access public
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for module structure and extension points.
