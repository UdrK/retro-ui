# @udrk/retro-ui

[![npm version](https://img.shields.io/npm/v/@udrk/retro-ui.svg)](https://www.npmjs.com/package/@udrk/retro-ui)
[![license](https://img.shields.io/npm/l/@udrk/retro-ui.svg)](https://github.com/UdrK/retro-ui/blob/main/LICENSE)
[![Storybook](https://img.shields.io/badge/Storybook-Live_Showcase-ff4785)](https://udrk.github.io/retro-ui/)

Minimalist retro BBS / TUI / CRT React component library and CSS theme tokens.

```text
┌──[ @UDRK/RETRO-UI ]──────────────────────────[ v1.3.1 ]──┐
│  > Themes: cyan | green | amber | ops                    │
│  > Zero runtime dependencies (React peerDependency only) │
│  > Keyboard-first hooks & i18n-agnostic props            │
└──────────────────────────────────────────────[ OK ]──────┘
```

## Key Features

- **Canonical `--theme-*` CSS Tokens**: Instant theme swapping via `[data-theme="..."]` (`cyan`, `green`, `amber`, `ops`), with bundled retro monospace fonts (`ocrab` & `fsex300`).
- **Zero Runtime Dependencies**: Only `react` and `react-dom` (`^18 || ^19`) as peer dependencies.
- **Full TypeScript Support**: Ships ESM, CJS, `.d.ts` declarations, and standalone CSS (`@udrk/retro-ui/styles.css`).
- **Zero Hardcoded Strings**: All visible labels are passed as props so consuming apps keep full control over i18n.

## Components & Hooks

### Layout & Shell
- `TuiWindow`, `TuiPanel`, `TuiHeader`, `TuiTopNav`, `TuiSidebar`, `TuiFooterBar`
- `TuiModal`, `TuiHelpModal`, `TuiScrollArea`, `TuiDecoratorProvider`, `CrtScanlines`

### Controls & Inputs
- `TuiButton`, `TuiGuardedButton`, `TuiInput`, `TuiSelect`, `TuiTabs`, `TuiToggle`, `TuiThemeSelector`

### Telemetry, Data & Feedback
- `TuiAlertBanner`, `TuiBadge`, `TuiClock`, `TuiLoader`, `TuiLogFeed`
- `TuiProgressBar`, `TuiSegmentDisplay`, `TuiSparkline`, `TuiSpecList`, `TuiStatusMatrix`, `TuiTable`, `TuiThresholdBar`, `TuiToast`, `TuiAsciiArt`

### Hooks
- `useTheme` (`availableThemes` included) — syncs `data-theme` on `document.documentElement` and persists to `localStorage`.
- `useHotkeys` — keyboard-first shortcut bindings (automatically ignores inputs/textareas).

## Installation

```bash
npm install @udrk/retro-ui
```

## Quick Start

Import `@udrk/retro-ui/styles.css` once at your app entry point, then use any component or hook:

```tsx
import '@udrk/retro-ui/styles.css';
import { TuiWindow, TuiButton, TuiSegmentDisplay, useTheme } from '@udrk/retro-ui';

export function App() {
  const { theme, setTheme } = useTheme();

  return (
    <TuiWindow title="System Monitor" hotkey="F2" badge={theme.toUpperCase()} variant="telemetry">
      <TuiSegmentDisplay value="42.5%" label="CPU" color="accent" />
      <TuiButton variant="accent" onClick={() => setTheme('green')}>
        [ PHOSPHOR GREEN ]
      </TuiButton>
    </TuiWindow>
  );
}
```

### Theming

`useTheme` applies `data-theme="<theme>"` to `<html>` (`cyan` | `green` | `amber` | `ops`). You can also set `[data-theme="..."]` manually or use the built-in `TuiThemeSelector` component.

## Live Showcase (Storybook)

Browse and test all components and themes interactively in the [GitHub Pages Storybook](https://udrk.github.io/retro-ui/).

## Source & Documentation

- **Repository**: [github.com/UdrK/retro-ui](https://github.com/UdrK/retro-ui)
- **Architecture**: [ARCHITECTURE.md](https://github.com/UdrK/retro-ui/blob/main/ARCHITECTURE.md)
- **License**: [MIT](https://github.com/UdrK/retro-ui/blob/main/LICENSE)

<details>
<summary>Local Development & Publishing (Maintainers)</summary>

```bash
npm install
npm run typecheck
npm run build
npm run storybook        # http://localhost:6006
npm pack --dry-run
npm publish --access public
```

</details>
