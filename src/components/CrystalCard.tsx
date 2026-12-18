import type { HTMLAttributes, ReactNode } from 'react';
import { KryptonianGlyphString } from './KryptonianGlyph';

export type CrystalCardVariant = 'monolith' | 'sunstone' | 'obsidian' | 'recessed';

export interface CrystalCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  variant?: CrystalCardVariant;
  eyebrow?: string;
  title?: ReactNode;
  kryptonianLabel?: string;
  headerAction?: ReactNode;
  footer?: ReactNode;
  as?: 'section' | 'article' | 'div';
  headingAs?: 'h2' | 'h3' | 'h4';
}

export function CrystalCard({
  variant = 'monolith',
  eyebrow,
  title,
  kryptonianLabel,
  headerAction,
  footer,
  as: Tag = 'article',
  headingAs: HeadingTag = 'h3',
  className = '',
  children,
  ...rest
}: CrystalCardProps) {
  const variantClass = variant === 'monolith' ? '' : `crystal-card--${variant}`;
  const hasHeader = Boolean(eyebrow || title || headerAction || kryptonianLabel);

  return (
    <Tag className={`crystal-card ${variantClass} ${className}`.trim()} {...rest}>
      {hasHeader && (
        <header className="crystal-card__header">
          <div className="crystal-card__titles">
            {eyebrow && <span className="crystal-card__eyebrow">{eyebrow}</span>}
            {title && <HeadingTag className="crystal-card__title">{title}</HeadingTag>}
            {kryptonianLabel && (
              <KryptonianGlyphString text={kryptonianLabel} size={13} />
            )}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </header>
      )}
      <div className="crystal-card__body">{children}</div>
      {footer && <footer className="crystal-card__footer">{footer}</footer>}
    </Tag>
  );
}
