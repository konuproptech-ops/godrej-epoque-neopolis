interface ArtDecoDividerProps {
  tone?: 'gold' | 'bronze' | 'espresso';
  className?: string;
}

export function ArtDecoDivider({tone = 'gold', className = ''}: ArtDecoDividerProps) {
  const lineColor =
    tone === 'gold'
      ? 'via-[#E2BF73]/55'
      : tone === 'bronze'
        ? 'via-[#BD7F48]/55'
        : 'via-[#8B582C]/45';
  const accentStroke =
    tone === 'gold' ? '#E2BF73' : tone === 'bronze' ? '#C78A52' : '#7C4B24';

  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className={`h-px flex-1 bg-gradient-to-r from-transparent ${lineColor} to-transparent`} />
      <svg width="42" height="14" viewBox="0 0 42 14" fill="none" className="shrink-0">
        <path
          d="M1 7H12L21 1L30 7L21 13L12 7H1ZM30 7H41"
          stroke={accentStroke}
          strokeOpacity="0.82"
          strokeWidth="1"
        />
        <rect
          x="21"
          y="4.2"
          width="4"
          height="4"
          transform="rotate(45 21 4.2)"
          fill={accentStroke}
          fillOpacity="0.7"
        />
      </svg>
      <div className={`h-px flex-1 bg-gradient-to-r from-transparent ${lineColor} to-transparent`} />
    </div>
  );
}

interface ArtDecoCornersProps {
  tone?: 'gold' | 'espresso';
}

export function ArtDecoCorners({tone = 'gold'}: ArtDecoCornersProps) {
  const stroke = tone === 'gold' ? 'border-[#E2BF73]/60' : 'border-[#8B582C]/45';
  const innerStroke = tone === 'gold' ? 'border-[#C79F52]/30' : 'border-[#8B582C]/25';

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 border-t border-l ${stroke}`}
      >
        <span className={`absolute top-1 left-1 w-2 h-2 border-t border-l ${innerStroke}`} />
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 right-2.5 w-4 h-4 border-t border-r ${stroke}`}
      >
        <span className={`absolute top-1 right-1 w-2 h-2 border-t border-r ${innerStroke}`} />
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 left-2.5 w-4 h-4 border-b border-l ${stroke}`}
      >
        <span className={`absolute bottom-1 left-1 w-2 h-2 border-b border-l ${innerStroke}`} />
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 border-b border-r ${stroke}`}
      >
        <span className={`absolute bottom-1 right-1 w-2 h-2 border-b border-r ${innerStroke}`} />
      </span>
    </>
  );
}
