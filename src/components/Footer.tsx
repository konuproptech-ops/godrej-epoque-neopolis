import {ArtDecoDivider} from './ArtDecoDetail';
import {handleSectionNavClick} from '../utils/scrollToSection';

interface FooterProps {
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
}

export function Footer({onOpenLegalModal}: FooterProps) {
  return (
    <footer className="bg-[#080706] border-t border-[#C79F52]/30 pt-12 pb-24 lg:py-section-sm text-[#F5EAD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl pb-gutter-md">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-[#C79F52] uppercase tracking-[0.22em]">
              Godrej Properties
            </span>
            <span className="font-headline text-headline-md text-[#FBF3E4]">Godrej Epoque</span>
            <span className="font-body text-body-md text-[#DFC8A6]">
              Neopolis, Kokapet, Hyderabad, Telangana
            </span>
            <span className="font-mono text-mono-md text-[#E2BF73] tabular-nums">
              Telangana RERA Reg. No.: P02400011291
            </span>
            <div className="pt-3 mt-1 border-t border-[#C79F52]/20 flex items-center gap-2.5">
              <img
                src="/assets/aistudio/konu-logo-transparent.webp"
                alt="Konu Proptech — Marketing Partner"
                width={28}
                height={28}
                className="h-6 w-6 sm:h-7 sm:w-7 object-contain shrink-0"
              />
              <div className="flex flex-col leading-none">
                <span className="font-label text-[9px] leading-[1.2] text-[#E2BF73] font-semibold uppercase tracking-[0.12em]">
                  Marketing
                </span>
                <span className="font-label text-[9px] leading-[1.2] text-[#E2BF73] font-semibold uppercase tracking-[0.12em]">
                  Partner
                </span>
              </div>
              <span className="h-6 w-px bg-[#C79F52]/30 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md text-[#FBF3E4] uppercase tracking-wider">
                Konu Proptech
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#C79F52] uppercase tracking-[0.22em]">
              Explore
            </span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-body text-body-md text-[#DFC8A6]">
              <a
                href="#overview"
                onClick={(e) => handleSectionNavClick(e, '#overview')}
                className="min-h-[40px] inline-flex items-center hover:text-[#E2BF73] transition-colors"
              >
                Overview
              </a>
              <a
                href="#residences"
                onClick={(e) => handleSectionNavClick(e, '#residences')}
                className="min-h-[40px] inline-flex items-center hover:text-[#E2BF73] transition-colors"
              >
                Residences
              </a>
              <a
                href="#clubhouse"
                onClick={(e) => handleSectionNavClick(e, '#clubhouse')}
                className="min-h-[40px] inline-flex items-center hover:text-[#E2BF73] transition-colors"
              >
                The Grand Prism
              </a>
              <a
                href="#amenities"
                onClick={(e) => handleSectionNavClick(e, '#amenities')}
                className="min-h-[40px] inline-flex items-center hover:text-[#E2BF73] transition-colors"
              >
                Amenities
              </a>
              <a
                href="#location"
                onClick={(e) => handleSectionNavClick(e, '#location')}
                className="min-h-[40px] inline-flex items-center hover:text-[#E2BF73] transition-colors"
              >
                Location
              </a>
              <a
                href="#gallery"
                onClick={(e) => handleSectionNavClick(e, '#gallery')}
                className="min-h-[40px] inline-flex items-center hover:text-[#E2BF73] transition-colors"
              >
                Gallery
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-xs sm:gap-gutter-sm">
            <span className="font-label text-label-md text-[#C79F52] uppercase tracking-[0.22em]">
              Connect
            </span>
            <a
              href="tel:+919100505070"
              className="min-h-[44px] inline-flex items-center gap-2 font-body text-body-md text-[#E2BF73] hover:text-[#FBF3E4] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                call
              </span>
              <span>Call: 9100505070</span>
            </a>
            <a
              href="https://wa.me/919100505070?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20Godrej%20Epoque%20at%20Neopolis%2C%20Kokapet."
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 font-body text-body-md text-[#E2BF73] hover:text-[#FBF3E4] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp: 9100505070</span>
            </a>
            <a
              href="#enquire"
              onClick={(e) => handleSectionNavClick(e, '#enquire')}
              className="min-h-[44px] inline-flex items-center font-body text-body-md text-[#DFC8A6] hover:text-[#E2BF73] transition-colors"
            >
              Request a Call Back
            </a>
            <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-md text-[#F5EAD5] uppercase pt-gutter-xs">
              <button
                type="button"
                onClick={() => onOpenLegalModal('privacy')}
                className="min-h-[40px] inline-flex items-center hover:text-[#E2BF73] cursor-pointer uppercase tracking-widest"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('terms')}
                className="min-h-[40px] inline-flex items-center hover:text-[#E2BF73] cursor-pointer uppercase tracking-widest"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>

        <ArtDecoDivider tone="gold" />

        <p className="font-body text-body-md text-[#C8B292] max-w-5xl">
          Disclaimer: Godrej Epoque is registered under Telangana RERA (Reg. No. P02400011291).
          Architectural renders, specifications, and amenities are subject to terms of the Agreement
          for Sale and statutory approvals.
        </p>
      </div>
    </footer>
  );
}
