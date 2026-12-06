import type { ReactNode } from "react";

type Props = { id: string; label: string; error?: string; required?: boolean; children: (a11y: { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string; required?: boolean }) => ReactNode; className?: string };

/** Label + input + error message with correct ARIA wiring. */
export function Field({ id, label, error, required, children, className = "" }: Props) {
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}{required && <span className="text-red-700" aria-hidden> *</span>}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? errId : undefined, required })}
      {error && <p id={errId} className="field-error">{error}</p>}
    </div>
  );
}

export function FormStatus({ status, successText, onReset }: { status: "idle" | "sending" | "success" | "error"; successText: string; onReset?: () => void }) {
  return (
    <div role="status" aria-live="polite">
      {status === "success" && (
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-emerald-900">
          <p className="font-semibold">Thank you — we&apos;ve received your message.</p>
          <p className="mt-1 text-sm">{successText}</p>
          {onReset && <button type="button" onClick={onReset} className="mt-2 text-sm font-medium underline">Send another</button>}
        </div>
      )}
      {status === "error" && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-900">
          <p className="font-semibold">Something went wrong.</p>
          <p className="mt-1 text-sm">Please try again, or call us directly. Your details have not been lost.</p>
        </div>
      )}
    </div>
  );
}
