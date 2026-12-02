# Architecture — `@udrk/retro-ui`

## Overview

`@udrk/retro-ui` is a zero-dependency React UI primitive and theme-token package designed for self-hosted, retro-styled web applications.

```mermaid
flowchart LR
  Tokens["src/styles/styles.css (--theme-* tokens + .tui-* classes)"]
  Hooks["src/hooks/ (useTheme, useHotkeys)"]
  Components["src/components/ (TuiWindow, TuiModal, TuiButton, ...)"]
  Entry["src/index.ts"]
  Dist["dist/ (ESM, CJS, .d.ts, styles.css)"]

  Tokens --> Dist
  Hooks --> Entry
  Components --> Entry
  Entry --> Dist
```

## Design Principles

1. **Token-Driven Styling**: Visual themes are controlled exclusively through `[data-theme]` and `--theme-*` CSS custom properties.
2. **i18n Agnostic**: Components never embed hardcoded UI copy; all labels, titles, and shortcut descriptions are passed via props.
3. **Zero Runtime Dependencies**: Only `react` and `react-dom` are declared as `peerDependencies`.

## Extension Points

- **Adding a Theme**: Add a `[data-theme="<name>"]` block in `src/styles/styles.css` and register its `ThemeOption` in `availableThemes` in `src/hooks/useTheme.ts`.
- **Adding a Component**: Create a self-contained `.tsx` file in `src/components/`, add its `.tui-*` styles to `src/styles/styles.css`, and export it from `src/index.ts`.
