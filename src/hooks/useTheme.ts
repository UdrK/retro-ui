import { useCallback, useEffect, useState } from 'react';

export type ThemeName = 'cyan' | 'green' | 'amber' | 'win98';

export interface ThemeOption {
  id: ThemeName;
  name: string;
  tag: string;
}

export const availableThemes: ThemeOption[] = [
  { id: 'cyan', name: 'Cyber Cyan (BBS)', tag: 'CYAN' },
  { id: 'green', name: 'Phosphor CRT (VT220)', tag: 'GREEN' },
  { id: 'amber', name: 'Amber CRT (Hercules)', tag: 'AMBER' },
  { id: 'win98', name: 'Windows 98 Classic', tag: 'WIN98' },
];

const THEME_EVENT = 'retro-ui:theme-change';

function isValidTheme(value: string | null): value is ThemeName {
  return availableThemes.some((t) => t.id === value);
}

function applyThemeAttribute(theme: ThemeName): void {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

export interface UseThemeOptions {
  storageKey?: string;
  defaultTheme?: ThemeName;
}

/**
 * Manages the active retro theme via `data-theme` on `document.documentElement`
 * and persists selection to `localStorage`.
 */
export function useTheme(options: UseThemeOptions = {}) {
  const { storageKey = 'retro_ui_theme', defaultTheme = 'cyan' } = options;

  const [theme, setThemeState] = useState<ThemeName>(() => {
    if (typeof window === 'undefined') return defaultTheme;
    const saved = window.localStorage.getItem(storageKey);
    return isValidTheme(saved) ? saved : defaultTheme;
  });

  useEffect(() => {
    applyThemeAttribute(theme);
  }, [theme]);

  useEffect(() => {
    const onThemeEvent = (event: Event) => {
      const custom = event as CustomEvent<ThemeName>;
      if (isValidTheme(custom.detail)) {
        setThemeState(custom.detail);
      }
    };
    window.addEventListener(THEME_EVENT, onThemeEvent);
    return () => window.removeEventListener(THEME_EVENT, onThemeEvent);
  }, []);

  const setTheme = useCallback(
    (next: ThemeName) => {
      setThemeState(next);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(storageKey, next);
        window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
      }
      applyThemeAttribute(next);
    },
    [storageKey]
  );

  return { theme, setTheme, availableThemes };
}
