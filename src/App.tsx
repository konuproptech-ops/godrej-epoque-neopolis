import {useCallback, useEffect, useRef, useState} from 'react';
import {ClubhouseOutdoorsSection} from './components/ClubhouseOutdoorsSection';
import {EnquiryModal} from './components/EnquiryModal';
import {EnquirySection} from './components/EnquirySection';
import {FaqSection} from './components/FaqSection';
import {Footer} from './components/Footer';
import {GallerySlideshowSection} from './components/GallerySlideshowSection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LocationGodrejSection} from './components/LocationGodrejSection';
import {MobileStickyBar} from './components/MobileStickyBar';
import {PlanZoomModal} from './components/PlanZoomModal';
import {ResidencesSection} from './components/ResidencesSection';
import {ThankYouPage} from './components/ThankYouPage';
import type {CampaignImage} from './data';
import type {LeadFormInput, PreferredConfigOption} from './lib/submitLead';
import {track} from './lib/track';

const STORAGE_KEY = 'epoque_lead_submission';
const HOME_TITLE = 'Godrej Epoque | Neopolis, Hyderabad';
const THANK_YOU_TITLE = 'Thank You | Godrej Epoque — Neopolis, Hyderabad';

function isThankYouPath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/thank-you';
}

function readStoredLead(): {lead: LeadFormInput | null; isUnlocked: boolean} {
  if (typeof window === 'undefined') return {lead: null, isUnlocked: false};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {lead: null, isUnlocked: false};
    const parsed = JSON.parse(raw) as {lead?: LeadFormInput; isUnlocked?: boolean};
    return {
      lead: parsed.lead ?? null,
      isUnlocked: Boolean(parsed.isUnlocked),
    };
  } catch {
    return {lead: null, isUnlocked: false};
  }
}

function getInitialConfigFromUrl(): PreferredConfigOption {
  if (typeof window === 'undefined') return '3 BHK Premium';
  const param = new URLSearchParams(window.location.search).get('bhk')?.trim();
  return param === '4' ? '4 BHK Grande' : '3 BHK Premium';
}

