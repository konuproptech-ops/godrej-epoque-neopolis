import {ArrowRight, CheckCircle2, MessageSquare, Phone} from 'lucide-react';
import {CONFIG} from '../data';
import type {LeadFormInput} from '../lib/submitLead';
import {track} from '../lib/track';

interface ThankYouPageProps {
  lead: LeadFormInput | null;
  onViewUnlockedPlans: () => void;
  onBackToSite: () => void;
}

export function ThankYouPage({lead, onViewUnlockedPlans, onBackToSite}: ThankYouPageProps) {
  const greeting = lead?.name?.trim() ? `Thank you, ${lead.name.trim()}.` : 'Thank you for your interest.';

  return (
    <div className="min-h-screen surface-ink flex flex-col justify-between py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-2xl w-full mx-auto my-auto">
        {/* Luxury Co-Branded Presentation Card */}
        <div className="bg-[#FAF6EE] border border-[#B69156]/60 border-t-4 border-t-[#B69156] p-6 sm:p-10 text-[#14110E] shadow-2xl">
          {/* Top Co-Branded Logo Header: Godrej Epoque + Godrej Properties + KONU Marketing Partner */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2D6C1]">
            <div className="flex items-center gap-3 sm:gap-4">
              <img
                src={CONFIG.brandLogos.epoque}
                alt="Godrej Epoque"
                width={108}
                height={56}
                className="h-8 sm:h-9 w-auto object-contain"
              />
              <span className="h-6 w-px bg-[#D4C7B2]" aria-hidden="true" />
              <img
                src={CONFIG.brandLogos.godrejProperty}
                alt="Godrej Properties"
                width={110}
                height={40}
                className="h-7 sm:h-8 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="flex items-center gap-2">
              <img
                src={CONFIG.brandLogos.konu}
                alt="KONU Proptech"
                width={26}
                height={26}
                className="h-6 w-6 object-contain shrink-0"
              />
              <div className="flex flex-col leading-[1.05] text-[10px] uppercase tracking-[0.08em] text-[#5C5143]">
                <span>Marketing</span>
                <span>Partner</span>
              </div>
            </div>
          </div>

          {/* Confirmation Badge & Headline */}
          <div className="pt-6 sm:pt-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EFE5D4] border border-[#B69156]/50 text-[#8F6825]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.16em] font-medium">
                Enquiry Received · Access Unlocked
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.08] text-[#14110E]">
              {greeting}
            </h1>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A3F32] max-w-xl">
              Your enquiry for <strong className="font-medium text-[#14110E]">{CONFIG.projectName}</strong>{' '}
              in {CONFIG.locationShort} is confirmed. A {CONFIG.marketingPartner} advisor will
              connect with you shortly with complete availability and pricing details.
            </p>
          </div>

          {/* Submitted Details Summary Ledger */}
          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#E2D6C1] py-4 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.12em] text-[#5C5143]">
                {lead ? 'Configuration' : 'Project'}
              </dt>
              <dd className="mt-0.5 font-medium text-[#14110E]">
                {lead ? lead.bhk : `${CONFIG.projectName}, Neopolis`}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.12em] text-[#5C5143]">
                {lead ? 'Mobile Number' : 'Advisor Line'}
              </dt>
              <dd className="mt-0.5 font-medium text-[#14110E] tabular-nums">
                {lead ? `+91 ${lead.phone}` : CONFIG.contactPhone}
              </dd>
            </div>
          </dl>

          {/* Instant Next Steps */}
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              data-cta="thankyou_view_unlocked"
              onClick={() => {
                track('cta_click', {cta_id: 'thankyou_view_unlocked', location: 'thank_you'});
                onViewUnlockedPlans();
              }}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-[#161310] text-[#FAF6EE] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#2B2219] transition-colors rounded-none cursor-pointer"
            >
              <span>View Cost Sheet &amp; Configurations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="thankyou_whatsapp"
                onClick={() => track('whatsapp_click', {cta_id: 'thankyou_whatsapp'})}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 bg-white border border-[#CFC3AF] text-[#14110E] text-xs uppercase tracking-[0.12em] hover:border-[#14110E] transition-colors rounded-none"
              >
                <MessageSquare className="w-4 h-4 text-[#8F6825]" aria-hidden="true" />
                <span>WhatsApp Advisor</span>
              </a>

              <a
                href={CONFIG.contactPhoneHref}
                data-cta="thankyou_call"
                onClick={() => track('call_click', {cta_id: 'thankyou_call'})}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 bg-white border border-[#CFC3AF] text-[#14110E] text-xs uppercase tracking-[0.12em] hover:border-[#14110E] transition-colors rounded-none tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#8F6825]" aria-hidden="true" />
                <span>Call {CONFIG.contactPhone}</span>
              </a>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E2D6C1] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5143]">
            <button
              type="button"
              data-cta="thankyou_return_home"
              onClick={() => {
                track('cta_click', {cta_id: 'thankyou_return_home', location: 'thank_you'});
                onBackToSite();
              }}
              className="underline underline-offset-4 hover:text-[#14110E] cursor-pointer"
            >
              ← Return to Home Page
            </button>
            <span className="tabular-nums">
              Project TGRERA No. {CONFIG.reraNumber} · {CONFIG.reraWebsiteLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Separate Marketing Partner & Regulatory Footer Line */}
      <div className="max-w-2xl w-full mx-auto pt-6 text-center text-[11px] text-[#B5AA96] leading-relaxed">
        <p>
          {CONFIG.projectName} · HMDA Permit No. {CONFIG.hmdaPermitNumber} · Marketing partner:{' '}
          {CONFIG.marketingPartner}
        </p>
      </div>
    </div>
  );
}
