import {useEffect, useState} from 'react';
import {handleSectionNavClick} from '../utils/scrollToSection';

export function MobileStickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const y = window.scrollY;
      const enquireEl = document.getElementById('enquire');
      let nearEnquiry = false;
      if (enquireEl) {
        const rect = enquireEl.getBoundingClientRect();
        nearEnquiry = rect.top < window.innerHeight * 0.85 && rect.bottom > 120;
      }
      setVisible(y > 320 && !nearEnquiry);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, {passive: true});
    window.addEventListener('resize', updateVisibility, {passive: true});
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0B0A09]/95 backdrop-blur-md border-t border-[#C79F52]/40 shadow-[0_-12px_28px_rgba(0,0,0,0.75)] transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
      style={{paddingBottom: 'env(safe-area-inset-bottom, 0px)'}}
    >
      <div className="px-3 py-1.5 grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href="#residences"
          onClick={(e) => handleSectionNavClick(e, '#residences')}
          tabIndex={visible ? 0 : -1}
          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-sm border border-[#C79F52]/65 bg-[#15100C] text-[#F5EAD5] font-label text-[11px] font-semibold uppercase tracking-[0.14em] active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <span>Floor Plans</span>
        </a>
        <a
          href="#enquire"
          onClick={(e) => handleSectionNavClick(e, '#enquire')}
          tabIndex={visible ? 0 : -1}
          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-sm btn-antique-gold text-[#140D08] font-label text-[11px] font-semibold uppercase tracking-[0.14em] active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <span>Enquire Now</span>
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
            arrow_forward
          </span>
        </a>
      </div>
    </div>
  );
}
