"use client";

import { useId, type ReactNode } from "react";
import { useFieldError } from "@/components/admin/AdminForm";
import { cn } from "@/lib/utils";

const base =
  "w-full rounded-xl border bg-ink-950/60 px-4 text-base text-text-primary placeholder:text-text-muted transition-colors focus:border-electric-500 focus:outline-none focus:ring-2 focus:ring-electric-500/30";

type FieldProps = {
  name: string;
  label: string;
  defaultValue?: string | number | null;
  hint?: ReactNode;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  type?: "text" | "url" | "email" | "password";
  inputMode?: "text" | "decimal" | "url" | "email";
  maxLength?: number;
  autoComplete?: string;
  prefix?: string;
};

/** Campo com rótulo, dica e mensagem de erro vinda do servidor. */
export function Field({
  name,
  label,
  defaultValue,
  hint,
  placeholder,
  multiline,
  rows = 4,
  type = "text",
  inputMode,
  maxLength,
  autoComplete = "off",
  prefix,
}: FieldProps) {
  const id = useId();
  const error = useFieldError(name);
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const classes = cn(base, error ? "border-danger" : "border-line-strong");

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-text-primary">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(classes, "py-3 leading-relaxed")}
        />
      ) : (
        <div className="relative">
          {prefix && (
            <span className="pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-text-muted">
              {prefix}
            </span>
          )}
          <input
            id={id}
            name={name}
            type={type}
            inputMode={inputMode}
            defaultValue={defaultValue ?? ""}
            placeholder={placeholder}
            maxLength={maxLength}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={cn(classes, "h-12", prefix && "pl-11")}
          />
        </div>
      )}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-xs text-text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