export default function App() {
  const initialOnThankYou =
    typeof window !== 'undefined' && isThankYouPath(window.location.pathname);
  const initialStored = readStoredLead();

  const [presetConfig, setPresetConfig] = useState<PreferredConfigOption>(getInitialConfigFromUrl);
  const [presetNonce, setPresetNonce] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(
    initialStored.isUnlocked || initialOnThankYou
  );
  const [submittedLead, setSubmittedLead] = useState<LeadFormInput | null>(initialStored.lead);
  const [showThankYou, setShowThankYou] = useState<boolean>(initialOnThankYou);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquirySourceCta, setEnquirySourceCta] = useState<string>('direct');
  const [zoomedPlan, setZoomedPlan] = useState<{image: CampaignImage; title: string} | null>(
    null
  );
  const [enquirySectionVisible, setEnquirySectionVisible] = useState(false);
  const [popupCycleNonce, setPopupCycleNonce] = useState(0);

  const sectionNameInputRef = useRef<HTMLInputElement | null>(null);
  const hasShownFirstPopupRef = useRef(false);

  useEffect(() => {
    setPresetConfig(getInitialConfigFromUrl());
  }, []);

  // Keep browser document.title & back/forward history synced with / vs /thank-you
  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.title = showThankYou ? THANK_YOU_TITLE : HOME_TITLE;
  }, [showThankYou]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    function handlePopState() {
      const onThankYou = isThankYouPath(window.location.pathname);
      setShowThankYou(onThankYou);
      if (onThankYou) {
        setIsUnlocked(true);
      }
      document.title = onThankYou ? THANK_YOU_TITLE : HOME_TITLE;
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track when any enquiry modal has opened so subsequent popups use the 15s interval
  useEffect(() => {
    if (enquiryModalOpen) {
      hasShownFirstPopupRef.current = true;
    }
  }, [enquiryModalOpen]);

  // First popup appears within 10 seconds (8s); subsequent popups appear every 15 seconds until submitted
  useEffect(() => {
    if (isUnlocked || showThankYou || enquiryModalOpen || zoomedPlan) return;

    const isFirst = !hasShownFirstPopupRef.current;
    const delayMs = isFirst ? 8000 : 15000;

    const timer = window.setTimeout(() => {
      const typingInPageForm = Boolean(document.activeElement?.closest('#enquiry'));
      if (typingInPageForm) {
        setPopupCycleNonce((n) => n + 1);
        return;
      }
      hasShownFirstPopupRef.current = true;
      setEnquirySourceCta(isFirst ? 'timed_popup_initial' : 'timed_popup_15s');
      setEnquiryModalOpen(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [isUnlocked, showThankYou, enquiryModalOpen, zoomedPlan, popupCycleNonce]);

  const handleOpenEnquiry = useCallback((ctaId: string, config?: PreferredConfigOption) => {
    if (config) {
      setPresetConfig(config);
      setPresetNonce((n) => n + 1);
    }
    setEnquirySourceCta(ctaId);
    setEnquiryModalOpen(true);
  }, []);

  const handleRedirectToForm = useCallback((config: PreferredConfigOption, ctaId: string) => {
    setPresetConfig(config);
    setPresetNonce((n) => n + 1);
    setEnquirySourceCta(ctaId);
    const target = document.getElementById('enquiry');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      window.setTimeout(() => {
        sectionNameInputRef.current?.focus({preventScroll: true});
      }, 450);
    } else {
      setEnquiryModalOpen(true);
    }
  }, []);

  const handleUnlock = useCallback((lead: LeadFormInput) => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({lead, isUnlocked: true})
        );
      } catch {
        // Ignore private browsing quota errors
      }

      if (!isThankYouPath(window.location.pathname)) {
        const search = window.location.search || '';
        window.history.pushState({view: 'thank-you'}, '', `/thank-you${search}`);
      }
      document.title = THANK_YOU_TITLE;
      track('page_view', {
        page_path: '/thank-you',
        page_location: window.location.href,
        page_title: THANK_YOU_TITLE,
        bhk: lead.bhk,
        source_cta: lead.sourceCta || 'direct_form',
      });
      window.scrollTo({top: 0, behavior: 'instant'});
    }

    setIsUnlocked(true);
    setSubmittedLead(lead);
    setEnquiryModalOpen(false);
    setShowThankYou(true);
  }, []);

  const navigateToHome = useCallback((scrollTargetId?: string) => {
    if (typeof window !== 'undefined') {
      if (isThankYouPath(window.location.pathname)) {
        const search = window.location.search || '';
        window.history.pushState({view: 'home'}, '', `/${search}`);
      }
      document.title = HOME_TITLE;
    }
    setShowThankYou(false);

    if (scrollTargetId) {
      window.setTimeout(() => {
        document.getElementById(scrollTargetId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 80);
    } else if (typeof window !== 'undefined') {
      window.scrollTo({top: 0, behavior: 'instant'});
    }
  }, []);

  if (showThankYou) {
    return (
      <ThankYouPage
        lead={submittedLead}
        onViewUnlockedPlans={() => navigateToHome('residences')}
        onBackToSite={() => navigateToHome()}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5F4F0] font-sans overflow-x-clip">
      <Header onOpenEnquiry={(ctaId) => handleOpenEnquiry(ctaId)} />

      <main>
        {/* 1. Hero (Ink — architectural cutout showcase, zero inline form) */}
        <HeroSection onOpenEnquiry={(ctaId) => handleOpenEnquiry(ctaId)} />

        {/* 2. Residences (Textured Champagne Limestone — cost sheet card, compact blurred plan & form redirect) */}
        <ResidencesSection
          initialConfig={presetConfig}
          isUnlocked={isUnlocked}
          onZoomPlan={(image, title) => setZoomedPlan({image, title})}
          onRedirectToForm={handleRedirectToForm}
        />

        {/* 3. Clubhouse + Outdoors (Ink) */}
        <ClubhouseOutdoorsSection onEnquire={(ctaId) => handleOpenEnquiry(ctaId)} />

        {/* 4. Visual Portfolio Slideshow & Floating Reel (Textured Champagne Limestone — all 21 renders) */}
        <GallerySlideshowSection onEnquire={(ctaId) => handleOpenEnquiry(ctaId)} />

        {/* 5. Location & Connectivity (Ink) */}
        <LocationGodrejSection onBookVisit={(ctaId) => handleOpenEnquiry(ctaId)} />

        {/* 6. Why Godrej + FAQ (Textured Champagne Limestone) */}
        <FaqSection />

        {/* 7. Dedicated Enquiry (Ink) */}
        <EnquirySection
          presetBhk={presetConfig}
          presetNonce={presetNonce}
          sourceCta={enquirySourceCta}
          sectionNameInputRef={sectionNameInputRef}
          onVisibilityChange={setEnquirySectionVisible}
          onUnlock={handleUnlock}
        />
      </main>

      {/* 8. Footer (Ink) */}
      <Footer />

      <MobileStickyBar
        hidden={enquiryModalOpen || Boolean(zoomedPlan) || enquirySectionVisible}
        onGetPrice={() => handleOpenEnquiry('sticky_get_price')}
      />

      <EnquiryModal
        isOpen={enquiryModalOpen}
        presetBhk={presetConfig}
        presetNonce={presetNonce}
        sourceCta={enquirySourceCta}
        onUnlock={handleUnlock}
        onClose={() => setEnquiryModalOpen(false)}
      />

      <PlanZoomModal plan={zoomedPlan} onClose={() => setZoomedPlan(null)} />
    </div>
  );
}
