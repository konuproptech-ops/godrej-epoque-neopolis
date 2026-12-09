import {type FormEvent, useEffect, useRef, useState} from 'react';
import {
  CONFIG_LABELS,
  type EnquiryConfigOption,
  type EnquiryInterestOption,
} from './EnquirySection';

interface EnquiryPopupModalProps {
  isOpen: boolean;
  defaultConfig: EnquiryConfigOption;
  defaultInterest: EnquiryInterestOption;
  onClose: () => void;
  onSubmitted: () => void;
}

export function EnquiryPopupModal({
  isOpen,
  defaultConfig,
  defaultInterest,
  onClose,
  onSubmitted,
}: EnquiryPopupModalProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [config, setConfig] = useState<EnquiryConfigOption>(defaultConfig);
  const [interest, setInterest] = useState<EnquiryInterestOption>(defaultInterest);
  const [consent, setConsent] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    setConfig(defaultConfig);
    setInterest(defaultInterest);
    setErrorMessage(null);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, defaultConfig, defaultInterest, onClose]);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const digitsOnly = mobile.replace(/\D/g, '');
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!/^\d{10}$/.test(digitsOnly)) {
      setErrorMessage('Please enter an exact 10-digit mobile number (digits only).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setErrorMessage('Please authorise Konu Proptech before submitting your request.');
      return;
    }

    const configLabel = CONFIG_LABELS[config];
    setSubmittedSummary(
      `Thank you, ${trimmedName}. Our Konu Proptech Private Client Desk advisor will contact you shortly regarding ${configLabel}.`
    );
    setFullName('');
    setMobile('');
    setEmail('');
    onSubmitted();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0A09]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-enquiry-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[94dvh] overflow-y-auto overscroll-contain bg-[#FAF7F2] text-[#1C1612] border border-[#E2D9CB] rounded-md p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.58)] animate-panel-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Minimal Modal Header */}
        <div className="flex items-start justify-between gap-2.5 border-b border-[#E5DDD0] pb-2.5 sm:pb-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <img
              src="/assets/aistudio/konu-logo-transparent.webp"
              alt="Konu Proptech — Marketing Partner"
              width={28}
              height={28}
              className="h-6 w-6 sm:h-7 sm:w-7 object-contain shrink-0"
            />
            <span className="h-7 w-px bg-[#D8CEC0] shrink-0" aria-hidden="true" />
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-label text-[10px] sm:text-label-md text-[#8C6432] uppercase tracking-[0.14em] truncate">
                Marketing Partner · RERA: P02400011291
              </span>
              <h3
                id="popup-enquiry-title"
                className="font-headline text-[20px] sm:text-headline-md text-[#1C1612] leading-tight"
              >
                Get Floor Plans &amp; Priority Pricing
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry popup"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EFE9DF] hover:bg-[#E4DACB] text-[#1C1612] cursor-pointer shrink-0 transition-colors"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Compact Popup Enquiry Form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5 sm:gap-3.5">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[10px] sm:text-[11px] font-semibold text-[#5C4A3B] uppercase tracking-[0.12em]">
                Full Name
              </span>
              <input
                ref={nameInputRef}
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className="w-full h-[42px] sm:h-[44px] bg-white border border-[#D8CEC0] rounded-sm px-3 py-2 text-[16px] lg:text-body-md text-[#1C1612] placeholder:text-[#9A8C7D] focus:border-[#1C1612] focus:ring-1 focus:ring-[#1C1612]/15 focus:outline-none transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[10px] sm:text-[11px] font-semibold text-[#5C4A3B] uppercase tracking-[0.12em]">
                Mobile (10 Digits)
              </span>
              <input
                type="tel"
                autoComplete="tel-national"
                required
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="10-digit number"
                className="w-full h-[42px] sm:h-[44px] bg-white border border-[#D8CEC0] rounded-sm px-3 py-2 text-[16px] lg:text-body-md text-[#1C1612] placeholder:text-[#9A8C7D] focus:border-[#1C1612] focus:ring-1 focus:ring-[#1C1612]/15 focus:outline-none transition-colors"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-[10px] sm:text-[11px] font-semibold text-[#5C4A3B] uppercase tracking-[0.12em]">
              Email Address
            </span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px] text-[#8C6432] absolute left-3 pointer-events-none"
              >
                mail
              </span>
              <input
                type="email"
                autoComplete="email"
                required
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full h-[42px] sm:h-[44px] bg-white border border-[#D8CEC0] rounded-sm pl-10 pr-3 py-2 text-[16px] lg:text-body-md text-[#1C1612] placeholder:text-[#9A8C7D] focus:border-[#1C1612] focus:ring-1 focus:ring-[#1C1612]/15 focus:outline-none transition-colors"
              />
            </div>
          </label>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[10px] sm:text-[11px] font-semibold text-[#5C4A3B] uppercase tracking-[0.12em]">
                Configuration
              </span>
              <select
                value={config}
                onChange={(e) => setConfig(e.target.value as EnquiryConfigOption)}
                className="w-full h-[42px] sm:h-[44px] bg-white border border-[#D8CEC0] rounded-sm px-2.5 sm:px-3 py-2 text-[16px] lg:text-body-md text-[#1C1612] focus:border-[#1C1612] focus:ring-1 focus:ring-[#1C1612]/15 focus:outline-none transition-colors"
              >
                <option value="3bhk-premium">3 BHK Premium</option>
                <option value="3bhk-luxe">3 BHK Luxe</option>
                <option value="3bhk-grande">3 BHK Grande</option>
                <option value="4bhk-grande">4 BHK Grande</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[10px] sm:text-[11px] font-semibold text-[#5C4A3B] uppercase tracking-[0.12em]">
                Interested In
              </span>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value as EnquiryInterestOption)}
                className="w-full h-[42px] sm:h-[44px] bg-white border border-[#D8CEC0] rounded-sm px-2.5 sm:px-3 py-2 text-[16px] lg:text-body-md text-[#1C1612] focus:border-[#1C1612] focus:ring-1 focus:ring-[#1C1612]/15 focus:outline-none transition-colors"
              >
                <option value="details">Project Details</option>
                <option value="floorplan">Floor Plan</option>
                <option value="sitevisit">Site Visit</option>
              </select>
            </label>
          </div>

          <label className="flex items-start gap-2 pt-0.5 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0 rounded-sm border-[#C8BCAA] bg-white text-[#1C1612] focus:ring-[#1C1612] accent-[#1C1612]"
            />
            <span className="font-body text-[11.5px] sm:text-[13px] leading-snug text-[#4A3C31]">
              I authorise Konu Proptech and its representatives to contact me via phone, email, or
              WhatsApp regarding Godrej Epoque (RERA Reg. No.: P02400011291).
            </span>
          </label>

          {(errorMessage || submittedSummary) && (
            <div aria-live="polite" className="min-h-[18px]">
              {errorMessage && (
                <span className="font-body text-[13px] sm:text-body-md font-medium text-[#B42318]">
                  {errorMessage}
                </span>
              )}
              {submittedSummary && (
                <span className="font-body text-[13px] sm:text-body-md font-medium text-[#1B5E3A]">
                  {submittedSummary}
                </span>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full h-[44px] sm:h-[48px] inline-flex items-center justify-center whitespace-nowrap bg-[#1C1612] hover:bg-[#2F251E] text-[#FAF7F2] px-6 py-2.5 rounded-sm uppercase tracking-[0.16em] transition-colors active:scale-[0.99] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1C1612] shadow-sm"
          >
            <span className="font-label text-label-lg font-semibold">Request a Call Back</span>
          </button>
        </form>
      </div>
    </div>
  );
}
