import {useState} from 'react';
import {
  IMAGE_CAPTION_MAP,
  LOCATION_CATEGORIES,
  type LocationCategory,
} from '../data';
import {track} from '../lib/track';
import {SectionReveal} from './SectionReveal';

interface LocationGodrejSectionProps {
  onBookVisit: (ctaId: string) => void;
}

export function LocationGodrejSection({onBookVisit}: LocationGodrejSectionProps) {
  const [activeTabId, setActiveTabId] = useState<LocationCategory['id']>('work');
  const activeTab =
    LOCATION_CATEGORIES.find((cat) => cat.id === activeTabId) ?? LOCATION_CATEGORIES[0];

  return (
    <section id="location" className="surface-ink py-14 sm:py-20">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#B69156]">Location</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#F2EBD9]">
            In Neopolis, Kokapet
          </h2>
          <p className="text-base leading-relaxed text-[#B5AA96]">
            Connected to the Outer Ring Road Neopolis Exit, business districts, schools, and
            hospitals across West Hyderabad.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2 border-b border-[#B69156]/25 pb-5"
          role="tablist"
          aria-label="Nearby landmarks by category"
        >
          {LOCATION_CATEGORIES.map((category) => {
            const active = category.id === activeTab.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-cta={`location_tab_${category.id}`}
                onClick={() => {
                  setActiveTabId(category.id);
                  track('cta_click', {cta_id: `location_tab_${category.id}`});
                }}
                className={`min-h-[44px] px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors rounded-none cursor-pointer ${
                  active
                    ? 'btn-champagne border-[#D9BA84] font-medium'
                    : 'bg-[#160F0A]/55 border-[#B69156]/40 text-[#F2EBD9] hover:border-[#EFE2C8]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 border-t border-[#B69156]/25 pt-4">
              {activeTab.items.map((place) => (
                <li
                  key={place.name}
                  className="text-sm leading-snug text-[#F2EBD9] border-b border-[#B69156]/15 pb-2"
                >
                  <span>{place.name}</span>
                  {place.upcoming && (
                    <span className="block text-xs text-[#B5AA96]">Upcoming</span>
                  )}
                </li>
              ))}
            </ul>

            <button
              type="button"
              data-cta="location_commute"
              onClick={() => {
                track('visit_click', {cta_id: 'location_commute'});
                onBookVisit('location_commute');
              }}
              className="btn-champagne w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-none cursor-pointer"
            >
              Book a Site Visit
            </button>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-2">
            <div className="cutout-frame w-full aspect-[16/10] bg-[#151210] border border-[#B69156]/30 relative">
              <svg
                viewBox="0 0 640 400"
                role="img"
                aria-label="Schematic location map of Godrej Epoque in Neopolis, Kokapet"
                className="w-full h-full block"
              >
                <rect width="640" height="400" fill="#151210" />
                <g stroke="#B69156" strokeOpacity="0.09" strokeWidth="1">
                  <line x1="0" y1="100" x2="640" y2="100" />
                  <line x1="0" y1="200" x2="640" y2="200" />
                  <line x1="0" y1="300" x2="640" y2="300" />
                  <line x1="160" y1="0" x2="160" y2="400" />
                  <line x1="320" y1="0" x2="320" y2="400" />
                  <line x1="480" y1="0" x2="480" y2="400" />
                </g>

                <path
                  d="M 40 330 Q 170 250 230 140 T 360 30"
                  fill="none"
                  stroke="#B69156"
                  strokeOpacity="0.48"
                  strokeWidth="3"
                />
                <path
                  d="M 190 215 L 440 215 L 570 115"
                  fill="none"
                  stroke="#EFE2C8"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />
                <path
                  d="M 215 215 L 420 305"
                  fill="none"
                  stroke="#EFE2C8"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />

                <circle cx="205" cy="180" r="5" fill="#B69156" />
                <text x="64" y="168" fill="#B5AA96" fontSize="12" fontFamily="Jost, sans-serif">
                  ORR – Neopolis Exit
                </text>

                <circle cx="240" cy="215" r="14" fill="#EFE2C8" fillOpacity="0.18" />
                <circle cx="240" cy="215" r="7" fill="#EFE2C8" />
                <text x="150" y="254" fill="#F2EBD9" fontSize="16" fontFamily="Forum, Georgia, serif">
                  Godrej Epoque
                </text>
                <text x="150" y="272" fill="#B69156" fontSize="12" fontFamily="Jost, sans-serif">
                  Neopolis · Plot 16
                </text>

                <circle cx="430" cy="215" r="5" fill="#B69156" />
                <text x="360" y="198" fill="#F2EBD9" fontSize="12" fontFamily="Jost, sans-serif">
                  Financial District · Waverock SEZ
                </text>

                <circle cx="545" cy="130" r="5" fill="#B69156" />
                <text x="455" y="106" fill="#F2EBD9" fontSize="12" fontFamily="Jost, sans-serif">
                  HITEC City · Mindspace
                </text>

                <circle cx="420" cy="305" r="5" fill="#B69156" />
                <text x="392" y="330" fill="#F2EBD9" fontSize="12" fontFamily="Jost, sans-serif">
                  Gachibowli · ISB
                </text>

                <text x="305" y="238" fill="#B5AA96" fontSize="12" fontFamily="Jost, sans-serif">
                  Golden Mile Road
                </text>
              </svg>

              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="pointer-events-none absolute left-0 bottom-0 w-12 h-12 sm:w-14 sm:h-14"
              >
                <path d="M0 16C0 42.5 21.5 64 48 64H0V16Z" fill="#0B0A09" fillOpacity="0.24" />
                <path
                  d="M0 24C4 43 21 60 40 64C32 54 27 42 26 28C16 28 7 26 0 24Z"
                  fill="#B69156"
                />
                <path
                  d="M0 24C7 26 16 28 26 28C21 37 22 48 31 59C16 53 4 40 0 24Z"
                  fill="#EFE2C8"
                />
              </svg>
            </div>
            <p className="text-xs text-[#B5AA96]">{IMAGE_CAPTION_MAP}</p>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
