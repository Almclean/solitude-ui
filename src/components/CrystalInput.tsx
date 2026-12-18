import { useId } from 'react';
import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

interface BaseFieldProps {
  label: string;
  hint?: string;
  error?: string;
}

export interface CrystalTextFieldProps
  extends BaseFieldProps,
    InputHTMLAttributes<HTMLInputElement> {}

export function CrystalTextField({
  label,
  hint,
  error,
  id,
  className = '',
  ...rest
}: CrystalTextFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-err` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`crystal-field ${className}`.trim()}>
      <label className="crystal-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <input
        id={fieldId}
        className="crystal-input"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error && (
        <span id={errorId} className="crystal-field__error">
          <span aria-hidden="true">▲</span>
          {error}
        </span>
      )}
      {hint && (
        <span id={hintId} className="crystal-field__hint">
          {hint}
        </span>
      )}
    </div>
  );
}

export interface CrystalTextareaProps
  extends BaseFieldProps,
    TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function CrystalTextarea({
  label,
  hint,
  error,
  id,
  className = '',
  ...rest
}: CrystalTextareaProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-err` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`crystal-field ${className}`.trim()}>
      <label className="crystal-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <textarea
        id={fieldId}
        className="crystal-textarea"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error && (
        <span id={errorId} className="crystal-field__error">
          <span aria-hidden="true">▲</span>
          {error}
        </span>
      )}
      {hint && (
        <span id={hintId} className="crystal-field__hint">
          {hint}
        </span>
      )}
    </div>
  );
}

export interface CrystalSelectOption {
  value: string;
  label: string;
}

export interface CrystalSelectProps
  extends BaseFieldProps,
    SelectHTMLAttributes<HTMLSelectElement> {
  options: CrystalSelectOption[];
}

export function CrystalSelect({
  label,
  hint,
  error,
  options,
  id,
  className = '',
  ...rest
}: CrystalSelectProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-err` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`crystal-field ${className}`.trim()}>
      <label className="crystal-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <select
        id={fieldId}
        className="crystal-select"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={errorId} className="crystal-field__error">
          <span aria-hidden="true">▲</span>
          {error}
        </span>
      )}
      {hint && (
        <span id={hintId} className="crystal-field__hint">
          {hint}
        </span>
      )}
    </div>
  );
}
