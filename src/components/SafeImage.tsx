import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { sanitizeImageSrc } from '../lib/safeUrl';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  variant?: 'photo' | 'logo';
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  width,
  height,
  loading = 'lazy',
  variant = 'photo',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const safeSrc = sanitizeImageSrc(src);

  if (!safeSrc || failed) {
    if (variant === 'logo') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center border border-[#C6D0DF] bg-[#F1F4F8] px-2 text-center text-xs font-semibold text-[#0E2226] ${className}`}
        >
          {fallbackLabel}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-[#2C3C8F] px-4 text-center text-sm text-[#DCE2FA] ${className}`}
      >
        <ImageOff className="h-5 w-5 text-[#D9BC62]" aria-hidden="true" />
        <span>{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
