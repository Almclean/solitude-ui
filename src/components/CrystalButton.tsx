import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

export type CrystalButtonVariant = 'solar' | 'crystal' | 'obsidian' | 'phantom' | 'ghost';
export type CrystalButtonSize = 'sm' | 'md' | 'lg';

export interface CrystalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: Ref<HTMLButtonElement>;
  variant?: CrystalButtonVariant;
  size?: CrystalButtonSize;
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function CrystalButton({
  ref,
  variant = 'crystal',
  size = 'md',
  loading = false,
  leadingIcon,
  trailingIcon,
  children,
  className = '',
  disabled,
  type = 'button',
  ...rest
}: CrystalButtonProps) {
  const sizeClass = size === 'md' ? '' : `crystal-btn--${size}`;
  const classes = `crystal-btn crystal-btn--${variant} ${sizeClass} ${className}`.trim();

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="crystal-btn__spinner" aria-hidden="true" />
      ) : (
        leadingIcon && <span aria-hidden="true">{leadingIcon}</span>
      )}
      <span>{children}</span>
      {!loading && trailingIcon && <span aria-hidden="true">{trailingIcon}</span>}
    </button>
  );
}
