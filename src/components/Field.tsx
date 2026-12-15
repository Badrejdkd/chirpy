import type { ReactNode } from "react";
import "./Field.css";

interface FieldProps {
  label: string;
  hint?: string;
  error?: string | null;
  children: ReactNode; // le champ lui-même : <input>, <textarea>, <select>…
}

// Le champ est placé À L'INTÉRIEUR du <label> : le navigateur les associe tout
// seul, sans htmlFor ni id. Field n'a donc rien à savoir du champ qu'il reçoit.
export function Field({ label, hint, error, children }: FieldProps) {
  return (
    <div className="field">
      <label className="field__control">
        <span className="field__label">{label}</span>
        {children}
      </label>
      {hint && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
