/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {lazy, Suspense, useEffect, useState} from 'react';
import {AmenitiesSection} from './components/AmenitiesSection';
import {ClubhouseSection} from './components/ClubhouseSection';
import {EnquiryPopupModal} from './components/EnquiryPopupModal';
import {
  type EnquiryConfigOption,
  type EnquiryInterestOption,
  EnquirySection,
} from './components/EnquirySection';
import {FaqSection} from './components/FaqSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import type {LightboxMedia} from './components/LightboxModal';
import {LocationSection} from './components/LocationSection';
import {MobileStickyCta} from './components/MobileStickyCta';
import {OverviewSection} from './components/OverviewSection';
import {ResidencesSection} from './components/ResidencesSection';
import {StorySection} from './components/StorySection';
import type {FloorplanVariant, GalleryItem} from './data/epoqueData';

const LightboxModal = lazy(() =>
  import('./components/LightboxModal').then((m) => ({default: m.LightboxModal}))
);
const LegalModal = lazy(() =>
  import('./components/LightboxModal').then((m) => ({default: m.LegalModal}))
);

export default function App() {
  const [singleLightboxMedia, setSingleLightboxMedia] = useState<LightboxMedia | null>(null);
  const [galleryBrowseState, setGalleryBrowseState] = useState<{
    items: GalleryItem[];
    index: number;
  } | null>(null);

  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [enquiryPopupOpen, setEnquiryPopupOpen] = useState(false);
  const [hasSubmittedEnquiry, setHasSubmittedEnquiry] = useState(false);

  const [enquiryPreset, setEnquiryPreset] = useState<{
    config: EnquiryConfigOption;
    interest: EnquiryInterestOption;
    nonce: number;
  }>({
    config: '3bhk-grande',
    interest: 'details',
    nonce: 0,
  });

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;
  }, []);

  function handleOpenFloorplanLightbox(floorplanVariant: FloorplanVariant, caption: string) {
    setGalleryBrowseState(null);
    setSingleLightboxMedia({floorplanVariant, caption});
  }

  function handleOpenGalleryItem(item: GalleryItem, visibleItems: GalleryItem[]) {
    setSingleLightboxMedia(null);
    const idx = visibleItems.findIndex((entry) => entry.id === item.id);
    setGalleryBrowseState({
      items: visibleItems,
      index: idx >= 0 ? idx : 0,
    });
  }

  function handleCloseLightbox() {
    setSingleLightboxMedia(null);
    setGalleryBrowseState(null);
  }

  function handleStepGallery(delta: number) {
    setGalleryBrowseState((prev) => {
      if (!prev || prev.items.length === 0) return prev;
      const nextIndex = (prev.index + delta + prev.items.length) % prev.items.length;
      return {...prev, index: nextIndex};
    });
  }

  function handleSelectEnquiryPreset(
    config: EnquiryConfigOption,
    interest: EnquiryInterestOption
  ) {
    setEnquiryPreset((prev) => ({
      config,
      interest,
      nonce: prev.nonce + 1,
    }));
  }

  const activeLightboxMedia: LightboxMedia | null = galleryBrowseState
    ? {
        src: galleryBrowseState.items[galleryBrowseState.index].src,
        caption: galleryBrowseState.items[galleryBrowseState.index].caption,
      }
    : singleLightboxMedia;

  useEffect(() => {
    if (enquiryPopupOpen || hasSubmittedEnquiry || activeLightboxMedia || legalModalType) {
      return;
    }

    let timerId: number;
    const schedulePopup = () => {
      timerId = window.setTimeout(() => {
        const inlineSection = document.getElementById('enquire');
        const activeEl = document.activeElement;
        if (inlineSection && activeEl && inlineSection.contains(activeEl)) {
          schedulePopup();
          return;
        }
        setEnquiryPopupOpen(true);
      }, 15000);
    };

    schedulePopup();
    return () => window.clearTimeout(timerId);
  }, [enquiryPopupOpen, hasSubmittedEnquiry, activeLightboxMedia, legalModalType]);

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5EAD5] overflow-x-clip">
      <Header />

      <main className="min-h-screen">
        <HeroSection />
        <StorySection />
        <OverviewSection />
        <ResidencesSection
          onOpenFloorplanLightbox={handleOpenFloorplanLightbox}
          onSelectEnquiryPreset={handleSelectEnquiryPreset}
        />
        <ClubhouseSection />
        <AmenitiesSection />
        <LocationSection />
        <GallerySection onOpenGalleryItem={handleOpenGalleryItem} />
        <EnquirySection
          presetConfig={enquiryPreset.config}
          presetInterest={enquiryPreset.interest}
          presetNonce={enquiryPreset.nonce}
          onSubmitted={() => setHasSubmittedEnquiry(true)}
        />
        <FaqSection />
      </main>

      <Footer onOpenLegalModal={(type) => setLegalModalType(type)} />

      {!activeLightboxMedia && !legalModalType && !enquiryPopupOpen && <MobileStickyCta />}

      <EnquiryPopupModal
        isOpen={enquiryPopupOpen && !activeLightboxMedia && !legalModalType}
        defaultConfig={enquiryPreset.config}
        defaultInterest={enquiryPreset.interest}
        onClose={() => setEnquiryPopupOpen(false)}
        onSubmitted={() => setHasSubmittedEnquiry(true)}
      />

      {activeLightboxMedia && (
        <Suspense fallback={null}>
          <LightboxModal
            media={activeLightboxMedia}
            hasNavigation={Boolean(galleryBrowseState && galleryBrowseState.items.length > 1)}
            onPrev={() => handleStepGallery(-1)}
            onNext={() => handleStepGallery(1)}
            onClose={handleCloseLightbox}
          />
        </Suspense>
      )}

      {legalModalType && (
        <Suspense fallback={null}>
          <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
        </Suspense>
      )}
    </div>
  );
}
