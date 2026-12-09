import {useState} from 'react';
import {PRISM_LEVELS} from '../data/epoqueData';
import {ArtDecoCorners} from './ArtDecoDetail';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';
import {handleSectionNavClick} from '../utils/scrollToSection';

export function ClubhouseSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedSpaceIdx, setSelectedSpaceIdx] = useState(0);

  const currentLevel = PRISM_LEVELS[selectedIndex];
  const activeSpace = currentLevel.spaces[selectedSpaceIdx] ?? currentLevel.spaces[0];

  const handleSelectLevel = (idx: number) => {
    setSelectedIndex(idx);
    setSelectedSpaceIdx(0);
  };

  return (
    <section
      id="clubhouse"
      className="py-14 sm:py-16 lg:py-section-lg surface-obsidian-fluted text-[#F5EAD5] border-t border-[#C79F52]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        {/* Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#E2BF73] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg text-[#E2BF73] uppercase tracking-[0.2em]">
                The Grand Prism
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#FBF3E4] text-balance">
              Six levels of luxury in every day.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md text-[#DFC8A6] text-pretty">
              Explore The Grand Prism, a 6-level clubhouse in Kokapet featuring a gym, Pilates
              studio, spa, sauna, Jacuzzi, indoor badminton, squash, billiards, private theatre, and
              infinity pool.
            </p>
          </div>
        </div>
        </Reveal>

        {/* Horizontal Art Deco Elevation Rail */}
        <Reveal delayMs={60}>
          <div
            role="tablist"
            aria-label="The Grand Prism clubhouse levels"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[#C79F52]/25 border border-[#C79F52]/30 rounded-sm overflow-hidden"
          >
            {PRISM_LEVELS.map((level, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={level.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectLevel(idx)}
                  className={`min-h-[54px] px-3.5 sm:px-4 py-3 text-left flex flex-col justify-center gap-1 transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? 'bg-[#221A10] text-[#FBF3E4]'
                      : 'bg-[#0B0A09] hover:bg-[#13100C] text-[#C8B292]'
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-widest uppercase text-[#E2BF73]">
                    0{idx} · {level.eyebrow}
                  </span>
                  <span
                    className={`font-title text-[13.5px] sm:text-[14px] ${
                      isActive ? 'text-[#FBF3E4] font-semibold' : 'text-[#DFC8A6]'
                    }`}
                  >
                    {level.title}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Wide Obsidian & Brushed Gold Showcase (Unobstructed Image + Editorial Folio) */}
        <Reveal delayMs={120}>
          <div className="relative plaque-brushed-bronze border border-[#C79F52]/40 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <ArtDecoCorners tone="gold" />
            <div className="lg:col-span-7 bg-[#080706] overflow-hidden">
              <div key={activeSpace.img} className="w-full h-full animate-panel-enter">
                <SafeImage
                  src={activeSpace.img}
                  alt={activeSpace.alt}
                  width={1400}
                  height={416}
                  className="w-full aspect-[16/7] sm:aspect-[2.4/1] lg:aspect-auto lg:h-[460px] object-contain lg:object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-gutter-lg lg:p-10 flex flex-col justify-between gap-gutter-lg border-t lg:border-t-0 lg:border-l border-[#C79F52]/25">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-display text-[42px] sm:text-[56px] lg:text-[72px] leading-none text-[#E2BF73]/30 select-none">
                  0{selectedIndex}
                </span>
                <span className="font-label text-label-md text-[#E2BF73] uppercase tracking-[0.22em]">
                  {currentLevel.eyebrow}
                </span>
                <h3 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-[#FBF3E4]">
                  {currentLevel.title}
                </h3>
                <p className="font-body text-[15px] sm:text-body-lg text-[#DFC8A6] text-pretty">
                  {currentLevel.desc}
                </p>

                {currentLevel.spaces.length > 1 && (
                  <div className="pt-2 flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8B292]">
                      Featured Level Spaces
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {currentLevel.spaces.map((space, sIdx) => {
                        const isSpaceActive = sIdx === selectedSpaceIdx;
                        return (
                          <button
                            key={space.name}
                            type="button"
                            onClick={() => setSelectedSpaceIdx(sIdx)}
                            className={`min-h-[38px] px-3.5 py-2 rounded-sm font-label text-[10.5px] uppercase tracking-wider transition-colors cursor-pointer ${
                              isSpaceActive
                                ? 'btn-antique-gold text-[#140D08]'
                                : 'border border-[#C79F52]/35 bg-[#120E0A] text-[#DFC8A6] hover:border-[#E2BF73]'
                            }`}
                          >
                            {space.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-gutter-md border-t border-[#C79F52]/20 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-mono-md text-[#C8B292] uppercase">
                  Level {selectedIndex + 1} of {PRISM_LEVELS.length}
                </span>
                <a
                  href="#enquire"
                  onClick={(e) => handleSectionNavClick(e, '#enquire')}
                  className="inline-flex items-center min-h-[44px] font-label text-label-md text-[#E2BF73] uppercase tracking-widest hover:text-[#FBF3E4] transition-colors"
                >
                  Book Clubhouse Preview →
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
