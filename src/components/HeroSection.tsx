import {ArrowRight, Download} from 'lucide-react';
import {CONFIG, IMAGE_CAPTION_STANDARD} from '../data';
import {assetUrl} from '../lib/assetUrl';
import {track} from '../lib/track';

interface HeroSectionProps {
  onOpenEnquiry: (ctaId: string) => void;
}

export function HeroSection({onOpenEnquiry}: HeroSectionProps) {
  function handleScrollToResidences() {
    track('cta_click', {cta_id: 'hero_desktop_explore', viewport: 'desktop'});
    const target = document.getElementById('residences');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  return (
    <section
      id="hero"
      className="surface-hero relative min-h-[calc(100dvh-64px)] flex flex-col justify-between pt-5 sm:pt-7 md:pt-8 pb-[72px] lg:pb-0 overflow-hidden border-b border-[#B69156]/25"
    >
      {/* ================= PHONE VIEW (< md): Visual-first minimal layout ================= */}
      <div className="md:hidden max-w-md w-full mx-auto px-5 flex-1 flex flex-col justify-between gap-3">
        {/* Clean compact top title block */}
        <div className="text-center pt-1">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B69156]">
            Neopolis, Kokapet
          </p>
          <h1 className="mt-1.5 font-display text-[44px] leading-[1.02] text-[#F2EBD9]">
            {CONFIG.projectName}
          </h1>
          <p className="mt-2.5 text-xs tracking-[0.06em] text-[#D7CCB8] tabular-nums">
            3 &amp; 4 BHK · 5.02 Acres · From{' '}
            <span className="text-[#EFE2C8] font-medium">{CONFIG.startingPrice}</span>
          </p>
        </div>

        {/* Dominant Arched Twin-Tower Cutout Centerpiece */}
        <div className="relative flex flex-col items-center justify-end my-auto">
          <div className="relative w-full max-w-[360px] mx-auto flex flex-col items-center pt-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-0 bottom-5 rounded-t-full border-t border-x border-[#B69156]/50"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(182, 145, 86, 0.22) 0%, rgba(182, 145, 86, 0.05) 55%, transparent 78%)',
              }}
            />

            <img
              src={assetUrl('/assets/aistudio/epoque_twin_towers_cutout.webp')}
              alt="Godrej Epoque Art Deco twin towers cutout in Neopolis, Kokapet"
              width={853}
              height={533}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="relative z-10 w-full max-w-[340px] h-auto max-h-[38dvh] object-contain object-bottom block mx-auto"
            />

            {/* Single quiet anchored architectural ribbon at base of towers */}
            <div className="relative z-20 -mt-3 px-4 py-1.5 bg-[#0B0A09]/95 border border-[#B69156]/55 text-center">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#EFE2C8] tabular-nums">
                Two Art Deco Towers · The Grand Prism
              </span>
            </div>
          </div>

          <p className="mt-2 text-[10px] text-[#B5AA96] text-center">{IMAGE_CAPTION_STANDARD}</p>
        </div>

        {/* Side-by-side compact action buttons + quiet RERA */}
        <div className="flex flex-col gap-2.5 pb-1">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              data-cta="hero_mobile_explore"
              onClick={() => {
                track('cta_click', {cta_id: 'hero_mobile_explore', viewport: 'mobile'});
                const target = document.getElementById('residences');
                if (target) target.scrollIntoView({behavior: 'smooth', block: 'start'});
              }}
              className="btn-champagne inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 text-xs uppercase tracking-[0.12em] font-medium transition-colors rounded-none cursor-pointer"
            >
              <span>View Plans</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-cta="hero_mobile_cost_sheet"
              onClick={() => {
                track('cta_click', {cta_id: 'hero_mobile_cost_sheet', viewport: 'mobile'});
                onOpenEnquiry('hero_mobile_cost_sheet');
              }}
              className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 border border-[#B69156]/55 text-[#EFE2C8] text-xs uppercase tracking-[0.12em] hover:border-[#EFE2C8] hover:text-white transition-colors rounded-none cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Cost Sheet</span>
            </button>
          </div>

          <p className="text-[10px] text-[#B5AA96] text-center tabular-nums">
            Project TGRERA No. {CONFIG.reraNumber} · {CONFIG.reraWebsiteLabel}
          </p>
        </div>
      </div>

      {/* ================= TABLET & DESKTOP VIEW (>= md): Clean uncluttered editorial split ================= */}
      <div className="hidden md:flex max-w-7xl w-full mx-auto px-6 lg:px-10 flex-1 items-stretch">
        <div className="grid grid-cols-12 gap-6 lg:gap-12 w-full items-stretch">
          <div className="col-span-6 lg:col-span-5 flex flex-col justify-center gap-7 py-10">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#B69156]">
                Neopolis, Kokapet · Hyderabad
              </p>
              <h1 className="mt-2.5 font-display text-[52px] lg:text-[68px] xl:text-[78px] leading-[0.98] text-[#F2EBD9]">
                {CONFIG.projectName}
              </h1>
              <p className="mt-3 text-sm tracking-[0.14em] uppercase text-[#D7CCB8]">
                Godrej Properties · A Life Cast in Gold
              </p>
            </div>

            {/* Unified 3-column Spec & Highlight Grid (no prose, no pill clutter) */}
            <dl className="grid grid-cols-3 border-y border-[#B69156]/25 py-4 gap-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#B5AA96]">From</dt>
                <dd className="mt-1 text-lg lg:text-xl font-medium text-[#EFE2C8] tabular-nums">
                  {CONFIG.startingPrice}
                </dd>
                <dd className="mt-0.5 text-[11px] text-[#B5AA96]">Indicative Base Price</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#B5AA96]">Residences</dt>
                <dd className="mt-1 text-lg lg:text-xl text-[#F2EBD9] tabular-nums">
                  3 &amp; 4 BHK
                </dd>
                <dd className="mt-0.5 text-[11px] text-[#B5AA96]">Two Art Deco Towers</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#B5AA96]">Estate</dt>
                <dd className="mt-1 text-lg lg:text-xl text-[#F2EBD9] tabular-nums">5.02 Acres</dd>
                <dd className="mt-0.5 text-[11px] text-[#B5AA96]">The Grand Prism Club</dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                data-cta="hero_desktop_explore"
                onClick={handleScrollToResidences}
                className="btn-champagne inline-flex items-center justify-center gap-2 min-h-[48px] px-6 text-xs uppercase tracking-[0.15em] font-medium transition-colors rounded-none cursor-pointer whitespace-nowrap"
              >
                <span>Explore Residences &amp; Plans</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-cta="hero_desktop_cost_sheet"
                onClick={() => {
                  track('cta_click', {cta_id: 'hero_desktop_cost_sheet', viewport: 'desktop'});
                  onOpenEnquiry('hero_desktop_cost_sheet');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 border border-[#B69156]/55 text-[#EFE2C8] text-xs uppercase tracking-[0.15em] hover:border-[#EFE2C8] hover:text-white transition-colors rounded-none cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Unlock Cost Sheet</span>
              </button>
            </div>

            <p className="lg:hidden text-xs text-[#B5AA96] tabular-nums">
              Project TGRERA No. {CONFIG.reraNumber} · {CONFIG.reraWebsiteLabel}
            </p>
          </div>

          <div className="col-span-6 lg:col-span-7 relative flex flex-col justify-end items-center pt-4">
            <div className="relative w-full max-w-[660px] flex-1 flex flex-col justify-end items-center px-3 lg:px-6 pt-8 lg:pt-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 lg:inset-x-4 top-2 bottom-0 rounded-t-full border-t border-x border-[#B69156]/55 overflow-hidden"
                style={{
                  background:
                    'radial-gradient(ellipse 75% 65% at 50% 55%, rgba(182, 145, 86, 0.22) 0%, rgba(182, 145, 86, 0.05) 55%, transparent 80%)',
                }}
              >
                <div className="absolute inset-2.5 rounded-t-full border-t border-x border-[#B69156]/25" />
              </div>

              <figure className="relative z-10 w-full flex flex-col items-center">
                <img
                  src={assetUrl('/assets/aistudio/epoque_twin_towers_cutout.webp')}
                  alt="Godrej Epoque Art Deco twin towers cutout in Neopolis, Kokapet"
                  width={853}
                  height={533}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full max-w-[580px] h-auto max-h-[calc(100dvh-160px)] lg:max-h-[calc(100dvh-136px)] object-contain object-bottom block mx-auto"
                />
                <figcaption className="w-full text-right pb-3 pt-1 text-xs text-[#B5AA96]">
                  {IMAGE_CAPTION_STANDARD}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
