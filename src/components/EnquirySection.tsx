import {Calendar, MessageSquare, Phone} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {CONFIG} from '../data';
import type {LeadFormInput, PreferredConfigOption} from '../lib/submitLead';
import {track} from '../lib/track';
import {LeadEnquiryForm} from './LeadEnquiryForm';
import {SectionReveal} from './SectionReveal';

interface EnquirySectionProps {
  presetBhk: PreferredConfigOption;
  presetNonce: number;
  sourceCta?: string;
  sectionNameInputRef: React.RefObject<HTMLInputElement | null>;
  onVisibilityChange: (visible: boolean) => void;
  onUnlock?: (lead: LeadFormInput) => void;
}

export function EnquirySection({
  presetBhk,
  presetNonce,
  sourceCta,
  sectionNameInputRef,
  onVisibilityChange,
  onUnlock,
}: EnquirySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          onVisibilityChange(entry.isIntersecting);
        }
      },
      {threshold: 0.12}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onVisibilityChange]);

  function handleVisitClick() {
    track('visit_click', {cta_id: 'enquiry_visit'});
    sectionNameInputRef.current?.focus();
    sectionNameInputRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
  }

  return (
    <section ref={sectionRef} id="enquiry" className="surface-ink py-14 sm:py-20">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#B69156]">Enquire</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#F2EBD9]">
              Unlock pricing, EOI benefits &amp; floor plans
            </h2>
            <p className="text-base leading-relaxed text-[#B5AA96] max-w-lg">
              Submit your preferred configuration and call window. Submitting unlocks every unit
              plan and cost sheet breakup on this page, and a {CONFIG.marketingPartner} advisor
              will follow up with availability.
            </p>

            {/* 3 equal buttons: Call, WhatsApp, Book a site visit */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={CONFIG.contactPhoneHref}
                data-cta="enquiry_call"
                onClick={() => track('call_click', {cta_id: 'enquiry_call'})}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 border border-[#B69156]/45 text-[#F2EBD9] text-xs uppercase tracking-[0.12em] hover:border-[#EFE2C8] hover:text-white transition-colors rounded-none"
              >
                <Phone className="w-4 h-4 text-[#EFE2C8] shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="enquiry_whatsapp"
                onClick={() => track('whatsapp_click', {cta_id: 'enquiry_whatsapp'})}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 border border-[#B69156]/45 text-[#F2EBD9] text-xs uppercase tracking-[0.12em] hover:border-[#EFE2C8] hover:text-white transition-colors rounded-none"
              >
                <MessageSquare className="w-4 h-4 text-[#EFE2C8] shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                data-cta="enquiry_visit"
                onClick={handleVisitClick}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 border border-[#B69156]/45 text-[#F2EBD9] text-xs uppercase tracking-[0.12em] hover:border-[#EFE2C8] hover:text-white transition-colors rounded-none cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#EFE2C8] shrink-0" aria-hidden="true" />
                <span>Book a site visit</span>
              </button>
            </div>

            <p className="text-xs text-[#B5AA96] tabular-nums">
              Direct line: {CONFIG.contactPhone} · {CONFIG.marketingPartner}
            </p>
          </div>

          <div className="lg:col-span-6">
            <LeadEnquiryForm
              variant="section"
              presetBhk={presetBhk}
              presetNonce={presetNonce}
              sourceCta={sourceCta}
              inputRef={sectionNameInputRef}
              onSuccess={onUnlock}
            />
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
