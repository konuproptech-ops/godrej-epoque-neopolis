import {MessageSquare, Phone} from 'lucide-react';
import {CONFIG} from '../data';
import {track} from '../lib/track';

interface MobileStickyBarProps {
  hidden: boolean;
  onGetPrice: () => void;
}

export function MobileStickyBar({hidden, onGetPrice}: MobileStickyBarProps) {
  if (hidden) return null;

  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B0A09] border-t border-[#B69156]/35"
      style={{paddingBottom: 'env(safe-area-inset-bottom)'}}
    >
      <div className="grid grid-cols-3 h-14">
        <a
          href={CONFIG.contactPhoneHref}
          data-cta="sticky_call"
          onClick={() => track('call_click', {cta_id: 'sticky_call'})}
          className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.1em] text-[#F2EBD9] border-r border-[#B69156]/25 active:bg-[#1E140E]"
        >
          <Phone className="w-4 h-4 text-[#EFE2C8]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="sticky_whatsapp"
          onClick={() => track('whatsapp_click', {cta_id: 'sticky_whatsapp'})}
          className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.1em] text-[#F2EBD9] border-r border-[#B69156]/25 active:bg-[#1E140E]"
        >
          <MessageSquare className="w-4 h-4 text-[#EFE2C8]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          data-cta="sticky_get_price"
          onClick={() => {
            track('cta_click', {cta_id: 'sticky_get_price'});
            onGetPrice();
          }}
          className="btn-champagne inline-flex items-center justify-center text-xs uppercase tracking-[0.1em] font-medium rounded-none cursor-pointer"
        >
          Get Price
        </button>
      </div>
    </div>
  );
}
