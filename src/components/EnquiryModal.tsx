import {X} from 'lucide-react';
import {useCallback, useEffect, useRef} from 'react';
import type {LeadFormInput, PreferredConfigOption} from '../lib/submitLead';
import {track} from '../lib/track';
import {LeadEnquiryForm} from './LeadEnquiryForm';

interface EnquiryModalProps {
  isOpen: boolean;
  presetBhk: PreferredConfigOption;
  presetNonce: number;
  sourceCta?: string;
  onUnlock?: (lead: LeadFormInput) => void;
  onClose: () => void;
}

export function EnquiryModal({
  isOpen,
  presetBhk,
  presetNonce,
  sourceCta,
  onUnlock,
  onClose,
}: EnquiryModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleDismiss = useCallback(
    (method: 'close_button' | 'backdrop' | 'escape') => {
      track('modal_dismiss', {
        cta_id: 'modal_close',
        dismiss_method: method,
        trigger_source: sourceCta || 'direct',
      });
      onClose();
    },
    [onClose, sourceCta]
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 30);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleDismiss('escape');
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousActive?.focus?.();
    };
  }, [isOpen, handleDismiss]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0B0A09]/85 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleDismiss('backdrop');
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Enquire for Price and Floor Plans"
        className="w-full max-w-[360px] sm:max-w-[390px] max-h-[90dvh] overflow-y-auto bg-[#FAF6EE] relative rounded-none shadow-2xl"
      >
        <button
          type="button"
          data-cta="modal_close"
          onClick={() => handleDismiss('close_button')}
          aria-label="Close enquiry dialog"
          className="absolute top-1.5 right-2 z-10 inline-flex items-center justify-center w-8 h-8 text-[#D7CCB8] hover:text-white hover:bg-white/10 transition-colors rounded-none cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <LeadEnquiryForm
          variant="modal"
          presetBhk={presetBhk}
          presetNonce={presetNonce}
          sourceCta={sourceCta}
          inputRef={nameInputRef}
          onSuccess={onUnlock}
        />
      </div>
    </div>
  );
}
