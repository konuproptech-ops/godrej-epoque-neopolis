import {IMAGES} from '../data/epoqueData';
import {handleSectionNavClick} from '../utils/scrollToSection';
import {SafeImage} from './SafeImage';

const HERO_HIGHLIGHTS = [
  {label: 'Land Parcel', value: '5.02 Acres', mono: true},
  {label: 'Configurations', value: '3 & 4 BHK Residences', mono: false},
  {label: 'Address', value: 'Neopolis, Hyderabad', mono: false},
  {label: 'Telangana RERA', value: 'P02400011291', mono: true},
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[calc(100svh-56px)] lg:h-[calc(100svh-64px)] lg:min-h-[580px] lg:max-h-[820px] flex flex-col justify-between overflow-hidden surface-obsidian-studio"
    >
      {/* Main First-Fold Architectural Stage */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col justify-evenly gap-1 sm:gap-3 lg:gap-0 lg:grid lg:grid-cols-12 lg:items-center overflow-hidden">
        {/* Sweeping Sculptural Copper-Bronze Ribbon & Fine Contour Lines Behind the Building Cut-Out */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMin slice"
          className="pointer-events-none absolute inset-0 w-full h-full z-0 animate-copper-drift"
          fill="none"
        >
          <defs>
            <linearGradient
              id="copper-sweep"
              x1="440"
              y1="10"
              x2="1420"
              y2="460"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#9C4314" stopOpacity="0.58" />
              <stop offset="50%" stopColor="#D67932" stopOpacity="0.76" />
              <stop offset="100%" stopColor="#5C260B" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          {/* Sculpted Gradient Wave Arc */}
          <path
            d="M 460 -40 C 660 270, 940 395, 1460 110 L 1460 195 C 920 455, 620 295, 420 -40 Z"
            fill="url(#copper-sweep)"
            opacity="0.5"
          />

          {/* Fine Parallel Concentric Copper-Gold Contour Lines */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const offset = i * 24;
            return (
              <path
                key={i}
                d={`M ${480 + offset * 0.6} -40 C ${670 + offset * 0.8} ${260 + offset * 0.55}, ${960 + offset * 0.6} ${390 + offset * 0.35}, 1480 ${75 + offset * 0.9}`}
                stroke="#B85B23"
                strokeOpacity={0.36 - i * 0.025}
                strokeWidth="1"
              />
            );
          })}
        </svg>

        {/* Clean Unobstructed Architectural Building Cut-Out (Top on Mobile, Bottom-Right on Desktop) */}
        <div className="order-1 lg:order-2 lg:col-span-7 relative z-10 w-full px-2 sm:px-6 lg:px-0 pt-3 sm:pt-5 lg:pt-0 flex items-end justify-center lg:justify-end overflow-hidden pointer-events-none lg:h-full">
          <div className="relative w-full aspect-[1400/612] max-h-[260px] sm:max-h-[340px] lg:aspect-auto lg:max-h-none lg:h-full flex items-end justify-end">
            <SafeImage
              src={IMAGES.heroBuildingCutout}
              alt="Godrej Epoque luxury 3 & 4 BHK Art Deco residential towers in Neopolis, Kokapet, Hyderabad"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              width={1400}
              height={612}
              className="w-full h-full object-contain object-bottom lg:h-auto lg:max-h-[94%] lg:object-right-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
            />
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#040303] to-transparent"
            />
          </div>
        </div>

        {/* Editorial Typography Column (Breathable Bottom on Mobile, Left on Desktop) */}
        <div className="order-2 lg:order-1 lg:col-span-5 relative z-20 flex flex-col justify-center px-5 sm:px-10 lg:pl-12 xl:pl-20 lg:pr-4 pt-3 pb-6 sm:pt-4 sm:pb-8 lg:py-8">
          <div className="max-w-[520px] flex flex-col gap-3.5 sm:gap-4 lg:gap-5 animate-hero-settle">
            <span className="font-label text-[10px] sm:text-[11px] text-[#E2BF73] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em]">
              Godrej Epoque · Neopolis, Kokapet, Hyderabad
            </span>

            <h1 className="font-display text-[38px] min-[390px]:text-[42px] sm:text-[56px] lg:text-[62px] xl:text-[74px] leading-[0.98] tracking-[-0.02em] text-white">
              A Life Cast{' '}
              <span className="italic font-normal text-[#E2BF73] inline">in Gold.</span>
            </h1>

            <p className="font-body text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.62] lg:leading-[1.68] text-[#D8CFC2] max-w-[44ch] text-pretty">
              Luxury 3 &amp; 4 BHK apartments in Neopolis, Kokapet, Hyderabad—crafted with timeless
              Art Deco design across 5.02 prime acres.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1.5 sm:pt-2">
              <a
                href="#residences"
                onClick={(e) => handleSectionNavClick(e, '#residences')}
                className="inline-flex items-center justify-center min-h-[44px] whitespace-nowrap shrink-0 btn-antique-gold text-[#140D08] px-3 sm:px-6 py-2.5 sm:py-3 rounded-sm uppercase tracking-[0.12em] sm:tracking-widest transition-transform duration-state-change hover:-translate-y-px active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="font-label text-[10.5px] sm:text-[11px] font-semibold">
                  Explore Residences
                </span>
              </a>

              <a
                href="#enquire"
                onClick={(e) => handleSectionNavClick(e, '#enquire')}
                className="inline-flex items-center justify-center min-h-[44px] whitespace-nowrap shrink-0 border border-[#C79F52]/70 bg-[#0B0908]/75 text-[#F5EAD5] px-3 sm:px-6 py-2.5 sm:py-3 rounded-sm uppercase tracking-[0.12em] sm:tracking-widest transition-colors duration-state-change hover:bg-[#C79F52] hover:text-[#140D08] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E2BF73]"
              >
                <span className="font-label text-[10.5px] sm:text-[11px] font-semibold">
                  Enquire Now
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Sleek Bottom Horizontal Highlights Strip */}
      <div className="relative z-20 w-full bg-[#0C0908] border-t border-[#C79F52]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-2.5 lg:py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-y-2 gap-x-4 sm:gap-x-6 items-center">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-0.5 ${
                idx % 2 === 0 ? 'border-r border-[#C79F52]/15 pr-2' : ''
              } ${idx < HERO_HIGHLIGHTS.length - 1 ? 'lg:pr-6 lg:border-r lg:border-[#C79F52]/20' : ''}`}
            >
              <div className="flex items-center gap-1.5">
                <span aria-hidden="true" className="w-1.5 h-1.5 rotate-45 bg-[#E2BF73] shrink-0" />
                <span className="font-label text-[9.5px] sm:text-[10px] text-[#E2BF73] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] truncate">
                  {item.label}
                </span>
              </div>
              <span
                className={`${
                  item.mono
                    ? 'font-mono text-[12px] sm:text-[13px] tabular-nums'
                    : 'font-title text-[12.5px] sm:text-[13.5px]'
                } text-[#FBF3E4] font-medium pl-3 truncate`}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
