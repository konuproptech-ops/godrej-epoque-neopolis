import {X} from 'lucide-react';
import {useEffect, useRef} from 'react';
import type {CampaignImage} from '../data';

interface PlanZoomModalProps {
  plan: {image: CampaignImage; title: string} | null;
  onClose: () => void;
}

export function PlanZoomModal({plan, onClose}: PlanZoomModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!plan) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [plan, onClose]);

  if (!plan) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0E0D0C]/90"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${plan.title} floor plan view`}
        className="w-full max-w-5xl max-h-[92dvh] flex flex-col bg-[#141210] border border-[#B69156]/40 rounded-none"
      >
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[#B69156]/25">
          <div>
            <p className="font-display text-xl sm:text-2xl text-[#E9E2D3]">{plan.title}</p>
            <p className="text-xs text-[#B3AA99]">{plan.image.caption}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close zoomed plan"
            className="inline-flex items-center justify-center w-11 h-11 text-[#F2EBD9] border border-[#B69156]/35 hover:border-[#EFE2C8] rounded-none cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-3 sm:p-6 bg-white overflow-auto flex-1 flex items-center justify-center">
          <img
            src={plan.image.src}
            alt={plan.image.alt}
            className="max-w-full max-h-[75dvh] w-auto h-auto object-contain block"
          />
        </div>
      </div>
    </div>
  );
}
