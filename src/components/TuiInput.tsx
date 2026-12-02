import { forwardRef, type InputHTMLAttributes } from 'react';

export interface TuiInputProps extends InputHTMLAttributes<HTMLInputElement> {
  prompt?: string;
  wrapperClassName?: string;
}

/**
 * Terminal-styled text input with customizable prompt prefix (default `>`).
 */
export const TuiInput = forwardRef<HTMLInputElement, TuiInputProps>(
  function TuiInput({ prompt = '>', wrapperClassName = '', className = '', ...props }, ref) {
    return (
      <label className={`tui-input-wrap ${wrapperClassName}`.trim()}>
        {prompt && <span className="tui-input-prompt">{prompt}</span>}
        <input ref={ref} className={`tui-input ${className}`.trim()} {...props} />
      </label>
    );
  }
);
