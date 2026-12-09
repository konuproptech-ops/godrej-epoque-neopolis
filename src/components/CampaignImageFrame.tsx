import {useState} from 'react';
import type {CampaignImage} from '../data';

interface CampaignImageFrameProps {
  image: CampaignImage;
  aspectClass?: string;
  captionTone?: 'dark' | 'ivory';
  priority?: boolean;
  onClick?: () => void;
  className?: string;
}

export function CampaignImageFrame({
  image,
  aspectClass = 'aspect-[16/10]',
  captionTone = 'dark',
  priority = false,
  onClick,
  className = '',
}: CampaignImageFrameProps) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(image.src) && !failed;

  const captionColor = captionTone === 'ivory' ? 'text-[#5E564A]' : 'text-[#B3AA99]';
  const borderColor =
    captionTone === 'ivory' ? 'border-[#1A1511]/15' : 'border-[#B69156]/25';

  return (
    <figure className={`flex flex-col gap-2 ${className}`}>
      <div
        className={`cutout-frame w-full ${aspectClass} bg-[#171512] border ${borderColor} relative ${
          onClick ? 'cursor-zoom-in' : ''
        }`}
        onClick={onClick}
      >
        {hasImage ? (
          <img
            src={image.src}
            alt={image.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-center block"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#171512] select-none">
            <span className="text-xs tracking-[0.18em] uppercase text-[#B69156]">
              Image asset pending
            </span>
            <span className="mt-2 font-display text-xl sm:text-2xl text-[#E9E2D3]">
              {image.key}
            </span>
          </div>
        )}

        {/* Signature bottom-left curled bronze-champagne foil fold */}
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="pointer-events-none absolute left-0 bottom-0 w-12 h-12 sm:w-14 sm:h-14"
        >
          <path d="M0 16C0 42.5 21.5 64 48 64H0V16Z" fill="#0B0A09" fillOpacity="0.24" />
          <path d="M0 24C4 43 21 60 40 64C32 54 27 42 26 28C16 28 7 26 0 24Z" fill="#B69156" />
          <path d="M0 24C7 26 16 28 26 28C21 37 22 48 31 59C16 53 4 40 0 24Z" fill="#EFE2C8" />
        </svg>
      </div>

      <figcaption className={`text-xs leading-snug ${captionColor}`}>
        {image.caption}
      </figcaption>
    </figure>
  );
}
