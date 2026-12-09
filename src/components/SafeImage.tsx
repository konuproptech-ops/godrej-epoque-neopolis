import {useState} from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
  onClick?: () => void;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width,
  height,
  onClick,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        onClick={onClick}
        className={`flex flex-col items-center justify-center bg-surface-container text-on-surface-variant border border-outline-variant/30 p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-primary mb-2 text-2xl" aria-hidden="true">
          apartment
        </span>
        <span className="font-headline text-headline-sm text-on-surface">{alt}</span>
        <span className="font-label text-label-md text-primary uppercase tracking-widest mt-1">
          Godrej Epoque · Neopolis
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      onClick={onClick}
      className={className}
    />
  );
}
