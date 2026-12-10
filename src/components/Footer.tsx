import {MessageSquare, Phone} from 'lucide-react';
import {CONFIG, VERBATIM_DISCLAIMER} from '../data';
import {track} from '../lib/track';

export function Footer() {
  return (
    <footer className="surface-ink border-t border-[#B69156]/25 pt-12 pb-24 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Project statutory block */}
          <div className="lg:col-span-7 flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.18em] text-[#B69156]">
              {CONFIG.developer}
            </p>
            <h2 className="font-display text-3xl text-[#F2EBD9]">{CONFIG.projectName}</h2>
            <p className="text-sm text-[#B5AA96]">{CONFIG.locationShort}</p>

            <div className="mt-3 pt-3 border-t border-[#B69156]/20 flex flex-col gap-1.5 text-xs text-[#F2EBD9] tabular-nums leading-relaxed">
              <p>Project TGRERA No. {CONFIG.reraNumber}</p>
              <p>HMDA Permit No. {CONFIG.hmdaPermitNumber}</p>
              <p>
                Website:{' '}
                <a
                  href={CONFIG.reraWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="footer_rera_link"
                  onClick={() => track('cta_click', {cta_id: 'footer_rera_link', location: 'footer'})}
                  className="text-[#EFE2C8] underline underline-offset-4 hover:text-white"
                >
                  {CONFIG.reraWebsiteLabel}
                </a>
              </p>
              <p className="text-[#B5AA96]">{CONFIG.siteAddress}</p>
            </div>
          </div>

          {/* Marketing partner block (kept separate from project RERA; no agent registration number) */}
          <div className="lg:col-span-5 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-[#B69156]/20 pt-6 lg:pt-0 lg:pl-8">
            <div className="flex items-center gap-3">
              <img
                src={CONFIG.brandLogos.konu}
                alt="KONU Proptech"
                width={32}
                height={32}
                className="h-8 w-8 object-contain shrink-0"
              />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#B69156]">
                  Marketing partner
                </p>
                <p className="text-base font-medium text-[#F2EBD9]">{CONFIG.marketingPartner}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
              <a
                href={CONFIG.contactPhoneHref}
                data-cta="footer_call"
                onClick={() => track('call_click', {cta_id: 'footer_call'})}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm text-[#EFE2C8] hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#B69156]" aria-hidden="true" />
                <span>Call {CONFIG.contactPhone}</span>
              </a>

              <a
                href={CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="footer_whatsapp"
                onClick={() => track('whatsapp_click', {cta_id: 'footer_whatsapp'})}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm text-[#EFE2C8] hover:text-white transition-colors tabular-nums"
              >
                <MessageSquare className="w-4 h-4 text-[#B69156]" aria-hidden="true" />
                <span>WhatsApp {CONFIG.contactPhone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Verbatim statutory disclaimer from Epoque_Flipchart.pdf page 1 */}
        <div className="border-t border-[#B69156]/20 pt-6">
          <p className="text-xs leading-relaxed text-[#B5AA96]">{VERBATIM_DISCLAIMER}</p>
        </div>
      </div>
    </footer>
  );
}
