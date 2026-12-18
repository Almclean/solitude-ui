import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from 'react';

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

export interface CrystalLinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>;
  variant?: CrystalButtonVariant;
  size?: CrystalButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

function getCrystalButtonClasses(
  variant: CrystalButtonVariant,
  size: CrystalButtonSize,
  className: string,
) {
  const sizeClass = size === 'md' ? '' : `crystal-btn--${size}`;
  return `crystal-btn crystal-btn--${variant} ${sizeClass} ${className}`.trim();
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
  const classes = getCrystalButtonClasses(variant, size, className);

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

export function CrystalLinkButton({
  ref,
  variant = 'crystal',
  size = 'md',
  leadingIcon,
  trailingIcon,
  children,
  className = '',
  ...rest
}: CrystalLinkButtonProps) {
  const classes = getCrystalButtonClasses(variant, size, className);

  return (
    <a ref={ref} className={classes} {...rest}>
      {leadingIcon && <span aria-hidden="true">{leadingIcon}</span>}
      <span>{children}</span>
      {trailingIcon && <span aria-hidden="true">{trailingIcon}</span>}
    </a>
  );
}
