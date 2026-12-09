import {useState} from 'react';
import {IMAGES} from '../data/epoqueData';
import {ArtDecoCorners} from './ArtDecoDetail';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

const OUTDOOR_ZONES = [
  {
    id: 'nature',
    num: '01',
    label: 'Nature & Wellness',
    title: 'Forest Walk, Zen Garden & Yoga Lawn',
    desc: 'Butterfly garden, reflexology walk, and elevated meditation deck.',
    img: IMAGES.pilatesStudio,
    alt: 'Sunlit movement and wellness studio overlooking landscaped greenery at Godrej Epoque',
  },
  {
    id: 'fitness',
    num: '02',
    label: 'Fitness & Sports',
    title: 'Active Courts & Endurance Tracks',
    desc: 'Jogging track, pickleball, half basketball, skating rink, cricket pitch & fitness court.',
    img: IMAGES.badmintonCourt,
    alt: 'Sunlit indoor championship badminton and athletic courts at Godrej Epoque',
  },
  {
    id: 'family',
    num: '03',
    label: 'Family & Children',
    title: 'Curated Play & Discovery Grounds',
    desc: "Kids' play area, toddler's play area, sand pit & adventure play area.",
    img: IMAGES.poolDeck,
    alt: "Family and children's leisure pool and deck at Godrej Epoque",
  },
  {
    id: 'community',
    num: '04',
    label: 'Community & Leisure',
    title: 'Celebration Lawns & Evening Gazebos',
    desc: 'Celebration lawn, festival lawn, BBQ area, gazebo & sunken sit-out.',
    img: IMAGES.banquetHall,
    alt: 'Grand Banquet Hall and evening celebration lounge at Godrej Epoque',
  },
  {
    id: 'pets',
    num: '05',
    label: 'Pets & Recreation',
    title: 'Stargazing Deck & Social Spaces',
    desc: 'Pet park, stargazing deck, board games & outdoor workstation.',
    img: IMAGES.billiardsLounge,
    alt: 'Championship billiards parlour and social recreation games lounge at Godrej Epoque',
  },
];

export function AmenitiesSection() {
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const currentZone = OUTDOOR_ZONES[activeZoneIdx];

  return (
    <section
      id="amenities"
      className="py-14 sm:py-16 lg:py-section-lg surface-walnut-bronze text-[#F5EAD5] border-t border-[#BD7F48]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#BD7F48] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg text-[#E6BA7F] uppercase tracking-[0.2em]">
                Beyond the Four Walls
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#FBF3E4] text-balance">
              Outdoor living built for every age.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md text-[#E6D3B8] text-pretty">
              Five landscaped outdoor zones in Neopolis—with fitness tracks, sports courts, kids
              playgrounds, celebration lawns, a pet park, and stargazing deck.
            </p>
          </div>
        </div>
        </Reveal>

        {/* Interactive Zone Ledger + Clean Showcase (Photo first on mobile for immediate feedback) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-stretch">
          <Reveal className="lg:col-span-5 flex order-2 lg:order-1" delayMs={60}>
            <div
              role="tablist"
              aria-label="Curated amenity zones"
              className="w-full flex flex-col justify-between border-t border-[#BD7F48]/35"
            >
              {OUTDOOR_ZONES.map((zone, idx) => {
                const isSelected = idx === activeZoneIdx;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveZoneIdx(idx)}
                    className={`min-h-[56px] text-left py-3.5 sm:py-4 px-3 sm:px-4 border-b border-[#BD7F48]/30 transition-colors cursor-pointer flex items-start gap-3.5 sm:gap-4 ${
                      isSelected ? 'bg-[#BD7F48]/18' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[12px] pt-1 tabular-nums ${
                        isSelected ? 'text-[#E6BA7F]' : 'text-[#C79A6B]'
                      }`}
                    >
                      {zone.num}
                    </span>
                    <div className="flex flex-col gap-1">
                      <span
                        className={`font-headline text-[19px] sm:text-headline-sm ${
                          isSelected ? 'text-[#FBF3E4]' : 'text-[#E6D3B8]'
                        }`}
                      >
                        {zone.label}
                      </span>
                      <span className="font-body text-[14px] sm:text-body-md text-[#DFC8A6]/90">
                        {zone.desc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 flex order-1 lg:order-2" delayMs={120}>
            <div className="w-full relative p-2.5 sm:p-3 bg-[#22140C] border border-[#BD7F48]/45 rounded-sm flex flex-col justify-between gap-3">
              <ArtDecoCorners tone="gold" />
              <div className="overflow-hidden rounded-sm bg-[#0E0906] lg:h-auto lg:flex-1 lg:min-h-[420px]">
                <div key={currentZone.id} className="w-full h-full animate-panel-enter">
                  <SafeImage
                    src={currentZone.img}
                    alt={currentZone.alt}
                    width={1400}
                    height={416}
                    className="w-full aspect-[16/7] sm:aspect-[2.4/1] lg:aspect-auto lg:h-full object-contain lg:object-cover transition-transform duration-image-reveal lg:hover:scale-[1.02]"
                  />
                </div>
              </div>
              <div className="px-1.5 sm:px-2 py-1.5 sm:py-2 flex flex-wrap items-baseline justify-between gap-2 sm:gap-3 border-t border-[#BD7F48]/25">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-[#E6BA7F] uppercase tracking-widest">
                    {currentZone.num} · {currentZone.label}
                  </span>
                  <h3 className="font-headline text-[19px] sm:text-headline-sm text-[#FBF3E4]">
                    {currentZone.title}
                  </h3>
                </div>
                <span className="font-mono text-[12px] sm:text-mono-md text-[#DFC8A6]">
                  {currentZone.desc}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
