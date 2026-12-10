import {ChevronDown, ChevronUp} from 'lucide-react';
import {useState} from 'react';
import {
  CLUBHOUSE_CATEGORIES,
  IMAGE_CAPTION_STANDARD,
  IMAGES,
  OUTDOOR_AMENITIES,
  TERRACE_AMENITIES,
  type CampaignImage,
} from '../data';
import {assetUrl} from '../lib/assetUrl';
import {track} from '../lib/track';
import {CampaignImageFrame} from './CampaignImageFrame';
import {SectionReveal} from './SectionReveal';

interface ClubhouseOutdoorsSectionProps {
  onEnquire: (ctaId: string) => void;
}

const ZONE_VISUALS: Record<string, CampaignImage> = {
  wellness: {
    key: 'clubhouse-exterior',
    src: assetUrl('/assets/aistudio/19_0cbf49fa.webp'),
    alt: 'The Grand Prism spa, sauna, jacuzzi, and wellness sanctuary',
    caption: IMAGE_CAPTION_STANDARD,
  },
  sports: IMAGES.gym,
  work: {
    key: 'arrival',
    src: assetUrl('/assets/aistudio/11_b8bb3c31.webp'),
    alt: 'The Grand Prism co-working spaces, conference room, and business lounge',
    caption: IMAGE_CAPTION_STANDARD,
  },
  social: IMAGES.banquet,
};

type LandscapeTabKey = 'outdoor' | 'terrace' | 'site-plan';

const LANDSCAPE_ZONES: Array<{
  id: LandscapeTabKey;
  label: string;
  headline: string;
  highlights: string[];
  image: CampaignImage;
}> = [
  {
    id: 'outdoor',
    label: 'Ground Landscapes',
    headline: '22 outdoor recreation, sports & garden zones',
    highlights: [
      'Forest Walk & Jogging Track',
      'Pickleball Court & Cricket Pitch',
      'Outdoor Fitness Gym & Reflexology Walk',
      'Butterfly Garden & Stargazing Deck',
      'Pet Park & Celebration Lawn',
      "Kids' & Toddlers' Play Areas",
    ],
    image: IMAGES.outdoor,
  },
  {
    id: 'terrace',
    label: 'Sky Terrace',
    headline: 'Elevated lawns, fitness courts & Glasshouse Suite',
    highlights: [
      'Glasshouse Suite: Le Parlour & Le Gourmet',
      'Constellation Plaza & Zen Garden',
      'Outdoor Working Pods & Networking Plaza',
      'Yoga Lawn, Meditation Deck & Barbeque Lawn',
    ],
    image: IMAGES.terrace,
  },
  {
    id: 'site-plan',
    label: 'Master Site Plan',
    headline: 'Two towers framed by open greens across 5.02 acres',
    highlights: [
      'Perimeter vehicular movement with central greens',
      'Dedicated clubhouse & pool deck overlooking lawns',
      'Direct pedestrian links across Arrival, Club & Outdoors',
    ],
    image: IMAGES['site-plan'],
  },
];

