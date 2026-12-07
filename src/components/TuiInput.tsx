import { forwardRef, type InputHTMLAttributes } from 'react';

export interface TuiInputProps extends InputHTMLAttributes<HTMLInputElement> {
  prompt?: string;
  onClear?: () => void;
  clearLabel?: string;
  wrapperClassName?: string;
}

/**
 * Terminal-styled text input with customizable prompt prefix (default `>`)
 * and optional inline clear button when `onClear` is provided.
 */
export const TuiInput = forwardRef<HTMLInputElement, TuiInputProps>(
  function TuiInput(
    { prompt = '>', onClear, clearLabel = 'Clear', wrapperClassName = '', className = '', ...props },
    ref
  ) {
    const hasValue = props.value !== undefined && String(props.value).length > 0;
    return (
      <label className={`tui-input-wrap ${wrapperClassName}`.trim()}>
        {prompt && <span className="tui-input-prompt">{prompt}</span>}
        <input ref={ref} className={`tui-input ${className}`.trim()} {...props} />
        {onClear && hasValue && (
          <button
            type="button"
            className="tui-input-clear"
            onClick={onClear}
            aria-label={clearLabel}
          >
            [X]
          </button>
        )}
      </label>
    );
  }
);
