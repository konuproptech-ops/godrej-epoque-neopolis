import {useState} from 'react';
import {type FloorplanVariant, FOUR_BHK_PLANS, IMAGES, THREE_BHK_SPECS} from '../data/epoqueData';
import {ArchitecturalFloorPlan} from './ArchitecturalFloorPlan';
import {ArtDecoCorners} from './ArtDecoDetail';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';
import {handleSectionNavClick} from '../utils/scrollToSection';
import type {EnquiryConfigOption} from './EnquirySection';

interface ResidencesSectionProps {
  onOpenFloorplanLightbox: (variant: FloorplanVariant, caption: string) => void;
  onSelectEnquiryPreset: (config: EnquiryConfigOption, interest: 'floorplan' | 'details') => void;
}

export function ResidencesSection({
  onOpenFloorplanLightbox,
  onSelectEnquiryPreset,
}: ResidencesSectionProps) {
  const [activeResidence, setActiveResidence] = useState<'3bhk' | '4bhk'>('3bhk');
  const [active4BhkPlan, setActive4BhkPlan] = useState<'A' | 'B'>('A');
  const [interiorView, setInteriorView] = useState<'lounge' | 'suite'>('lounge');

  const specs = activeResidence === '3bhk' ? THREE_BHK_SPECS : FOUR_BHK_PLANS[active4BhkPlan];
  const currentVariant: FloorplanVariant =
    activeResidence === '3bhk' ? '3bhk' : active4BhkPlan === 'A' ? '4bhk-a' : '4bhk-b';

  const lightboxCaption =
    activeResidence === '3bhk'
      ? '3 BHK Grande — 2,704.42 sq. ft. Saleable Area'
      : `4 BHK Grande — Plan ${active4BhkPlan} (${specs.saleableArea} Saleable Area)`;

  const handleSelectResidence = (config: '3bhk' | '4bhk') => {
    setActiveResidence(config);
    setInteriorView(config === '4bhk' ? 'suite' : 'lounge');
  };

  return (
    <section
      id="residences"
      className="py-14 sm:py-16 lg:py-section-lg surface-warm-champagne text-[#24160E] border-t border-[#9B6334]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        {/* Header & Configuration Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#9B6334] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg text-[#7D4B22] uppercase tracking-[0.2em]">
                The Residences
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#24160E] text-debossed text-balance">
              Homes built for effortless living.
            </h2>
            <p className="font-body text-body-md text-[#5C4434] max-w-prose text-pretty">
              Choose between spacious 3 BHK and 4 BHK luxury apartments in Neopolis, Kokapet with
              wide balconies, dedicated utility areas, and natural light throughout.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Godrej Epoque residence configurations"
            className="w-full lg:w-auto grid grid-cols-2 lg:flex items-center gap-gutter-md lg:gap-gutter-lg border-b border-[#9B6334]/30 self-start lg:self-end"
          >
            <button
              type="button"
              role="tab"
              id="tab-3bhk"
              aria-selected={activeResidence === '3bhk'}
              aria-controls="residence-panel"
              onClick={() => handleSelectResidence('3bhk')}
              className={`min-h-[46px] flex items-center justify-center lg:justify-start whitespace-nowrap shrink-0 pb-2.5 lg:pb-3 border-b-2 uppercase tracking-widest transition-colors cursor-pointer ${
                activeResidence === '3bhk'
                  ? 'border-[#24160E] text-[#24160E]'
                  : 'border-transparent text-[#7D6352] hover:text-[#24160E]'
              }`}
            >
              <span className="font-label text-label-lg">3 BHK Grande</span>
            </button>
            <button
              type="button"
              role="tab"
              id="tab-4bhk"
              aria-selected={activeResidence === '4bhk'}
              aria-controls="residence-panel"
              onClick={() => handleSelectResidence('4bhk')}
              className={`min-h-[46px] flex items-center justify-center lg:justify-start whitespace-nowrap shrink-0 pb-2.5 lg:pb-3 border-b-2 uppercase tracking-widest transition-colors cursor-pointer ${
                activeResidence === '4bhk'
                  ? 'border-[#24160E] text-[#24160E]'
                  : 'border-transparent text-[#7D6352] hover:text-[#24160E]'
              }`}
            >
              <span className="font-label text-label-lg">4 BHK Grande</span>
            </button>
          </div>
        </div>

        {/* Top Editorial Pairing: Large Unobstructed Living Photography + Residence Ledger */}
        <div
          id="residence-panel"
          role="tabpanel"
          aria-labelledby={activeResidence === '3bhk' ? 'tab-3bhk' : 'tab-4bhk'}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch"
        >
          {/* Large Clean Interior Photography with Living / Master Suite Toggle */}
          <Reveal className="lg:col-span-7 flex">
            <div className="w-full relative plaque-champagne p-2.5 sm:p-3 rounded-sm border border-[#9B6334]/30 flex flex-col gap-3">
              <ArtDecoCorners tone="espresso" />
              <div className="flex-1 overflow-hidden rounded-sm bg-[#140E0B]">
                <SafeImage
                  key={interiorView}
                  src={interiorView === 'suite' ? IMAGES.masterSuite : IMAGES.residentLounge}
                  alt={
                    interiorView === 'suite'
                      ? 'Godrej Epoque 4 BHK signature master bedroom suite in Neopolis, Kokapet'
                      : 'Godrej Epoque 3 BHK sunlit walnut and marble resident lounge in Hyderabad'
                  }
                  width={1400}
                  height={416}
                  className="w-full aspect-[16/7] sm:aspect-[2.5/1] lg:aspect-auto lg:h-full lg:min-h-[390px] object-contain lg:object-cover animate-panel-enter"
                />
              </div>
              <div className="px-1.5 sm:px-2 py-1 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#9B6334]/20">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#7D4B22]">
                  {interiorView === 'suite' ? 'Signature Master Suite' : 'Sunlit Resident Lounge'}
                </span>
                <div className="w-full sm:w-auto grid grid-cols-2 sm:flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setInteriorView('lounge')}
                    className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-sm font-label text-[10.5px] uppercase tracking-wider cursor-pointer transition-colors ${
                      interiorView === 'lounge'
                        ? 'bg-[#24160E] text-[#F5EAD5]'
                        : 'border border-[#9B6334]/40 text-[#5C4434] hover:border-[#24160E]'
                    }`}
                  >
                    Living Lounge
                  </button>
                  <button
                    type="button"
                    onClick={() => setInteriorView('suite')}
                    className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-sm font-label text-[10.5px] uppercase tracking-wider cursor-pointer transition-colors ${
                      interiorView === 'suite'
                        ? 'bg-[#24160E] text-[#F5EAD5]'
                        : 'border border-[#9B6334]/40 text-[#5C4434] hover:border-[#24160E]'
                    }`}
                  >
                    Master Suite
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Specification Atelier Dossier */}
          <div className="lg:col-span-5 relative plaque-champagne p-5 sm:p-gutter-lg lg:p-gutter-xl rounded-sm border border-[#9B6334]/35 flex flex-col justify-between gap-gutter-lg">
            <ArtDecoCorners tone="espresso" />
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-mono-md text-[#7D4B22] uppercase">
                  {activeResidence === '3bhk' ? 'Official Unit Plan' : 'Official Unit Plans'}
                </span>
                {activeResidence === '4bhk' && (
                  <div className="flex items-center gap-gutter-xs">
                    <button
                      type="button"
                      onClick={() => setActive4BhkPlan('A')}
                      className={`min-h-[40px] px-3.5 py-1.5 rounded-sm font-label text-label-md uppercase cursor-pointer transition-colors ${
                        active4BhkPlan === 'A'
                          ? 'bg-[#24160E] text-[#F5EAD5]'
                          : 'border border-[#9B6334]/45 text-[#24160E] hover:border-[#24160E]'
                      }`}
                    >
                      Plan A
                    </button>
                    <button
                      type="button"
                      onClick={() => setActive4BhkPlan('B')}
                      className={`min-h-[40px] px-3.5 py-1.5 rounded-sm font-label text-label-md uppercase cursor-pointer transition-colors ${
                        active4BhkPlan === 'B'
                          ? 'bg-[#24160E] text-[#F5EAD5]'
                          : 'border border-[#9B6334]/45 text-[#24160E] hover:border-[#24160E]'
                      }`}
                    >
                      Plan B
                    </button>
                  </div>
                )}
              </div>

              <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-[#24160E] text-debossed">
                {activeResidence === '3bhk' ? '3 BHK Grande' : '4 BHK Grande'}
              </h3>

              <p className="font-body text-body-md text-[#5C4434] text-pretty">
                {activeResidence === '3bhk'
                  ? 'Expansive 3 BHK flat in Kokapet with a dedicated utility zone, wide balcony deck, and refined spatial flow.'
                  : 'Signature 4 BHK apartment in Hyderabad offering dual-plan flexibility, expansive living proportions, and generous outdoor decks.'}
              </p>

              <div className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-[#9B6334]/25">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-[#7D4B22] uppercase">
                    {specs.saleableLabel}
                  </span>
                  <span className="font-mono text-mono-md text-[#24160E] font-medium tabular-nums">
                    {specs.saleableArea}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-[#7D4B22] uppercase">
                    RERA Carpet Area
                  </span>
                  <span className="font-mono text-mono-md text-[#24160E] font-medium tabular-nums">
                    {specs.reraCarpetArea}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-[#7D4B22] uppercase">
                    Balcony Area
                  </span>
                  <span className="font-mono text-mono-md text-[#24160E] font-medium tabular-nums">
                    {specs.balconyArea}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-[#7D4B22] uppercase">
                    Utility Area
                  </span>
                  <span className="font-mono text-mono-md text-[#24160E] font-medium tabular-nums">
                    {specs.utilityArea}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-gutter-md border-t border-[#9B6334]/25 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-gutter-md">
              <a
                href="#enquire"
                onClick={(e) =>
                  handleSectionNavClick(e, '#enquire', () =>
                    onSelectEnquiryPreset(
                      activeResidence === '3bhk' ? '3bhk-grande' : '4bhk-grande',
                      'floorplan'
                    )
                  )
                }
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-[#24160E] text-[#F5EAD5] px-6 py-3 rounded-sm uppercase tracking-widest font-label text-label-lg hover:bg-[#3E271A] transition-colors"
              >
                {activeResidence === '3bhk'
                  ? 'Explore 3 BHK Floor Plan'
                  : 'Explore 4 BHK Floor Plans'}
              </a>
              <button
                type="button"
                onClick={() => onOpenFloorplanLightbox(currentVariant, lightboxCaption)}
                className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-gutter-xs font-label text-label-md text-[#5C3A1B] uppercase tracking-widest hover:text-[#24160E] cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  zoom_in
                </span>
                <span>Enlarge Plan</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width CAD Unit Plan Plate */}
        <Reveal delayMs={80}>
          <div className="relative plaque-brushed-bronze p-4 sm:p-gutter-lg rounded-sm border border-[#C79F52]/40 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-gutter-sm">
              <span className="font-label text-[10.5px] sm:text-label-md text-[#F5EAD5] uppercase tracking-wider sm:tracking-widest">
                {lightboxCaption}
              </span>
              <a
                href="#enquire"
                onClick={(e) =>
                  handleSectionNavClick(e, '#enquire', () =>
                    onSelectEnquiryPreset(
                      activeResidence === '3bhk' ? '3bhk-grande' : '4bhk-grande',
                      'details'
                    )
                  )
                }
                className="font-mono text-mono-md text-[#E2BF73] hover:underline whitespace-nowrap shrink-0 py-1"
              >
                Download Brochure
              </a>
            </div>
            <div key={currentVariant} className="animate-panel-enter">
              <ArchitecturalFloorPlan
                variant={currentVariant}
                onClick={() => onOpenFloorplanLightbox(currentVariant, lightboxCaption)}
                className="w-full aspect-[820/460] sm:aspect-auto sm:h-[360px] lg:h-[420px] cursor-pointer transition-transform duration-image-reveal hover:scale-[1.006]"
              />
            </div>
            <p className="lg:hidden font-mono text-[11px] text-[#E2BF73] text-center uppercase tracking-wider">
              Tap schematic above to enlarge &amp; inspect room dimensions
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
