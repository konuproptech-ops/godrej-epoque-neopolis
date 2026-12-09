import {useState} from 'react';
import {handleSectionNavClick} from '../utils/scrollToSection';

const NAV_LINKS = [
  {href: '#overview', label: 'Overview'},
  {href: '#residences', label: 'Residences'},
  {href: '#clubhouse', label: 'The Grand Prism'},
  {href: '#amenities', label: 'Amenities'},
  {href: '#location', label: 'Location'},
  {href: '#gallery', label: 'Gallery'},
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0A09]/95 backdrop-blur-md border-b border-[#C79F52]/30 shadow-[0_10px_28px_-12px_rgba(0,0,0,0.85)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-gutter-md">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <img
              src="/assets/aistudio/konu-logo-transparent.webp"
              alt="Konu Proptech — Marketing Partner"
              width={24}
              height={24}
              decoding="sync"
              className="h-5 w-5 sm:h-6 sm:w-6 object-contain shrink-0"
            />
            <div className="flex flex-col leading-none text-left">
              <span className="font-label text-[7.5px] sm:text-[8.5px] leading-[1.2] text-[#E2BF73] font-semibold uppercase tracking-[0.1em] whitespace-nowrap">
                Marketing
              </span>
              <span className="font-label text-[7.5px] sm:text-[8.5px] leading-[1.2] text-[#E2BF73] font-semibold uppercase tracking-[0.1em] whitespace-nowrap">
                Partner
              </span>
            </div>
          </div>

          <span
            className="h-6 sm:h-7 w-px bg-gradient-to-b from-transparent via-[#C79F52]/55 to-transparent shrink-0"
            aria-hidden="true"
          />

          <a
            href="#hero"
            onClick={(e) => handleSectionNavClick(e, '#hero')}
            aria-label="Godrej Epoque by Godrej Properties — Home"
            className="flex items-center gap-1.5 sm:gap-3 min-w-0 shrink-0"
          >
            <img
              src="/assets/aistudio/godrej-epoque-logo_47063e71.webp"
              alt="Godrej Epoque Neopolis Hyderabad"
              width={134}
              height={70}
              decoding="sync"
              className="h-6 sm:h-8 w-auto object-contain shrink-0"
            />
            <span className="h-5 sm:h-6 w-px bg-[#C79F52]/25 shrink-0" aria-hidden="true" />
            <div className="h-6 sm:h-8 w-[62px] sm:w-[88px] overflow-hidden flex items-center justify-center shrink-0">
              <img
                src="/assets/aistudio/godrej-logo_04e2b82b.webp"
                alt="Godrej Properties"
                width={88}
                height={88}
                decoding="sync"
                className="w-full h-auto scale-[1.12] brightness-0 invert opacity-95"
              />
            </div>
          </a>
        </div>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSectionNavClick(e, link.href)}
              className="relative py-1 font-label text-[11px] text-[#F5EAD5] font-semibold uppercase tracking-[0.14em] hover:text-[#E2BF73] transition-colors duration-state-change whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#E2BF73] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#enquire"
            onClick={(e) => handleSectionNavClick(e, '#enquire')}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 btn-antique-gold border border-[#FFF5DF]/50 text-[#140D08] px-5 py-2 rounded-sm uppercase tracking-widest transition-transform duration-state-change hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className="font-label text-[11px] font-semibold">Enquire Now</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#C79F52]/55 bg-[#18120E] text-[#F5EAD5] hover:border-[#E2BF73] active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#0E0C0A]/98 backdrop-blur-md border-t border-[#C79F52]/30 px-4 sm:px-6 py-3 flex flex-col max-h-[calc(100dvh-56px)] overflow-y-auto"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) =>
                handleSectionNavClick(e, link.href, () => setMobileMenuOpen(false), 60)
              }
              className="min-h-[44px] flex items-center justify-between py-2.5 font-label text-label-md text-[#F5EAD5] font-semibold uppercase tracking-widest hover:text-[#E2BF73] border-b border-[#C79F52]/15"
            >
              <span>{link.label}</span>
              <span className="material-symbols-outlined text-[16px] text-[#C79F52]/75" aria-hidden="true">
                chevron_right
              </span>
            </a>
          ))}
          <a
            href="#enquire"
            onClick={(e) => handleSectionNavClick(e, '#enquire', () => setMobileMenuOpen(false), 60)}
            className="mt-3 mb-1 min-h-[46px] inline-flex items-center justify-center btn-antique-gold text-[#140D08] font-semibold px-gutter-lg py-3 rounded-sm font-label text-label-lg uppercase tracking-widest"
          >
            Enquire Now
          </a>
        </nav>
      )}
    </header>
  );
}
