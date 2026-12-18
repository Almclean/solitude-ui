import { useId } from 'react';

export interface CrystalSwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  description?: string;
}

export function CrystalSwitch({
  label,
  checked,
  onChange,
  disabled,
  description,
}: CrystalSwitchProps) {
  const id = useId();
  const descId = description ? `${id}-desc` : undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
      <label className="crystal-switch-row" htmlFor={id}>
        <span className="crystal-switch__control">
          <input
            id={id}
            type="checkbox"
            role="switch"
            className="crystal-switch-input"
            checked={checked}
            disabled={disabled}
            aria-describedby={descId}
            onChange={(e) => onChange(e.target.checked)}
          />
          <span className="crystal-switch__track" aria-hidden="true">
            <span className="crystal-switch__thumb" />
          </span>
        </span>
        <span style={{ fontWeight: 500 }}>{label}</span>
      </label>
      {description && (
        <span id={descId} className="crystal-field__hint" style={{ paddingInlineStart: '3.5rem' }}>
          {description}
        </span>
      )}
    </div>
  );
}

export interface CrystalCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function CrystalCheckbox({
  label,
  checked,
  onChange,
  disabled,
}: CrystalCheckboxProps) {
  const id = useId();
  return (
    <label className="crystal-check-row" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        className="crystal-checkbox-input"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

export interface CrystalRadioOption {
  value: string;
  label: string;
}

export interface CrystalRadioGroupProps {
  legend: string;
  value: string;
  onChange: (value: string) => void;
  options: CrystalRadioOption[];
}

export function CrystalRadioGroup({
  legend,
  value,
  onChange,
  options,
}: CrystalRadioGroupProps) {
  const groupName = useId();
  return (
    <fieldset className="crystal-fieldset">
      <legend>{legend}</legend>
      {options.map((opt) => (
        <label key={opt.value} className="crystal-radio-row">
          <input
            type="radio"
            name={groupName}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="crystal-radio-input"
          />
          <span>{opt.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

export interface CrystalSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export function CrystalSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}: CrystalSliderProps) {
  const id = useId();
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className="crystal-field">
      <div className="crystal-slider-header">
        <label className="crystal-field__label" htmlFor={id}>
          {label}
        </label>
        <output htmlFor={id} className="tabular-mono" style={{ fontSize: '0.84rem', color: 'var(--accent-ice)' }}>
          {value}
          {unit}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="crystal-slider-input"
        style={{ '--slider-pct': `${pct}%` } as React.CSSProperties}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
