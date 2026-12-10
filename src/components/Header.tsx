import {Phone} from 'lucide-react';
import {CONFIG} from '../data';
import {track} from '../lib/track';

interface HeaderProps {
  onOpenEnquiry: (ctaId: string) => void;
}

const NAV_LINKS = [
  {label: 'Residences', href: '#residences', ctaId: 'nav_residences'},
  {label: 'Clubhouse', href: '#clubhouse', ctaId: 'nav_clubhouse'},
  {label: 'Gallery', href: '#gallery', ctaId: 'nav_gallery'},
  {label: 'Location', href: '#location', ctaId: 'nav_location'},
] as const;

export function Header({onOpenEnquiry}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0A09]/95 backdrop-blur-sm border-b border-[#B69156]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <a
            href="#hero"
            data-cta="header_logo"
            onClick={() => track('cta_click', {cta_id: 'header_logo', location: 'header'})}
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#EFE2C8]"
            aria-label="Godrej Epoque — Home"
          >
            <img
              src={CONFIG.brandLogos.epoque}
              alt="Godrej Epoque"
              width={116}
              height={60}
              decoding="sync"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          <span className="h-6 w-px bg-[#B69156]/30 shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-2 min-w-0">
            <img
              src={CONFIG.brandLogos.konu}
              alt="KONU Proptech"
              width={24}
              height={24}
              decoding="sync"
              className="h-6 w-6 object-contain shrink-0"
            />
            <div className="flex flex-col leading-[1.1] text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#D7CCB8] shrink-0">
              <span>Marketing</span>
              <span>Partner</span>
            </div>
          </div>
        </div>

        {/* Section redirect links for quick desktop navigation */}
        <nav aria-label="Page sections" className="hidden lg:flex items-center gap-5 shrink-0">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cta={item.ctaId}
              onClick={() => track('cta_click', {cta_id: item.ctaId})}
              className="text-xs uppercase tracking-[0.14em] text-[#D7CCB8] hover:text-[#EFE2C8] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="hidden xl:inline text-[11px] text-[#B5AA96] whitespace-nowrap tabular-nums">
            Project TGRERA {CONFIG.reraNumber} · {CONFIG.reraWebsiteLabel}
          </span>

          <a
            href={CONFIG.contactPhoneHref}
            data-cta="header_call"
            onClick={() => track('call_click', {cta_id: 'header_call'})}
            aria-label={`Call ${CONFIG.contactPhone}`}
            className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-2.5 sm:px-3 border border-[#B69156]/45 text-white hover:border-[#EFE2C8] transition-colors rounded-none"
          >
            <Phone className="w-4 h-4 text-[#EFE2C8]" aria-hidden="true" />
            <span className="hidden md:inline text-xs font-medium tabular-nums">
              {CONFIG.contactPhone}
            </span>
          </a>

          <button
            type="button"
            data-cta="header_get_price"
            onClick={() => {
              track('cta_click', {cta_id: 'header_get_price'});
              onOpenEnquiry('header_get_price');
            }}
            className="btn-champagne inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 text-xs uppercase tracking-[0.14em] font-medium transition-colors rounded-none cursor-pointer whitespace-nowrap"
          >
            Get Price
          </button>
        </div>
      </div>
    </header>
  );
}
