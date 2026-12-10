import {Minus, Plus} from 'lucide-react';
import {useState} from 'react';
import {FAQS, WHY_GODREJ} from '../data';
import {track} from '../lib/track';
import {SectionReveal} from './SectionReveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="surface-ivory py-14 sm:py-20">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Why Godrej Trust Heritage */}
        <div id="why-godrej" className="pb-14 border-b border-[#1A1511]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#2B2117]">
                {WHY_GODREJ.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#1A1511]">
                {WHY_GODREJ.headline}
              </h2>
              <p className="text-base leading-relaxed text-[#1A1511]">{WHY_GODREJ.body}</p>
              <p className="text-xs leading-relaxed text-[#2B2117] pt-2">
                {WHY_GODREJ.footnote}
              </p>
            </div>

            <div className="lg:col-span-6 border-t border-[#1A1511]/20 pt-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#2B2117]">
                Other Hyderabad Addresses
              </p>
              <ul className="mt-4 divide-y divide-[#1A1511]/15">
                {WHY_GODREJ.hyderabadProjects.map((project) => (
                  <li key={project} className="py-3 text-base text-[#1A1511]">
                    {project}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Questions & Answers */}
        <div className="mt-14 max-w-4xl">
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#2B2117]">FAQ</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1A1511]">
              Questions &amp; answers
            </h2>
          </div>

          <div className="mt-8 border-t border-[#1A1511]/20 divide-y divide-[#1A1511]/15">
            {FAQS.map((item, idx) => {
              const expanded = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    data-cta={`faq_item_${idx}`}
                    onClick={() => {
                      const nextExpanded = !expanded;
                      setOpenIndex(expanded ? null : idx);
                      track('cta_click', {
                        cta_id: `faq_item_${idx}`,
                        question_index: idx,
                        question: item.question,
                        state: nextExpanded ? 'open' : 'close',
                        location: 'faq',
                      });
                    }}
                    className="w-full min-h-[54px] py-4 flex items-center justify-between gap-4 text-left text-base sm:text-lg text-[#1A1511] hover:text-[#2B2117] transition-colors rounded-none cursor-pointer"
                  >
                    <span>{item.question}</span>
                    {expanded ? (
                      <Minus className="w-4 h-4 shrink-0 text-[#2B2117]" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4 shrink-0 text-[#2B2117]" aria-hidden="true" />
                    )}
                  </button>
                  {expanded && (
                    <div className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#2B2117]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
