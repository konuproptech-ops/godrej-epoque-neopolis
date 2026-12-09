import {type CSSProperties, useState} from 'react';
import {GALLERY_ITEMS, type GalleryCategory, type GalleryItem} from '../data/epoqueData';
import {ArtDecoCorners} from './ArtDecoDetail';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface GallerySectionProps {
  onOpenGalleryItem: (item: GalleryItem, visibleItems: GalleryItem[]) => void;
}

const FILTER_TABS: {id: GalleryCategory; label: string}[] = [
  {id: 'all', label: 'All'},
  {id: 'architecture', label: 'Architecture'},
  {id: 'residences', label: 'Residences'},
  {id: 'prism', label: 'The Grand Prism'},
  {id: 'landscapes', label: 'Landscapes'},
];

const CATEGORY_LABELS: Record<Exclude<GalleryCategory, 'all'>, string> = {
  architecture: 'Architecture',
  residences: 'Residences',
  prism: 'The Grand Prism',
  landscapes: 'Landscapes',
};

export function GallerySection({onOpenGalleryItem}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [isPaused, setIsPaused] = useState(false);

  const visibleItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.cat === activeCategory);

  const shouldAutoFloatLoop = visibleItems.length > 1;
  const trackItems = shouldAutoFloatLoop ? [...visibleItems, ...visibleItems] : visibleItems;
  const marqueeDuration = `${Math.max(26, visibleItems.length * 5.5)}s`;

  return (
    <section
      id="gallery"
      className="py-14 sm:py-16 lg:py-section-lg surface-obsidian-studio text-[#F5EAD5] border-t border-[#C79F52]/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md sm:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-xl">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-[#E2BF73] shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg text-[#E2BF73] uppercase tracking-[0.2em]">
                  Architectural Portfolio
                </span>
              </div>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#FBF3E4]">
                Inside Godrej Epoque, frame by frame.
              </h2>
              <p className="font-body text-body-md text-[#DFC8A6]">
                Browse our 3 &amp; 4 BHK interiors, The Grand Prism clubhouse, and outdoor spaces in
                Neopolis, Kokapet. Tap any card to enlarge.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-gutter-sm">
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap"
                role="tablist"
                aria-label="Gallery category filters"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`min-h-[42px] px-4 py-2 rounded-sm font-label text-label-md uppercase tracking-widest whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ${
                        isActive
                          ? 'btn-antique-gold text-[#140D08]'
                          : 'border border-[#C79F52]/35 bg-[#120F0C] text-[#F5EAD5] hover:border-[#E2BF73]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {shouldAutoFloatLoop && (
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-pressed={isPaused}
                  className="self-start sm:self-auto min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-[#C79F52]/40 bg-[#120F0C] text-[#E2BF73] font-label text-label-md uppercase tracking-widest hover:border-[#E2BF73] hover:text-[#FBF3E4] cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {isPaused ? 'play_arrow' : 'pause'}
                  </span>
                  <span>{isPaused ? 'Resume Drift' : 'Pause Drift'}</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Full-Width Floating Left-Drifting Carousel Showcase */}
      {shouldAutoFloatLoop ? (
        <div
          key={activeCategory}
          className="relative mt-6 sm:mt-10 py-4 sm:py-6 gallery-marquee-viewport"
          aria-label="Floating architectural image carousel"
        >
          {/* Edge Vignette Masks for Smooth Horizon Entry & Exit */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 z-10 bg-gradient-to-r from-[#040303] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 z-10 bg-gradient-to-l from-[#040303] to-transparent"
          />

          <div
            className={`gallery-marquee-track gap-4 sm:gap-6 lg:gap-9 px-4 sm:px-6 ${isPaused ? 'is-paused' : ''}`}
            style={{'--marquee-duration': marqueeDuration} as CSSProperties}
          >
            {trackItems.map((item, idx) => {
              const originalIndex = idx % visibleItems.length;
              const isOffsetRow = idx % 2 === 1;
              return (
                <div
                  key={`${item.id}-${idx}`}
                  className={`shrink-0 ${isOffsetRow ? 'mt-3 sm:mt-5 gallery-float-odd' : 'gallery-float-even'}`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenGalleryItem(item, visibleItems)}
                    aria-label={`Open ${item.caption} in full screen`}
                    className="group relative w-[84vw] max-w-[330px] sm:w-[430px] lg:w-[490px] plaque-brushed-bronze p-2.5 sm:p-3 border border-[#C79F52]/40 rounded-sm text-left block cursor-pointer shadow-[0_28px_56px_-18px_rgba(0,0,0,0.92)] transition-all duration-300 hover:border-[#E2BF73] lg:hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E2BF73]"
                  >
                    <ArtDecoCorners tone="gold" />
                    <div className="overflow-hidden rounded-sm bg-[#080706]">
                      <SafeImage
                        src={item.src}
                        alt={item.alt}
                        width={1400}
                        height={416}
                        className="w-full aspect-[16/7] sm:aspect-[2.4/1] lg:aspect-auto lg:h-[245px] object-contain transition-transform duration-image-reveal lg:group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="pt-2.5 sm:pt-3 px-1.5 pb-0.5 flex items-center justify-between gap-3 border-t border-[#C79F52]/20 mt-2.5 sm:mt-3">
                      <div className="min-w-0 flex flex-col gap-0.5">
                        <span className="font-mono text-[10px] text-[#E2BF73] uppercase tracking-[0.18em] tabular-nums">
                          {String(originalIndex + 1).padStart(2, '0')} /{' '}
                          {String(visibleItems.length).padStart(2, '0')} · {CATEGORY_LABELS[item.cat]}
                        </span>
                        <span className="font-headline text-[16px] sm:text-[18px] leading-snug text-[#FBF3E4] truncate">
                          {item.caption}
                        </span>
                      </div>
                      <span
                        className="material-symbols-outlined text-[20px] text-[#E2BF73] shrink-0 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      >
                        open_in_full
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        visibleItems[0] && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 mt-6 sm:mt-10 py-4">
            <div className="gallery-float-even">
              <button
                type="button"
                onClick={() => onOpenGalleryItem(visibleItems[0], visibleItems)}
                className="group relative w-full plaque-brushed-bronze p-3 sm:p-4 border border-[#C79F52]/45 rounded-sm text-left block cursor-pointer shadow-[0_28px_56px_-18px_rgba(0,0,0,0.92)] transition-all duration-300 hover:border-[#E2BF73] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E2BF73]"
              >
                <ArtDecoCorners tone="gold" />
                <div className="overflow-hidden rounded-sm bg-[#080706]">
                  <SafeImage
                    src={visibleItems[0].src}
                    alt={visibleItems[0].alt}
                    width={1400}
                    height={416}
                    className="w-full aspect-[16/7] sm:aspect-auto sm:h-[340px] lg:h-[400px] object-contain transition-transform duration-image-reveal lg:group-hover:scale-[1.02]"
                  />
                </div>
                <div className="pt-3.5 px-2 pb-1 flex flex-wrap items-center justify-between gap-4 border-t border-[#C79F52]/20 mt-3.5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-mono-md text-[#E2BF73] tabular-nums">
                      01 / 01 · {CATEGORY_LABELS[visibleItems[0].cat]}
                    </span>
                    <span className="font-headline text-headline-sm text-[#FBF3E4]">
                      {visibleItems[0].caption}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-2 font-label text-label-md text-[#E2BF73] uppercase tracking-widest group-hover:text-[#FBF3E4]">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      open_in_full
                    </span>
                    <span>Open Full Screen</span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        )
      )}

      {/* Subtle Bottom Portfolio Counter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mt-4 flex flex-wrap items-center justify-between gap-3 text-[#C8B292]">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
          Showing {String(visibleItems.length).padStart(2, '0')} curated architectural plates
        </span>
        <button
          type="button"
          onClick={() => visibleItems[0] && onOpenGalleryItem(visibleItems[0], visibleItems)}
          className="min-h-[40px] inline-flex items-center gap-2 font-label text-label-md text-[#E2BF73] uppercase tracking-widest hover:text-[#FBF3E4] cursor-pointer transition-colors"
        >
          <span>Launch Full-Screen Gallery Browser</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </section>
  );
}
