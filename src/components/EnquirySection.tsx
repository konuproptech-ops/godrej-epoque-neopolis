import {type FormEvent, useEffect, useRef, useState} from 'react';
import {ArtDecoCorners} from './ArtDecoDetail';
import {Reveal} from './Reveal';

export type EnquiryConfigOption =
  | '3bhk-premium'
  | '3bhk-luxe'
  | '3bhk-grande'
  | '4bhk-grande';
export type EnquiryInterestOption = 'details' | 'floorplan' | 'sitevisit';

export const CONFIG_LABELS: Record<EnquiryConfigOption, string> = {
  '3bhk-premium': '3 BHK Premium',
  '3bhk-luxe': '3 BHK Luxe',
  '3bhk-grande': '3 BHK Grande',
  '4bhk-grande': '4 BHK Grande',
};

interface EnquirySectionProps {
  presetConfig: EnquiryConfigOption;
  presetInterest: EnquiryInterestOption;
  presetNonce: number;
  onSubmitted?: () => void;
}

export function EnquirySection({
  presetConfig,
  presetInterest,
  presetNonce,
  onSubmitted,
}: EnquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [config, setConfig] = useState<EnquiryConfigOption>(presetConfig);
  const [interest, setInterest] = useState<EnquiryInterestOption>(presetInterest);
  const [consent, setConsent] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [deskHint, setDeskHint] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (presetNonce > 0) {
      setConfig(presetConfig);
      setInterest(presetInterest);
      setSubmittedSummary(null);
      setErrorMessage(null);
      nameInputRef.current?.focus({preventScroll: true});
    }
  }, [presetConfig, presetInterest, presetNonce]);

  function handleQuickAction(nextInterest: EnquiryInterestOption, hint: string) {
    setInterest(nextInterest);
    setDeskHint(hint);
    setSubmittedSummary(null);
    setErrorMessage(null);
    nameInputRef.current?.focus({preventScroll: true});
  }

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
    setDeskHint(null);
    setFullName('');
    setMobile('');
    setEmail('');
    onSubmitted?.();
  }

  return (
    <section
      id="enquire"
      className="py-14 sm:py-16 lg:py-section-lg surface-espresso-deco text-[#F5EAD5] border-t border-[#C79F52]/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <Reveal className="lg:col-span-5">
          <div className="flex flex-col gap-gutter-md sm:gap-gutter-lg">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#E2BF73] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg text-[#E2BF73] uppercase tracking-[0.2em]">
                Private Client Desk
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#FBF3E4] text-balance">
              Your new home in Neopolis starts here.
            </h2>
            <p className="font-body text-body-md text-[#DFC8A6] text-pretty">
              Request pricing, download 3 &amp; 4 BHK floor plans, or book a private site visit at
              Godrej Epoque, Kokapet, Hyderabad.
            </p>

            <div className="flex flex-col gap-1 sm:gap-gutter-xs pt-1 sm:pt-gutter-sm">
              <a
                href="tel:+919100505070"
                className="min-h-[44px] py-2 inline-flex items-center gap-gutter-sm font-label text-label-lg text-[#E2BF73] uppercase tracking-widest hover:text-[#FBF3E4] hover:translate-x-0.5 transition-all duration-200 text-left"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>Call Now · 9100505070</span>
              </a>
              <a
                href="https://wa.me/919100505070?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20Godrej%20Epoque%20at%20Neopolis%2C%20Kokapet."
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] py-2 inline-flex items-center gap-gutter-sm font-label text-label-lg text-[#E2BF73] uppercase tracking-widest hover:text-[#FBF3E4] hover:translate-x-0.5 transition-all duration-200 text-left"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp · 9100505070</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  handleQuickAction(
                    'details',
                    'Selected: Digital Brochure & Project Details. Complete the desk form to receive the official brochure.'
                  )
                }
                className="min-h-[44px] py-2 inline-flex items-center gap-gutter-sm font-label text-label-lg text-[#E2BF73] uppercase tracking-widest hover:text-[#FBF3E4] hover:translate-x-0.5 transition-all duration-200 text-left cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  description
                </span>
                <span>Download Brochure</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  handleQuickAction(
                    'sitevisit',
                    'Selected: Private Site Visit at Neopolis, Kokapet. Share your preferred contact details to schedule a tour.'
                  )
                }
                className="min-h-[44px] py-2 inline-flex items-center gap-gutter-sm font-label text-label-lg text-[#E2BF73] uppercase tracking-widest hover:text-[#FBF3E4] hover:translate-x-0.5 transition-all duration-200 text-left cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_today
                </span>
                <span>Schedule a Site Visit</span>
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delayMs={100}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative plaque-brushed-bronze p-5 sm:p-gutter-lg lg:p-gutter-xl rounded-sm border border-[#C79F52]/40 flex flex-col gap-gutter-md sm:gap-gutter-lg"
          >
          <ArtDecoCorners tone="gold" />
          {deskHint && (
            <div className="border border-[#C79F52]/50 bg-[#140D09] px-gutter-md py-3 rounded-sm font-body text-body-md text-[#F5EAD5]">
              {deskHint}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-[#E2BF73] uppercase tracking-widest">
                Full Name
              </span>
              <input
                ref={nameInputRef}
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your name"
                className="w-full min-h-[48px] bg-[#120B07] border border-[#C79F52]/40 rounded-sm px-gutter-md py-3 text-[16px] lg:text-body-md text-[#FBF3E4] placeholder:text-[#A48D72] focus:border-[#E2BF73] focus:ring-0 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-[#E2BF73] uppercase tracking-widest">
                Mobile Number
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
                placeholder="Enter 10-digit mobile number"
                className="w-full min-h-[48px] bg-[#120B07] border border-[#C79F52]/40 rounded-sm px-gutter-md py-3 text-[16px] lg:text-body-md text-[#FBF3E4] placeholder:text-[#A48D72] focus:border-[#E2BF73] focus:ring-0 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-[#E2BF73] uppercase tracking-widest">
                Email Address
              </span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-title-md text-[#C79F52] absolute left-3.5 pointer-events-none"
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
                  className="w-full min-h-[48px] bg-[#120B07] border border-[#C79F52]/40 rounded-sm pl-11 pr-gutter-md py-3 text-[16px] lg:text-body-md text-[#FBF3E4] placeholder:text-[#A48D72] focus:border-[#E2BF73] focus:ring-0 focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-[#E2BF73] uppercase tracking-widest">
                Preferred Configuration
              </span>
              <select
                value={config}
                onChange={(e) => setConfig(e.target.value as EnquiryConfigOption)}
                className="w-full min-h-[48px] bg-[#120B07] border border-[#C79F52]/40 rounded-sm px-gutter-md py-3 text-[16px] lg:text-body-md text-[#FBF3E4] focus:border-[#E2BF73] focus:ring-0 focus:outline-none"
              >
                <option value="3bhk-premium">3 BHK Premium</option>
                <option value="3bhk-luxe">3 BHK Luxe</option>
                <option value="3bhk-grande">3 BHK Grande</option>
                <option value="4bhk-grande">4 BHK Grande</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-[#E2BF73] uppercase tracking-widest">
                Interested In
              </span>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value as EnquiryInterestOption)}
                className="w-full min-h-[48px] bg-[#120B07] border border-[#C79F52]/40 rounded-sm px-gutter-md py-3 text-[16px] lg:text-body-md text-[#FBF3E4] focus:border-[#E2BF73] focus:ring-0 focus:outline-none"
              >
                <option value="details">Project Details</option>
                <option value="floorplan">Floor Plan</option>
                <option value="sitevisit">Site Visit</option>
              </select>
            </label>
          </div>

          <label className="flex items-start gap-gutter-sm py-1 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="w-5 h-5 mt-0.5 shrink-0 rounded-sm border-[#C79F52]/50 bg-[#120B07] text-[#E2BF73] focus:ring-[#E2BF73] accent-[#E2BF73]"
            />
            <span className="font-body text-[14px] sm:text-body-md text-[#DFC8A6]">
              I authorise Konu Proptech and its representatives to contact me via phone, email, or
              WhatsApp regarding Godrej Epoque (Telangana RERA Reg. No.: P02400011291).
            </span>
          </label>

          <p className="font-mono text-[11px] uppercase tracking-wider text-[#C8B292] border-t border-[#C79F52]/20 pt-2.5">
            Marketing Partner: Konu Proptech · Telangana RERA Reg. No.: P02400011291
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-gutter-md pt-gutter-xs">
            <div className="flex-1 min-w-[220px]" aria-live="polite">
              {errorMessage && (
                <span className="font-body text-body-md text-error">{errorMessage}</span>
              )}
              {submittedSummary && (
                <span className="font-body text-body-md text-[#E2BF73]">{submittedSummary}</span>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto sm:ml-auto min-h-[48px] inline-flex items-center justify-center whitespace-nowrap shrink-0 btn-antique-gold text-[#140D08] px-gutter-xl py-3.5 rounded-sm uppercase tracking-widest transition-transform duration-state-change hover:-translate-y-px active:scale-[0.99] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="font-label text-label-lg font-semibold">Request a Call Back</span>
            </button>
          </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
