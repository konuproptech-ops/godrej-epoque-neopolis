import {IMAGES} from '../data/epoqueData';
import {handleSectionNavClick} from '../utils/scrollToSection';
import {ArtDecoCorners} from './ArtDecoDetail';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

const OVERVIEW_METRICS = [
  {value: '5.02 Acres', label: 'Project Area'},
  {value: '3 & 4 BHK', label: 'Residential Configurations'},
  {value: '2 Towers', label: 'Project Configuration'},
  {value: 'Neopolis', label: 'Project Location'},
];

export function OverviewSection() {
  return (
    <section
      id="overview"
      className="py-14 sm:py-16 lg:py-section-lg surface-walnut-bronze text-[#F5EAD5] border-t border-[#BD7F48]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        {/* Top Walnut Editorial Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#BD7F48] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg text-[#E6BA7F] uppercase tracking-[0.2em]">
                The Project at a Glance
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#FBF3E4] text-balance">
              A landmark address in Neopolis, Kokapet.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-sm sm:gap-gutter-md">
            <p className="font-body text-[15px] sm:text-body-lg text-[#E6D3B8] max-w-prose text-pretty">
              Spread across 5.02 acres in Neopolis, Hyderabad, Godrej Epoque features two high-rise
              towers of spacious 3 &amp; 4 BHK apartments, open landscaped greens, and the 6-level
              Grand Prism clubhouse.
            </p>
            <div>
              <a
                href="#residences"
                onClick={(e) => handleSectionNavClick(e, '#residences')}
                className="group inline-flex items-center gap-2 min-h-[44px] font-label text-label-lg text-[#E6BA7F] uppercase tracking-widest hover:text-[#FBF3E4] transition-colors whitespace-nowrap"
              >
                <span>Explore the Residences</span>
                <span
                  className="material-symbols-outlined text-title-md transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Wide Unobstructed Poolside Sanctuary & Terrace Plate */}
        <Reveal delayMs={90}>
          <div className="group relative p-2.5 sm:p-3 border border-[#BD7F48]/45 bg-[#22140C] rounded-sm shadow-[0_24px_48px_-12px_rgba(10,5,2,0.55)] transition-colors duration-300 hover:border-[#E6BA7F]/70">
            <ArtDecoCorners tone="gold" />
            <div className="overflow-hidden rounded-sm bg-[#140C08]">
              <SafeImage
                src={IMAGES.poolDeck}
                alt="Godrej Epoque Neopolis landscaped poolside deck, kids pool, and twilight cabanas"
                width={1400}
                height={430}
                className="w-full aspect-[1400/430] sm:aspect-[2.6/1] lg:aspect-auto lg:h-[430px] object-contain lg:object-cover transition-transform duration-image-reveal group-hover:scale-[1.018]"
              />
            </div>
          </div>
        </Reveal>

        {/* Sculptural Caramel & Champagne Key-Metrics Ribbon */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-4 sm:gap-x-8 pt-gutter-md border-t border-[#BD7F48]/35">
          {OVERVIEW_METRICS.map((item, idx) => (
            <Reveal
              key={item.label}
              delayMs={idx * 70}
              className={`flex flex-col gap-1 ${
                idx % 2 === 0 ? 'border-r border-[#BD7F48]/20 pr-3' : ''
              } ${
                idx < OVERVIEW_METRICS.length - 1
                  ? 'lg:pr-6 lg:border-r lg:border-[#BD7F48]/25'
                  : ''
              }`}
            >
              <span className="font-display text-[28px] sm:text-[34px] lg:text-[42px] leading-tight text-[#E6BA7F] tabular-nums">
                {item.value}
              </span>
              <span className="font-label text-[10.5px] sm:text-label-md text-[#EFE0C6] uppercase tracking-wider sm:tracking-widest">
                {item.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
