import {ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
import {useEffect, useState} from 'react';
import {GALLERY_SLIDES, IMAGE_CAPTION_STANDARD} from '../data';
import {track} from '../lib/track';
import {SectionReveal} from './SectionReveal';

interface GallerySlideshowSectionProps {
  onEnquire: (ctaId: string) => void;
}

const CATEGORIES = ['All', 'Clubhouse', 'Residences', 'Outdoors', 'Architecture'] as const;

export function GallerySlideshowSection({onEnquire}: GallerySlideshowSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const visibleSlides =
    selectedCategory === 'All'
      ? GALLERY_SLIDES
      : GALLERY_SLIDES.filter((s) => s.category === selectedCategory);

  const safeIndex = activeIndex % visibleSlides.length;
  const currentSlide = visibleSlides[safeIndex] ?? GALLERY_SLIDES[0];

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    if (!isPlaying) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleSlides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPlaying, visibleSlides.length]);

  function stepSlide(delta: number) {
    setActiveIndex((prev) => (prev + delta + visibleSlides.length) % visibleSlides.length);
  }

  const reelItems = [...GALLERY_SLIDES, ...GALLERY_SLIDES];

  return (
    <section
      id="gallery"
      className="surface-ivory py-14 sm:py-20 border-b border-neutral-200 overflow-hidden"
    >
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#2B2117]">
              Visual Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#111111]">
              Step inside Godrej Epoque
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#2B2117]">
              Explore every residence lounge, spa treatment room, rooftop court, and celebration hall
              across {GALLERY_SLIDES.length} architectural visuals.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const ctaId = `gallery_tab_${cat.toLowerCase()}`;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-cta={ctaId}
                  onClick={() => {
                    setSelectedCategory(cat);
                    track('cta_click', {cta_id: ctaId, category: cat, location: 'gallery'});
                  }}
                  className={`min-h-[42px] px-3.5 py-2 text-xs uppercase tracking-[0.12em] border transition-colors rounded-none cursor-pointer ${
                    active
                      ? 'bg-[#111111] border-[#111111] text-white font-medium'
                      : 'bg-white border-neutral-300 text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Unobstructed Image Viewport + Sleek Info Bar BELOW the Image */}
        <div className="mt-8 border border-neutral-200 bg-white">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10] w-full overflow-hidden bg-[#0B0A09]">
            <img
              key={currentSlide.id}
              src={currentSlide.src}
              alt={currentSlide.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center animate-kenburns block"
            />
          </div>

          {/* Caption & Controls placed cleanly BELOW photo so zero text covers image */}
          <div className="p-4 sm:px-6 sm:py-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#2B2117]">
                <span>{currentSlide.category}</span>
                <span>·</span>
                <span className="tabular-nums">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleSlides.length).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-0.5 font-display text-xl sm:text-2xl text-[#111111] leading-snug">
                {currentSlide.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4A48] truncate">{currentSlide.subtitle}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous gallery image"
                data-cta="gallery_prev"
                onClick={() => {
                  stepSlide(-1);
                  track('cta_click', {
                    cta_id: 'gallery_prev',
                    slide_id: currentSlide.id,
                    location: 'gallery',
                  });
                }}
                className="inline-flex items-center justify-center w-10 h-10 bg-white border border-neutral-300 text-[#111111] hover:border-[#111111] rounded-none cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                data-cta="gallery_play_pause"
                onClick={() => {
                  const next = !isPlaying;
                  setIsPlaying(next);
                  track('cta_click', {
                    cta_id: 'gallery_play_pause',
                    state: next ? 'play' : 'pause',
                    location: 'gallery',
                  });
                }}
                className="inline-flex items-center justify-center w-10 h-10 bg-white border border-neutral-300 text-[#111111] hover:border-[#111111] rounded-none cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next gallery image"
                data-cta="gallery_next"
                onClick={() => {
                  stepSlide(1);
                  track('cta_click', {
                    cta_id: 'gallery_next',
                    slide_id: currentSlide.id,
                    location: 'gallery',
                  });
                }}
                className="inline-flex items-center justify-center w-10 h-10 bg-white border border-neutral-300 text-[#111111] hover:border-[#111111] rounded-none cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-2 text-xs text-[#2B2117]">{IMAGE_CAPTION_STANDARD}</p>
      </SectionReveal>

      {/* Continuous Floating Photo Marquee Showcase of ALL 21 Renders */}
      <div className="mt-10 gallery-marquee-viewport overflow-hidden">
        <div className={`gallery-marquee-track ${!isPlaying ? 'is-paused' : ''}`}>
          {reelItems.map((slide, idx) => (
            <button
              key={`${slide.id}-${idx}`}
              type="button"
              data-cta={`gallery_marquee_${slide.id}`}
              onClick={() => {
                setSelectedCategory('All');
                const targetIdx = GALLERY_SLIDES.findIndex((s) => s.id === slide.id);
                setActiveIndex(targetIdx >= 0 ? targetIdx : 0);
                track('cta_click', {
                  cta_id: `gallery_marquee_${slide.id}`,
                  slide_id: slide.id,
                  slide_title: slide.title,
                  category: slide.category,
                  location: 'gallery_marquee',
                });
                document.getElementById('gallery')?.scrollIntoView({behavior: 'smooth'});
              }}
              className="group w-[240px] sm:w-[280px] mx-2.5 flex flex-col text-left shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#111111]"
            >
              <div className="w-full aspect-[16/9] bg-[#0B0A09] border border-neutral-200 overflow-hidden">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 block"
                />
              </div>
              <span className="mt-2 font-display text-lg text-[#111111] leading-snug">
                {slide.title}
              </span>
              <span className="text-xs text-[#2B2117]">{slide.category}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-8 flex justify-center">
        <button
          type="button"
          data-cta="gallery_visit"
          onClick={() => {
            track('visit_click', {cta_id: 'gallery_visit'});
            onEnquire('gallery_visit');
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-neutral-800 transition-colors rounded-none cursor-pointer"
        >
          Schedule a Guided Site Tour
        </button>
      </div>
    </section>
  );
}
