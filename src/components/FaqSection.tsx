import {FAQ_ITEMS} from '../data/epoqueData';
import {ArtDecoDivider} from './ArtDecoDetail';
import {Reveal} from './Reveal';

export function FaqSection() {
  return (
    <section
      id="faq"
      className="py-14 sm:py-16 lg:py-section-lg surface-warm-champagne text-[#24160E] border-t border-[#9B6334]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <Reveal className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-[#9B6334] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg text-[#7D4B22] uppercase tracking-[0.2em]">
                Information &amp; Governance
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#24160E] text-debossed">
              Frequently asked questions.
            </h2>
            <ArtDecoDivider tone="espresso" className="w-40" />
            <p className="font-body text-body-md text-[#5C4434]">
              Key details on 3 &amp; 4 BHK floor plans, clubhouse amenities, Kokapet location, and
              Telangana RERA registration (P02400011291).
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-8" delayMs={90}>
          <div className="border-t border-b border-[#9B6334]/35">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group border-b border-[#9B6334]/20 last:border-b-0 py-2.5 sm:py-gutter-md"
              >
                <summary className="min-h-[48px] flex items-center justify-between gap-gutter-md py-1.5 cursor-pointer list-none text-[#24160E] [&::-webkit-details-marker]:hidden">
                  <span className="font-title text-[15px] sm:text-title-md font-medium">
                    {item.question}
                  </span>
                <span
                  className="material-symbols-outlined text-title-lg text-[#7D4B22] transition-transform duration-surface-enter group-open:rotate-45 shrink-0"
                  aria-hidden="true"
                >
                  add
                </span>
              </summary>
              <div className="pt-gutter-sm text-[#5C4434] max-w-prose">
                <p className="font-body text-body-md">{item.answer}</p>
              </div>
            </details>
          ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
