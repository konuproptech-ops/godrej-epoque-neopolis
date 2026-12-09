import {useEffect} from 'react';
import type {FloorplanVariant} from '../data/epoqueData';
import {ArchitecturalFloorPlan} from './ArchitecturalFloorPlan';
import {ArtDecoCorners} from './ArtDecoDetail';
import {SafeImage} from './SafeImage';

export interface LightboxMedia {
  src?: string;
  floorplanVariant?: FloorplanVariant;
  caption: string;
}

interface LightboxModalProps {
  media: LightboxMedia | null;
  hasNavigation?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
}

export function LightboxModal({
  media,
  hasNavigation = false,
  onPrev,
  onNext,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    if (!media) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (hasNavigation && e.key === 'ArrowLeft') onPrev?.();
      if (hasNavigation && e.key === 'ArrowRight') onNext?.();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [media, hasNavigation, onPrev, onNext, onClose]);

  if (!media) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080706]/94 backdrop-blur-md flex items-center justify-center p-3 sm:p-gutter-lg lg:p-gutter-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged view"
      onClick={onClose}
    >
      <div
        className="max-w-5xl w-full flex flex-col gap-3 sm:gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 sm:gap-gutter-md">
          <span className="font-headline text-[16px] sm:text-headline-sm leading-snug text-[#FBF3E4]">
            {media.caption}
          </span>
          <div className="flex items-center gap-gutter-sm shrink-0">
            {hasNavigation && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous image"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#C79F52]/50 text-[#F5EAD5] hover:border-[#E2BF73] hover:text-[#E2BF73] cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next image"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#C79F52]/50 text-[#F5EAD5] hover:border-[#E2BF73] hover:text-[#E2BF73] cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#C79F52]/50 text-[#F5EAD5] hover:border-[#E2BF73] hover:text-[#E2BF73] cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {media.floorplanVariant ? (
          <ArchitecturalFloorPlan
            variant={media.floorplanVariant}
            className="w-full aspect-[820/460] sm:aspect-auto sm:h-[65vh] sm:max-h-[600px]"
          />
        ) : (
          <SafeImage
            src={media.src ?? ''}
            alt={media.caption}
            loading="eager"
            className="w-full max-h-[75vh] object-contain rounded-sm bg-[#120F0C]"
          />
        )}
      </div>
    </div>
  );
}

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({type, onClose}: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080706]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-label={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full max-h-[85dvh] overflow-y-auto plaque-brushed-bronze border border-[#C79F52]/40 rounded-sm p-5 sm:p-gutter-xl flex flex-col gap-gutter-md shadow-[0_32px_70px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        <ArtDecoCorners tone="gold" />
        <div className="flex items-center justify-between border-b border-[#C79F52]/25 pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#E2BF73] uppercase tracking-[0.22em]">
              Godrej Epoque · Governance
            </span>
            <h3 className="font-headline text-headline-md text-[#FBF3E4]">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#C79F52]/50 text-[#F5EAD5] hover:border-[#E2BF73] hover:text-[#E2BF73] cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="font-body text-body-md text-[#DFC8A6] flex flex-col gap-gutter-sm">
          {isPrivacy ? (
            <>
              <p>
                Contact details submitted through the Godrej Epoque Private Client Desk (including
                name, mobile number, email address, and residence preferences) are used solely by
                Konu Proptech and its authorised representatives to provide project brochures,
                floor plans, and site visit scheduling.
              </p>
              <p>
                Your information is handled in accordance with applicable data protection standards
                and is never sold to third-party brokers.
              </p>
            </>
          ) : (
            <>
              <p>
                Godrej Epoque is registered under Telangana RERA (Registration Number:
                P02400011291). All architectural renders, unit layouts, dimensions, and clubhouse
                specifications depicted are artistic impressions and indicative representations.
              </p>
              <p>
                Final specifications, RERA carpet areas, and allotment terms shall be governed
                exclusively by the Agreement for Sale executed between the allottee and the
                developer.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