export function ClubhouseOutdoorsSection({onEnquire}: ClubhouseOutdoorsSectionProps) {
  const [activeClubId, setActiveClubId] = useState<string>('wellness');
  const [activeLandscapeId, setActiveLandscapeId] = useState<LandscapeTabKey>('outdoor');
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const activeClub =
    CLUBHOUSE_CATEGORIES.find((c) => c.id === activeClubId) ?? CLUBHOUSE_CATEGORIES[0];
  const activeClubImage = ZONE_VISUALS[activeClub.id] ?? IMAGES.banquet;

  const activeLandscape =
    LANDSCAPE_ZONES.find((z) => z.id === activeLandscapeId) ?? LANDSCAPE_ZONES[0];

  return (
    <section id="clubhouse" className="surface-ink py-14 sm:py-20">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Part 1: The Grand Prism Clubhouse */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#B69156]">
                The Grand Prism
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#F2EBD9]">
                Clubhouse spaces for wellness, sport, work &amp; social life
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Clubhouse zones">
              {CLUBHOUSE_CATEGORIES.map((group) => {
                const active = group.id === activeClub.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-cta={`clubhouse_tab_${group.id}`}
                    onClick={() => {
                      setActiveClubId(group.id);
                      track('cta_click', {
                        cta_id: `clubhouse_tab_${group.id}`,
                        zone_title: group.title,
                        location: 'clubhouse',
                      });
                    }}
                    className={`min-h-[44px] px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors rounded-none cursor-pointer ${
                      active
                        ? 'btn-champagne border-[#D9BA84] font-medium'
                        : 'bg-[#160F0A]/55 border-[#B69156]/40 text-[#F2EBD9] hover:border-[#EFE2C8]'
                    }`}
                  >
                    {group.title}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-[#B69156]/25 pt-4">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#F2EBD9]">
                {activeClub.items.map((item) => (
                  <li key={item} className="border-b border-[#B69156]/15 pb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              data-cta="clubhouse_plans"
              onClick={() => {
                track('cta_click', {cta_id: 'clubhouse_plans'});
                onEnquire('clubhouse_plans');
              }}
              className="btn-champagne w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-none cursor-pointer"
            >
              Get Clubhouse &amp; Plan Brochure
            </button>
          </div>

          <div className="lg:col-span-7">
            <CampaignImageFrame
              image={activeClubImage}
              aspectClass="aspect-[16/10]"
              captionTone="dark"
            />
          </div>
        </div>

        {/* Part 2: Outdoors & Terrace Visual Showcase */}
        <div id="outdoors" className="mt-16 pt-14 border-t border-[#B69156]/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <CampaignImageFrame
                image={activeLandscape.image}
                aspectClass="aspect-[16/10]"
                captionTone="dark"
              />
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#B69156]">
                  Outdoors &amp; Terrace
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl leading-tight text-[#F2EBD9]">
                  {activeLandscape.headline}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Landscape zones">
                {LANDSCAPE_ZONES.map((zone) => {
                  const active = zone.id === activeLandscape.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      data-cta={`outdoors_tab_${zone.id}`}
                      onClick={() => {
                        setActiveLandscapeId(zone.id);
                        track('cta_click', {
                          cta_id: `outdoors_tab_${zone.id}`,
                          zone_title: zone.label,
                          location: 'outdoors',
                        });
                      }}
                      className={`min-h-[44px] px-3.5 py-2 text-xs uppercase tracking-[0.1em] border transition-colors rounded-none cursor-pointer ${
                        active
                          ? 'btn-champagne border-[#D9BA84] font-medium'
                          : 'bg-[#160F0A]/55 border-[#B69156]/40 text-[#F2EBD9] hover:border-[#EFE2C8]'
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>

              <ul className="border-t border-[#B69156]/25 divide-y divide-[#B69156]/15 text-sm text-[#F2EBD9]">
                {activeLandscape.highlights.map((item) => (
                  <li key={item} className="py-2.5">
                    {item}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                aria-expanded={showAllAmenities}
                data-cta="outdoors_amenity_directory_toggle"
                onClick={() => {
                  const nextState = !showAllAmenities;
                  setShowAllAmenities(nextState);
                  track('cta_click', {
                    cta_id: 'outdoors_amenity_directory_toggle',
                    state: nextState ? 'open' : 'close',
                    location: 'outdoors',
                  });
                }}
                className="self-start inline-flex items-center gap-2 min-h-[44px] text-xs uppercase tracking-[0.14em] text-[#EFE2C8] hover:text-white transition-colors cursor-pointer"
              >
                <span>
                  {showAllAmenities
                    ? 'Hide full amenity directory'
                    : `View all ${OUTDOOR_AMENITIES.length + TERRACE_AMENITIES.length} outdoor & terrace amenities`}
                </span>
                {showAllAmenities ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {showAllAmenities && (
            <div className="mt-8 pt-6 border-t border-[#B69156]/20 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#B69156] mb-3">
                  Ground Outdoor Amenities ({OUTDOOR_AMENITIES.length})
                </p>
                <p className="text-sm leading-relaxed text-[#B5AA96]">
                  {OUTDOOR_AMENITIES.join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#B69156] mb-3">
                  Rooftop Terrace Amenities ({TERRACE_AMENITIES.length})
                </p>
                <p className="text-sm leading-relaxed text-[#B5AA96]">
                  {TERRACE_AMENITIES.join(' · ')}
                </p>
              </div>
            </div>
          )}
        </div>
      </SectionReveal>
    </section>
  );
}
