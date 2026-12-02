export interface TuiTabOption<T extends string = string> {
  id: T;
  label: string;
}

export interface TuiTabsProps<T extends string = string> {
  options: TuiTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * BBS-style horizontal tab/option selector.
 */
export function TuiTabs<T extends string = string>({
  options,
  value,
  onChange,
  className = '',
}: TuiTabsProps<T>) {
  return (
    <div className={`tui-tabs ${className}`.trim()} role="tablist">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          role="tab"
          aria-selected={opt.id === value}
          data-active={opt.id === value ? 'true' : 'false'}
          className="tui-tab"
          onClick={() => onChange(opt.id)}
        >
          [ {opt.label} ]
        </button>
      ))}
    </div>
  );
}
