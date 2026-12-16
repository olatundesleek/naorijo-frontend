'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from './button';

export function useModalFocus(onClose: () => void) {
  const dialogRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  useEffect(() => {
    const element = dialogRef.current;
    if (!element) return;
    const activeElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const focusable = () =>
      Array.from(
        element.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
    focusable()[0]?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const elements = focusable();
      if (!elements.length) {
        event.preventDefault();
        const dialogElement = dialogRef.current;
        if (dialogElement) dialogElement.focus();
        return;
      }
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    element.addEventListener('keydown', handleKeyDown);
    return () => {
      element.removeEventListener('keydown', handleKeyDown);
      activeElement?.focus();
    };
  }, []);
  return dialogRef;
}

export function Dialog({
  title,
  description,
  confirmLabel = 'Continue',
  danger = false,
  onCancel,
  onConfirm,
}: {
  title: string;
  description: string;
  confirmLabel?: string;
  danger?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const dialogRef = useModalFocus(onCancel);
  return (
    <div
      className='fixed inset-0 z-100 grid place-items-center bg-dialog-overlay p-4 backdrop-blur-[5px]'
      role='presentation'
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <section
        ref={dialogRef}
        className='relative w-[min(100%,27rem)] max-h-[min(90vh,52rem)] overflow-auto rounded-[1.15rem] border border-dialog-border bg-surface p-[1.7rem] shadow-dialog animate-[material-in_.2s_ease-out] motion-reduce:animate-none contrast-more:border-field-border-contrast'
        role='dialog'
        aria-modal='true'
        aria-labelledby='dialog-title'
        aria-describedby='dialog-description'
        tabIndex={-1}
      >
        <button
          className='absolute top-[.8rem] right-[.9rem] grid size-8 place-items-center rounded-full border-0 bg-dialog-close p-0 text-[1.2rem] text-dialog-close-foreground'
          onClick={onCancel}
          aria-label='Close dialog'
        >
          ×
        </button>
        <p className='mt-0 mb-[.65rem] text-[.68rem] leading-[1.4] font-bold tracking-[.14em] text-eyebrow'>
          Please confirm
        </p>
        <h2
          className='mt-1 mb-[.6rem] font-[Manrope,sans-serif] text-[1.45rem] leading-[1.2] font-bold tracking-[-.04em]'
          id='dialog-title'
        >
          {title}
        </h2>
        <p
          className='my-0 text-[.87rem] leading-[1.65] text-foreground-muted'
          id='dialog-description'
        >
          {description}
        </p>
        <div className='mt-[1.2rem] flex justify-end gap-[.6rem]'>
          <Button variant='secondary' onClick={onCancel}>
            Cancel
          </Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}

export function useConfirmation() {
  const [pending, setPending] = useState<null | {
    title: string;
    description: string;
    label: string;
    danger: boolean;
    action: () => void;
  }>(null);
  const confirm = (input: {
    title: string;
    description: string;
    label?: string;
    danger?: boolean;
    action: () => void;
  }) =>
    setPending({
      title: input.title,
      description: input.description,
      label: input.label || 'Continue',
      danger: Boolean(input.danger),
      action: input.action,
    });
  const dialog = pending ? (
    <Dialog
      title={pending.title}
      description={pending.description}
      confirmLabel={pending.label}
      danger={pending.danger}
      onCancel={() => setPending(null)}
      onConfirm={() => {
        const action = pending.action;
        setPending(null);
        action();
      }}
    />
  ) : null;
  return { confirm, dialog };
}
