import { Utensils } from 'lucide-react';
import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#2A0A12] via-[#150C0E] to-[#0B0809] flex flex-col items-center justify-center p-6 text-center border border-[#D4AF37]/15"
      >
        <div className="w-11 h-11 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mb-3 text-[#D4AF37]">
          <Utensils className="w-5 h-5" />
        </div>
        <p className="font-serif text-lg text-[#F5EFE6]">{fallbackLabel || alt}</p>
        <p className="text-xs text-[#C2B4A3] mt-1">FOODISTAAN RESTRO · Ahmedabad</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
