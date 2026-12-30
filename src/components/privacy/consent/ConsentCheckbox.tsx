"use client";

import { useId, type ReactNode } from "react";

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  hint?: ReactNode;
  invalid?: boolean;
  disabled?: boolean;
  name?: string;
};

export function ConsentCheckbox({ checked, onChange, children, hint, invalid, disabled, name }: Props) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div className="flex items-start gap-2.5">
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        aria-invalid={invalid || undefined}
        aria-describedby={hint ? hintId : undefined}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-red-600 disabled:cursor-not-allowed"
      />
      <div className="min-w-0">
        <label htmlFor={id} className="cursor-pointer text-sm leading-snug text-slate-700">
          {children}
        </label>
        {hint ? (
          <p id={hintId} className="mt-1 text-xs leading-snug text-slate-500">
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}
