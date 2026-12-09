import {useState} from 'react';
import {LOCATION_CATEGORIES, MAP_LANDMARKS} from '../data/epoqueData';
import {ArtDecoCorners} from './ArtDecoDetail';
import {Reveal} from './Reveal';

export function LocationSection() {
  const [selectedId, setSelectedId] = useState<string>('epoque');
  const activeLandmark =
    MAP_LANDMARKS.find((item) => item.id === selectedId) ?? MAP_LANDMARKS[0];

  return (
    <section
      id="location"
      className="py-14 sm:py-16 lg:py-section-lg surface-caramel-champagne text-[#24160E] border-t border-[#9B6334]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#9B6334] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg text-[#7D4B22] uppercase tracking-[0.2em]">
                The Address
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#24160E] text-debossed text-balance">
              Seamless Neopolis &amp; ORR connectivity.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md text-[#5C4434] text-pretty">
              Set in Neopolis, Kokapet, Godrej Epoque connects effortlessly via the Outer Ring Road
              (ORR) to Hyderabad&apos;s Financial District, HITEC City, top international schools,
              and super-specialty hospitals.
            </p>
          </div>
        </div>
        </Reveal>

        {/* Cartographic Champagne & Caramel Parchment Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <Reveal className="lg:col-span-7 flex" delayMs={60}>
            <div className="w-full relative plaque-champagne border border-[#9B6334]/40 rounded-sm p-4 sm:p-gutter-lg flex flex-col gap-gutter-md">
              <ArtDecoCorners tone="espresso" />
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-gutter-sm">
                <span className="font-label text-[10.5px] sm:text-label-md text-[#7D4B22] uppercase tracking-widest">
                  Neopolis, Kokapet · Interactive Map
                </span>
                <span className="font-mono text-[12px] sm:text-mono-md text-[#24160E] font-medium text-right">
                  {activeLandmark.label}
                </span>
              </div>

              <svg
                viewBox="0 0 640 360"
                className="w-full h-[220px] sm:h-[320px] lg:h-[340px] bg-[#FAF1E2] rounded-sm border border-[#9B6334]/30"
                role="img"
                aria-label="Location map of Godrej Epoque near Financial District Hyderabad"
              >
              <line x1="0" y1="90" x2="640" y2="90" stroke="#9B6334" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="0" y1="180" x2="640" y2="180" stroke="#9B6334" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="0" y1="270" x2="640" y2="270" stroke="#9B6334" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="160" y1="0" x2="160" y2="360" stroke="#9B6334" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="320" y1="0" x2="320" y2="360" stroke="#9B6334" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="480" y1="0" x2="480" y2="360" stroke="#9B6334" strokeOpacity="0.16" strokeWidth="1" />

              <path
                d="M 140 0 Q 250 180 420 360"
                fill="none"
                stroke="#9B6334"
                strokeOpacity="0.58"
                strokeWidth="2.2"
                strokeDasharray="6 4"
              />
              <line
                x1="255"
                y1="175"
                x2="540"
                y2="135"
                stroke="#5C3A1B"
                strokeOpacity="0.35"
                strokeWidth="1.5"
              />

              {MAP_LANDMARKS.map((landmark) => {
                const isSelected = landmark.id === selectedId;
                return (
                  <g
                    key={landmark.id}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={landmark.label}
                    onClick={() => setSelectedId(landmark.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(landmark.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <>
                        <circle
                          cx={landmark.cx}
                          cy={landmark.cy}
                          r={landmark.isPrimary ? 24 : 16}
                          fill="none"
                          stroke="#BD7F48"
                          strokeWidth="1.5"
                          className="animate-landmark-beacon"
                        />
                        <circle
                          cx={landmark.cx}
                          cy={landmark.cy}
                          r={landmark.isPrimary ? 24 : 16}
                          fill="#BD7F48"
                          fillOpacity="0.22"
                        />
                      </>
                    )}
                    <circle cx={landmark.cx} cy={landmark.cy} r={24} fill="transparent" />
                    <circle
                      cx={landmark.cx}
                      cy={landmark.cy}
                      r={landmark.isPrimary ? 8.5 : 6.5}
                      fill={isSelected || landmark.isPrimary ? '#9B5B2B' : '#3E271A'}
                    />
                    <text
                      x={landmark.textX}
                      y={landmark.textY}
                      fill={isSelected ? '#24160E' : '#5C4434'}
                      fontFamily={landmark.isPrimary ? 'Cormorant Garamond' : 'Manrope'}
                      fontSize={landmark.isPrimary ? 18 : 13}
                      fontWeight={landmark.isPrimary || isSelected ? 700 : 500}
                    >
                      {landmark.shortLabel}
                    </text>
                    {landmark.subLabel && (
                      <text
                        x={landmark.textX}
                        y={landmark.textY + 17}
                        fill="#9B5B2B"
                        fontFamily="Spline Sans Mono"
                        fontSize="11"
                      >
                        {landmark.subLabel}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

              {/* Touch-Friendly Mobile Landmark Selector Strip */}
              <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {MAP_LANDMARKS.map((landmark) => {
                  const isActive = landmark.id === selectedId;
                  return (
                    <button
                      key={landmark.id}
                      type="button"
                      onClick={() => setSelectedId(landmark.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-sm font-label text-[10.5px] uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#24160E] text-[#F5EAD5]'
                          : 'border border-[#9B6334]/40 bg-[#FAF1E2] text-[#5C4434]'
                      }`}
                    >
                      {landmark.shortLabel}
                    </button>
                  );
                })}
              </div>

              <p key={activeLandmark.id} className="font-body text-body-md text-[#5C4434] animate-hero-settle">
                {activeLandmark.driveNote}
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 flex" delayMs={120}>
            <div className="w-full flex flex-col justify-between border-t border-b border-[#9B6334]/35 py-2">
              {LOCATION_CATEGORIES.map((row) => (
                <div
                  key={row.category}
                  className="flex flex-col gap-1 py-4 border-b border-[#9B6334]/20 last:border-b-0"
                >
                  <span className="font-label text-label-md text-[#7D4B22] uppercase tracking-[0.2em]">
                    {row.category}
                  </span>
                  <p className="font-body text-body-md text-[#24160E]">{row.places}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
