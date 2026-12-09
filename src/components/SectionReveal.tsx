import {type ReactNode, useEffect, useRef, useState} from 'react';

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
}

export function SectionReveal({children, className = ''}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const fallbackTimer = window.setTimeout(() => {
      setVisible(true);
    }, 300);

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      window.clearTimeout(fallbackTimer);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      window.clearTimeout(fallbackTimer);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            window.clearTimeout(fallbackTimer);
            observer.disconnect();
            break;
          }
        }
      },
      {threshold: 0.01, rootMargin: '120px 0px 120px 0px'}
    );

    observer.observe(node);
    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
