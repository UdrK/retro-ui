import { useEffect, useRef } from 'react';

export interface HotkeyBinding {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  preventDefault?: boolean;
  handler: (event: KeyboardEvent) => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

/**
 * Registers global keyboard shortcuts while ignoring events originating inside
 * editable form controls (`input`, `textarea`, `select`, `contentEditable`).
 */
export function useHotkeys(bindings: HotkeyBinding[], enabled = true): void {
  const bindingsRef = useRef(bindings);
  bindingsRef.current = bindings;

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return;

      for (const binding of bindingsRef.current) {
        const keyMatch = event.key.toLowerCase() === binding.key.toLowerCase();
        const ctrlMatch = Boolean(binding.ctrl) === (event.ctrlKey || event.metaKey);
        const shiftMatch =
          binding.shift === undefined || Boolean(binding.shift) === event.shiftKey;
        const altMatch = Boolean(binding.alt) === event.altKey;

        if (keyMatch && ctrlMatch && shiftMatch && altMatch) {
          if (binding.preventDefault !== false) {
            event.preventDefault();
          }
          binding.handler(event);
          return;
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled]);
}
