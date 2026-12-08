import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  webpSrc?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function OptimizedImage({
  src,
  webpSrc,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: OptimizedImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E8F4F1] to-[#F2F5F5] text-[#123F46] p-6 text-center ${className}`}
      >
        <ImageOff className="w-7 h-7 text-[#167C80] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-[#123F46]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <picture className="block w-full h-full">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}
