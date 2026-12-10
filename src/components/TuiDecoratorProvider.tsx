import { createContext, useContext, useMemo, type ReactNode } from 'react';

export type TuiDecoratorPreset = 'bbs' | 'double' | 'ascii' | 'none';

export interface TuiHeaderDecorator {
  brandPrefix: string;
  brandSuffix: string;
  metaPrefix: string;
  metaSuffix: string;
  corner: string;
}

export interface TuiWindowDecorator {
  titlePrefix: string;
  titleSuffix: string;
  badgePrefix: string;
  badgeSuffix: string;
  corner: string;
}

export interface TuiBracketDecorator {
  prefix: string;
  suffix: string;
}

export interface TuiNavDecorator {
  prefix: string;
  suffix: string;
  activeIndicator: string;
  inactiveIndicator: string;
}

export interface TuiDecoratorConfig {
  header: TuiHeaderDecorator;
  window: TuiWindowDecorator;
  panel: TuiBracketDecorator;
  tabs: TuiBracketDecorator;
  nav: TuiNavDecorator;
  alert: TuiBracketDecorator;
  theme: TuiBracketDecorator;
}

export interface TuiDecoratorOverride {
  preset?: TuiDecoratorPreset;
  header?: Partial<TuiHeaderDecorator>;
  window?: Partial<TuiWindowDecorator>;
  panel?: Partial<TuiBracketDecorator>;
  tabs?: Partial<TuiBracketDecorator>;
  nav?: Partial<TuiNavDecorator>;
  alert?: Partial<TuiBracketDecorator>;
  theme?: Partial<TuiBracketDecorator>;
}

export type TuiDecoratorValue = TuiDecoratorPreset | TuiDecoratorOverride;

export const TUI_DECORATOR_PRESETS: Record<TuiDecoratorPreset, TuiDecoratorConfig> = {
  bbs: {
    header: {
      brandPrefix: '┌─[ ',
      brandSuffix: ' ]',
      metaPrefix: '──[ ',
      metaSuffix: ' ]──',
      corner: '─┐',
    },
    window: {
      titlePrefix: '┌──[ ',
      titleSuffix: ' ]',
      badgePrefix: '[ ',
      badgeSuffix: ' ]──┐',
      corner: '──┐',
    },
    panel: { prefix: '[ ', suffix: ' ]' },
    tabs: { prefix: '[ ', suffix: ' ]' },
    nav: { prefix: '[', suffix: ']', activeIndicator: '►', inactiveIndicator: ' ' },
    alert: { prefix: '[ ', suffix: ' ]' },
    theme: { prefix: '[', suffix: ']' },
  },
  double: {
    header: {
      brandPrefix: '╔═[ ',
      brandSuffix: ' ]',
      metaPrefix: '══[ ',
      metaSuffix: ' ]══',
      corner: '═╗',
    },
    window: {
      titlePrefix: '╔══[ ',
      titleSuffix: ' ]',
      badgePrefix: '[ ',
      badgeSuffix: ' ]══╗',
      corner: '══╗',
    },
    panel: { prefix: '[ ', suffix: ' ]' },
    tabs: { prefix: '[ ', suffix: ' ]' },
    nav: { prefix: '[', suffix: ']', activeIndicator: '►', inactiveIndicator: ' ' },
    alert: { prefix: '[ ', suffix: ' ]' },
    theme: { prefix: '[', suffix: ']' },
  },
  ascii: {
    header: {
      brandPrefix: '+-[ ',
      brandSuffix: ' ]',
      metaPrefix: '--[ ',
      metaSuffix: ' ]--',
      corner: '-+',
    },
    window: {
      titlePrefix: '+--[ ',
      titleSuffix: ' ]',
      badgePrefix: '[ ',
      badgeSuffix: ' ]--+',
      corner: '--+',
    },
    panel: { prefix: '[ ', suffix: ' ]' },
    tabs: { prefix: '[ ', suffix: ' ]' },
    nav: { prefix: '[', suffix: ']', activeIndicator: '>', inactiveIndicator: ' ' },
    alert: { prefix: '[ ', suffix: ' ]' },
    theme: { prefix: '[', suffix: ']' },
  },
  none: {
    header: {
      brandPrefix: '',
      brandSuffix: '',
      metaPrefix: '',
      metaSuffix: '',
      corner: '',
    },
    window: {
      titlePrefix: '',
      titleSuffix: '',
      badgePrefix: '',
      badgeSuffix: '',
      corner: '',
    },
    panel: { prefix: '', suffix: '' },
    tabs: { prefix: '', suffix: '' },
    nav: { prefix: '', suffix: '', activeIndicator: '', inactiveIndicator: '' },
    alert: { prefix: '', suffix: '' },
    theme: { prefix: '', suffix: '' },
  },
};

export function resolveDecoratorConfig(
  value: TuiDecoratorValue | undefined,
  parent: TuiDecoratorConfig = TUI_DECORATOR_PRESETS.bbs
): TuiDecoratorConfig {
  if (!value) return parent;
  if (typeof value === 'string') return TUI_DECORATOR_PRESETS[value];

  const base = value.preset ? TUI_DECORATOR_PRESETS[value.preset] : parent;
  return {
    header: { ...base.header, ...value.header },
    window: { ...base.window, ...value.window },
    panel: { ...base.panel, ...value.panel },
    tabs: { ...base.tabs, ...value.tabs },
    nav: { ...base.nav, ...value.nav },
    alert: { ...base.alert, ...value.alert },
    theme: { ...base.theme, ...value.theme },
  };
}

export function resolvePartDecorator<K extends keyof TuiDecoratorConfig>(
  contextConfig: TuiDecoratorConfig,
  part: K,
  local?: TuiDecoratorPreset | Partial<TuiDecoratorConfig[K]>
): TuiDecoratorConfig[K] {
  if (!local) return contextConfig[part];
  if (typeof local === 'string') return TUI_DECORATOR_PRESETS[local][part];
  return { ...contextConfig[part], ...local };
}

const TuiDecoratorContext = createContext<TuiDecoratorConfig>(TUI_DECORATOR_PRESETS.bbs);

export interface TuiDecoratorProviderProps {
  value: TuiDecoratorValue;
  children: ReactNode;
}

/**
 * Provides a shared ASCII/BBS frame decorator preset or custom partial override
 * to descendant Retro UI components.
 */
export function TuiDecoratorProvider({ value, children }: TuiDecoratorProviderProps) {
  const parent = useContext(TuiDecoratorContext);
  const resolved = useMemo(() => resolveDecoratorConfig(value, parent), [value, parent]);

  return <TuiDecoratorContext.Provider value={resolved}>{children}</TuiDecoratorContext.Provider>;
}

/**
 * Returns the active Retro UI decorator configuration from the nearest `TuiDecoratorProvider`.
 */
export function useTuiDecorator(): TuiDecoratorConfig {
  return useContext(TuiDecoratorContext);
}
