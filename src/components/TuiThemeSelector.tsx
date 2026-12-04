import { availableThemes, type ThemeName, type ThemeOption } from '../hooks/useTheme';

export interface TuiThemeSelectorProps {
  value: ThemeName;
  onChange: (theme: ThemeName) => void;
  themes?: ThemeOption[];
  className?: string;
}

/**
 * BBS-style grid selector for switching between retro themes.
 */
export function TuiThemeSelector({
  value,
  onChange,
  themes = availableThemes,
  className = '',
}: TuiThemeSelectorProps) {
  return (
    <div className={`tui-theme-grid ${className}`.trim()}>
      {themes.map((th) => {
        const active = value === th.id;
        return (
          <button
            key={th.id}
            type="button"
            aria-pressed={active}
            data-active={active ? 'true' : 'false'}
            onClick={() => onChange(th.id)}
            className="tui-theme-card"
          >
            <div className="tui-theme-card-head">
              <span>[{th.tag}]</span>
              {active && <span className="tui-theme-card-on">● ON</span>}
            </div>
            <span className="tui-theme-card-name">{th.name}</span>
          </button>
        );
      })}
    </div>
  );
}
