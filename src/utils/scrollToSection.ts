import type {MouseEvent} from 'react';

export function scrollToSection(hrefOrId: string, delayMs = 0) {
  const id = hrefOrId.replace(/^#/, '').trim();
  if (!id) return;

  const performScroll = () => {
    const target = document.getElementById(id);
    if (!target) return;

    const header = document.querySelector('header');
    const headerHeight = header ? header.getBoundingClientRect().height : 56;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
    const clampedTop = Math.max(0, targetTop);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: clampedTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  if (delayMs > 0) {
    window.setTimeout(() => {
      window.requestAnimationFrame(performScroll);
    }, delayMs);
  } else {
    performScroll();
  }
}

export function handleSectionNavClick(
  e: MouseEvent<HTMLAnchorElement>,
  href: string,
  afterClick?: () => void,
  delayMs = 0
) {
  if (!href.startsWith('#')) return;
  e.preventDefault();
  afterClick?.();
  scrollToSection(href, delayMs);
}
