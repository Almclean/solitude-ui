import type { ReactNode } from 'react';

export type CrystalAlertTone = 'info' | 'optimal' | 'warning' | 'critical';

export interface CrystalAlertProps {
  tone?: CrystalAlertTone;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}

function AlertIcon({ tone }: { tone: CrystalAlertTone }) {
  if (tone === 'optimal') {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
        <polygon points="10,2 18,10 10,18 2,10" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M6.5 10.2 L9 12.6 L13.8 7.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
      </svg>
    );
  }
  if (tone === 'warning' || tone === 'critical') {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
        <polygon points="10,2.5 18,16.5 2,16.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <line x1="10" y1="7.5" x2="10" y2="12" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="10" cy="14.3" r="1" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <polygon points="10,2 17,6 17,14 10,18 3,14 3,6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <line x1="10" y1="9" x2="10" y2="14" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="10" cy="6.2" r="1" fill="currentColor" />
    </svg>
  );
}

export function CrystalAlert({
  tone = 'info',
  title,
  children,
  action,
  className = '',
}: CrystalAlertProps) {
  const toneClass = tone === 'info' ? '' : `crystal-alert--${tone}`;
  return (
    <div
      className={`crystal-alert ${toneClass} ${className}`.trim()}
      role={tone === 'critical' ? 'alert' : 'status'}
    >
      <span className="crystal-alert__icon">
        <AlertIcon tone={tone} />
      </span>
      <div>
        <div className="crystal-alert__title">{title}</div>
        {children && <div className="crystal-alert__desc">{children}</div>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
