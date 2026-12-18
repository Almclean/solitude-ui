import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { CrystalButton } from './CrystalButton';
import type { CrystalButtonVariant } from './CrystalButton';

export interface CrystalPopoverProps {
  triggerLabel: string;
  triggerVariant?: CrystalButtonVariant;
  title?: string;
  children: ReactNode;
}

export function CrystalPopover({
  triggerLabel,
  triggerVariant = 'crystal',
  title,
  children,
}: CrystalPopoverProps) {
  const popoverId = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  // Progressive positioning fallback when CSS Anchor Positioning is unavailable
  useEffect(() => {
    const popoverEl = popoverRef.current;
    const triggerEl = triggerRef.current;
    if (!popoverEl || !triggerEl) return;

    const onBeforeToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      if (toggleEvent.newState !== 'open') return;
      if (typeof CSS !== 'undefined' && CSS.supports('position-area: block-end')) {
        return;
      }
      const rect = triggerEl.getBoundingClientRect();
      popoverEl.style.position = 'fixed';
      popoverEl.style.margin = '0';
      popoverEl.style.top = `${Math.min(window.innerHeight - 160, rect.bottom + 8)}px`;
      popoverEl.style.left = `${Math.max(12, Math.min(window.innerWidth - 360, rect.left))}px`;
    };

    popoverEl.addEventListener('beforetoggle', onBeforeToggle);
    return () => popoverEl.removeEventListener('beforetoggle', onBeforeToggle);
  }, []);

  return (
    <div style={{ display: 'inline-block' }}>
      <CrystalButton
        ref={triggerRef}
        variant={triggerVariant}
        {...({ popoverTarget: popoverId } as Record<string, string>)}
      >
        {triggerLabel}
      </CrystalButton>
      <div
        ref={popoverRef}
        id={popoverId}
        className="crystal-popover"
        {...({ popover: 'auto' } as Record<string, string>)}
      >
        {title && (
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent-ice)' }}>
            {title}
          </div>
        )}
        <div>{children}</div>
      </div>
    </div>
  );
}
