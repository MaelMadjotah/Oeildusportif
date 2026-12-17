import { useState } from 'react';
import { Camera } from 'lucide-react';
import { optimizeCloudinaryUrl } from '../utils/cmsLogic';

interface SafeImageProps {
  src: string;
  alt: string;
  width?: number;
  quality?: 'auto' | 'auto:best' | 'auto:good';
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  width = 1400,
  quality = 'auto:good',
  className = '',
  style,
  loading = 'lazy',
  fetchPriority,
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const optimizedSrc = optimizeCloudinaryUrl(src, { width, quality, autoOrient: true });

  if (!optimizedSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#141414] border border-white/10 text-neutral-400 p-6 text-center ${className}`}
      >
        <Camera className="w-7 h-7 text-[#FF5A1F] mb-3 opacity-80" aria-hidden="true" />
        <span className="font-display uppercase tracking-wider text-sm text-white/80">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={optimizedSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      style={style}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
