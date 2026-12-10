import {
  resolvePartDecorator,
  useTuiDecorator,
  type TuiBracketDecorator,
  type TuiDecoratorPreset,
} from './TuiDecoratorProvider';

export interface TuiTabOption<T extends string = string> {
  id: T;
  label: string;
}

export interface TuiTabsProps<T extends string = string> {
  options: TuiTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  decorator?: TuiDecoratorPreset | Partial<TuiBracketDecorator>;
  className?: string;
}

/**
 * BBS-style horizontal tab/option selector.
 */
export function TuiTabs<T extends string = string>({
  options,
  value,
  onChange,
  decorator,
  className = '',
}: TuiTabsProps<T>) {
  const ctx = useTuiDecorator();
  const dec = resolvePartDecorator(ctx, 'tabs', decorator);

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
          {dec.prefix}
          {opt.label}
          {dec.suffix}
        </button>
      ))}
    </div>
  );
}
