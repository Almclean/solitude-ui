import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { CrystalButton } from './CrystalButton';

export interface CrystalDialogProps {
  open: boolean;
  onClose: (returnValue: string) => void;
  title: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmVariant?: 'solar' | 'phantom' | 'crystal';
  children: ReactNode;
}

export function CrystalDialog({
  open,
  onClose,
  title,
  confirmLabel = 'Confirm Protocol',
  cancelLabel = 'Stand Down',
  confirmVariant = 'solar',
  children,
}: CrystalDialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close('');
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      const rv = dialog.returnValue;
      dialog.returnValue = '';
      onClose(rv);
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  // Progressive fallback for browsers lacking <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (dialog.open && pressedOutside && isOutside(e)) {
        dialog.close('');
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="crystal-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="crystal-dialog__head">
        <h1 id={titleId} className="crystal-dialog__title">
          {title}
        </h1>
        <form method="dialog">
          <CrystalButton type="submit" value="cancel" variant="ghost" size="sm" aria-label="Close dialog">
            ✕
          </CrystalButton>
        </form>
      </div>

      <div className="crystal-dialog__body">{children}</div>

      <form method="dialog" className="crystal-dialog__actions">
        <CrystalButton type="submit" value="cancel" variant="crystal" autoFocus>
          {cancelLabel}
        </CrystalButton>
        <CrystalButton type="submit" value="confirm" variant={confirmVariant}>
          {confirmLabel}
        </CrystalButton>
      </form>
    </dialog>
  );
}
