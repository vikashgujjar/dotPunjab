"use client";

import { useId, useState } from "react";
import { CheckCircle2, Info } from "lucide-react";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "password" | "textarea" | "select" | "checkbox";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  hint?: string;
  autoComplete?: string;
  minLength?: number;
  rows?: number;
  half?: boolean;
};

/**
 * Accessible form with client-side validation.
 *
 * Phase 2 is frontend only: on a valid submit the form explains that it will
 * be connected to the Laravel API (Phase 3–4) instead of pretending to send.
 * Replace `onValidSubmit` with the API call when the endpoint exists.
 */
export function Form({
  fields,
  submitLabel,
  pendingNotice,
  successTitle,
  className = "",
}: {
  fields: FieldDef[];
  submitLabel: string;
  /** Shown after a valid submit while the backend is not connected. */
  pendingNotice: string;
  successTitle: string;
  className?: string;
}) {
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const validate = (form: HTMLFormElement) => {
    const next: Record<string, string> = {};
    for (const f of fields) {
      const el = form.elements.namedItem(f.name) as HTMLInputElement | null;
      if (!el) continue;
      const value = f.type === "checkbox" ? el.checked : el.value.trim();
      if (f.required && !value) {
        next[f.name] = f.type === "checkbox" ? "Please confirm to continue." : `Please enter ${f.label.toLowerCase()}.`;
      } else if (f.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) {
        next[f.name] = "Please enter a valid email address.";
      } else if (f.type === "tel" && value && !/^[+\d][\d\s-]{7,}$/.test(String(value))) {
        next[f.name] = "Please enter a valid phone number.";
      } else if (f.minLength && typeof value === "string" && value && value.length < f.minLength) {
        next[f.name] = `Please use at least ${f.minLength} characters.`;
      }
    }
    return next;
  };

  if (done) {
    return (
      <div role="status" className={`rounded-sm border border-line bg-mist p-6 ${className}`}>
        <CheckCircle2 className="size-8 text-green-600" aria-hidden />
        <p className="mt-3 text-lg font-bold">{successTitle}</p>
        <p className="mt-2 flex gap-2 text-sm leading-relaxed text-muted">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          {pendingNotice}
        </p>
        <button type="button" onClick={() => setDone(false)} className="btn btn-outline btn-sm mt-5">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className={`relative grid gap-5 sm:grid-cols-2 ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const next = validate(form);
        setErrors(next);
        const first = Object.keys(next)[0];
        if (first) {
          (form.elements.namedItem(first) as HTMLElement | null)?.focus();
          return;
        }
        setDone(true);
      }}
    >
      {/* Honeypot: hidden from people, filled by spam bots (brief §07). */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const err = errors[f.name];
        const describedBy = [f.hint ? `${fid}-hint` : "", err ? `${fid}-err` : ""].filter(Boolean).join(" ") || undefined;
        if (f.type === "checkbox") {
          return (
            <div key={f.name} className="sm:col-span-2">
              <label htmlFor={fid} className="flex cursor-pointer items-start gap-3 text-sm leading-snug">
                <input
                  id={fid}
                  name={f.name}
                  type="checkbox"
                  aria-invalid={!!err}
                  aria-describedby={describedBy}
                  className="mt-0.5 size-5 shrink-0 accent-brand"
                />
                <span>
                  {f.label}
                  {!f.required && <span className="text-muted"> (optional)</span>}
                </span>
              </label>
              {err && (
                <p id={`${fid}-err`} className="mt-1.5 text-sm font-semibold text-brand">
                  {err}
                </p>
              )}
            </div>
          );
        }
        return (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={fid} className="mb-1.5 block text-sm font-bold">
              {f.label}
              {f.required ? <span className="text-brand"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea
                id={fid}
                name={f.name}
                rows={f.rows ?? 5}
                placeholder={f.placeholder}
                aria-invalid={!!err}
                aria-describedby={describedBy}
                className="field resize-y"
              />
            ) : f.type === "select" ? (
              <select id={fid} name={f.name} aria-invalid={!!err} aria-describedby={describedBy} className="field">
                <option value="">Choose…</option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                id={fid}
                name={f.name}
                type={f.type ?? "text"}
                placeholder={f.placeholder}
                autoComplete={f.autoComplete}
                aria-invalid={!!err}
                aria-describedby={describedBy}
                className="field"
              />
            )}
            {f.hint && (
              <p id={`${fid}-hint`} className="mt-1.5 text-xs text-muted">
                {f.hint}
              </p>
            )}
            {err && (
              <p id={`${fid}-err`} className="mt-1.5 text-sm font-semibold text-brand">
                {err}
              </p>
            )}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary h-12 w-full px-8 sm:w-auto">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
