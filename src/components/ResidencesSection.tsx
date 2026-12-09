import {ArrowRight, ZoomIn} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  type CampaignImage,
  CONFIG,
  IMAGES,
  PRICING_NOTES,
  UNIT_PLAN_NOTES,
  UNITS,
  type UnitType,
} from '../data';
import type {PreferredConfigOption} from '../lib/submitLead';
import {track} from '../lib/track';
import {SectionReveal} from './SectionReveal';

interface ResidencesSectionProps {
  initialConfig?: PreferredConfigOption;
  isUnlocked: boolean;
  onZoomPlan: (image: CampaignImage, title: string) => void;
  onRedirectToForm: (config: PreferredConfigOption, ctaId: string) => void;
}

export function ResidencesSection({
  initialConfig = '3 BHK Premium',
  isUnlocked,
  onZoomPlan,
  onRedirectToForm,
}: ResidencesSectionProps) {
  const [selectedId, setSelectedId] = useState<UnitType['id']>(() =>
    initialConfig.startsWith('4 BHK') ? '4bhk-grande' : '3bhk-premium'
  );

  useEffect(() => {
    const match = UNITS.find((u) => u.name === initialConfig);
    if (match) {
      setSelectedId(match.id);
    } else if (initialConfig === '4 BHK') {
      setSelectedId('4bhk-grande');
    }
  }, [initialConfig]);

  const activeUnit = UNITS.find((u) => u.id === selectedId) ?? UNITS[0];
  const planImage = IMAGES[activeUnit.imageKey];

  return (
    <section id="residences" className="surface-ivory py-14 sm:py-20 border-b border-[#1A1511]/15">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-2.5 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#2B2117]">
            Residences &amp; Floor Plans
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#1A1511]">
            Five 3 &amp; 4 BHK layouts built for space
          </h2>
          <p className="text-base leading-relaxed text-[#2B2117]">
            Explore verified RERA dimensions across every typology and enquire for complete
            cost sheets and clear architectural plans.
          </p>
        </div>

        {/* Unit layout selector tabs */}
        <div
          className="mt-7 flex flex-wrap gap-2 border-b border-[#1A1511]/15 pb-5"
          role="tablist"
          aria-label="Apartment configurations"
        >
          {UNITS.map((unit) => {
            const active = unit.id === activeUnit.id;
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-cta={`unit_tab_${unit.id}`}
                onClick={() => {
                  setSelectedId(unit.id);
                  track('cta_click', {cta_id: `unit_tab_${unit.id}`});
                  track('price_tile_view', {unit: unit.name});
                }}
                className={`min-h-[44px] px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors rounded-none cursor-pointer ${
                  active
                    ? 'bg-[#111111] border-[#111111] text-white font-semibold'
                    : 'bg-white border-neutral-300 text-[#111111] hover:border-[#111111]'
                }`}
              >
                {unit.name}
              </button>
            );
          })}
        </div>

        {/* Active layout specs + calm EOI summary + compact floor plan preview */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#1A1511]">
                {activeUnit.name}
              </h3>

              <dl className="mt-3.5 border-t border-[#1A1511]/15 divide-y divide-[#1A1511]/15">
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-[#2B2117]">RERA Carpet Area</dt>
                  <dd className="text-base font-medium text-[#1A1511] tabular-nums text-right">
                    {activeUnit.carpetArea}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-[#2B2117]">Balcony Area</dt>
                  <dd className="text-base font-medium text-[#1A1511] tabular-nums text-right">
                    {activeUnit.balconyArea}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-[#2B2117]">Utility Area</dt>
                  <dd className="text-base font-medium text-[#1A1511] tabular-nums text-right">
                    {activeUnit.utilityArea}
                  </dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-[#2B2117]">Saleable Area</dt>
                  <dd className="text-base font-medium text-[#1A1511] tabular-nums text-right">
                    {activeUnit.saleableArea}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Clear EOI Benefit Highlight + Compact "Know About Pricing" CTA */}
            <div className="bg-white border border-neutral-200 border-l-4 border-l-[#B69156] p-4 sm:p-5 flex flex-col gap-3 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#8F6825] font-medium">
                    EOI Benefit
                  </p>
                  <p className="mt-0.5 text-lg sm:text-xl font-medium text-[#1A1511] tabular-nums">
                    ₹{activeUnit.totalBenefit} Total Benefit
                  </p>
                  <p className="mt-0.5 text-xs text-[#2B2117] tabular-nums">
                    Includes ₹{activeUnit.eoiOffer} EOI Offer + ₹{activeUnit.spotOffer} 10% Spot Offer
                  </p>
                </div>

                {!isUnlocked && (
                  <button
                    type="button"
                    data-cta="residences_know_pricing"
                    onClick={() => {
                      track('cta_click', {
                        cta_id: 'residences_know_pricing',
                        unit: activeUnit.name,
                      });
                      onRedirectToForm(activeUnit.name, 'residences_know_pricing');
                    }}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 bg-[#161310] text-[#F5EAD5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#2B2219] transition-colors rounded-none cursor-pointer shrink-0"
                  >
                    <span>Know About Pricing</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {isUnlocked && (
                <div className="pt-3 border-t border-[#1A1511]/15 grid grid-cols-2 gap-4 text-sm tabular-nums">
                  <div>
                    <span className="block text-xs text-[#2B2117]">Base Price</span>
                    <span className="font-medium text-[#1A1511]">{activeUnit.originalPrice}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#2B2117]">New Offer Price</span>
                    <span className="text-base font-semibold text-[#1A1511]">
                      {activeUnit.priceFrom}
                    </span>
                  </div>
                </div>
              )}

              <p className="text-[11px] text-[#2B2117] leading-relaxed">
                {PRICING_NOTES.join(' ')}
              </p>
            </div>

            {isUnlocked && activeUnit.variants.length > 1 && (
              <div className="border-t border-[#1A1511]/15 pt-3">
                <p className="text-xs uppercase tracking-[0.14em] text-[#2B2117] mb-2">
                  Unit Variants in Plan
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-[#1A1511]/20 text-[#2B2117]">
                        <th className="py-1.5 pr-3 font-medium">Variant</th>
                        <th className="py-1.5 pr-3 font-medium">Carpet</th>
                        <th className="py-1.5 pr-3 font-medium">Balcony</th>
                        <th className="py-1.5 font-medium">Saleable</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1A1511]/10 text-[#1A1511]">
                      {activeUnit.variants.map((variant) => (
                        <tr key={variant.sourcePage}>
                          <td className="py-1.5 pr-3">{variant.sourcePage}</td>
                          <td className="py-1.5 pr-3">{variant.carpetSqFt}</td>
                          <td className="py-1.5 pr-3">{variant.balconySqFt}</td>
                          <td className="py-1.5">{variant.saleableSqFt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <ul className="border-t border-[#1A1511]/15 pt-3.5 flex flex-col gap-1 text-xs text-[#2B2117] leading-relaxed">
              {UNIT_PLAN_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          {/* Right: Compact Floor Plan Preview (softly blurred & clean without heavy modal blocks) */}
          <div className="lg:col-span-6 flex flex-col gap-2 lg:items-end">
            <div className="w-full max-w-[540px] flex flex-col gap-2">
              <div className="cutout-frame bg-white border border-[#1A1511]/20 p-3 sm:p-4 relative">
                <img
                  src={planImage.src}
                  alt={planImage.alt}
                  loading="lazy"
                  className={`w-full h-auto max-h-[240px] sm:max-h-[280px] object-contain mx-auto block transition-all duration-300 ${
                    isUnlocked ? 'blur-0 opacity-100' : 'blur-[5px] opacity-80 select-none pointer-events-none'
                  }`}
                />

                {isUnlocked ? (
                  <button
                    type="button"
                    data-cta="plan_zoom"
                    onClick={() => {
                      track('plan_zoom', {unit: activeUnit.name});
                      onZoomPlan(planImage, activeUnit.name);
                    }}
                    aria-label={`Zoom ${activeUnit.name} floor plan`}
                    className="mt-3 sm:mt-0 sm:absolute sm:right-3 sm:bottom-3 inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 bg-[#161310] text-[#F5EAD5] text-xs uppercase tracking-[0.14em] hover:bg-[#2B2219] transition-colors rounded-none cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tap to zoom</span>
                  </button>
                ) : (
                  <div className="absolute inset-0 bg-[#FAF6EE]/35 flex flex-col items-center justify-center p-4 text-center">
                    <button
                      type="button"
                      data-cta="residences_plans"
                      onClick={() => {
                        track('cta_click', {
                          cta_id: 'residences_plans',
                          unit: activeUnit.name,
                        });
                        onRedirectToForm(activeUnit.name, 'residences_plans');
                      }}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-[#161310] text-[#F5EAD5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#2B2219] transition-colors rounded-none cursor-pointer shadow-sm"
                    >
                      <span>View Clear Floor Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <a
                      href={CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="plan_whatsapp"
                      onClick={() => track('whatsapp_click', {cta_id: 'plan_whatsapp'})}
                      className="mt-2.5 text-xs uppercase tracking-[0.12em] text-[#1A1511] underline underline-offset-4 bg-[#FAF6EE]/90 px-2.5 py-1 hover:text-[#2B2117]"
                    >
                      Or get on WhatsApp
                    </a>
                  </div>
                )}

                {/* Subtle bottom-left bronze fold accent */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  className="pointer-events-none absolute left-0 bottom-0 w-10 h-10 sm:w-12 sm:h-12"
                >
                  <path d="M0 16C0 42.5 21.5 64 48 64H0V16Z" fill="#0B0A09" fillOpacity="0.1" />
                  <path
                    d="M0 24C4 43 21 60 40 64C32 54 27 42 26 28C16 28 7 26 0 24Z"
                    fill="#B69156"
                  />
                  <path
                    d="M0 24C7 26 16 28 26 28C21 37 22 48 31 59C16 53 4 40 0 24Z"
                    fill="#EFE2C8"
                  />
                </svg>
              </div>

              <p className="text-xs text-[#5C5143]">{planImage.caption}</p>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
