import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { GalleryItem } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null) return null;
  const activeItem = items[activeIndex];
  if (!activeItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#150C0E] border border-[#D4AF37]/30 rounded-xl overflow-hidden shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery preview"
          className="absolute top-3 right-3 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md bg-black/70 text-[#F5EFE6] hover:text-[#D4AF37] border border-[#D4AF37]/25 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative aspect-[16/10] w-full bg-[#0B0809]">
          <ResilientImage
            src={activeItem.imageSrc}
            alt={activeItem.imageAlt}
            fallbackLabel={activeItem.title}
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous dish photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center rounded-full bg-black/70 text-[#F5EFE6] hover:text-[#D4AF37] border border-[#D4AF37]/25 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
            aria-label="Next dish photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center rounded-full bg-black/70 text-[#F5EFE6] hover:text-[#D4AF37] border border-[#D4AF37]/25 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-4 flex items-center justify-between gap-4 border-t border-[#D4AF37]/15">
          <div>
            <p className="text-xs text-[#D4AF37] tracking-wider uppercase">{activeItem.cuisineTag}</p>
            <h4 className="font-serif text-2xl text-[#F5EFE6]">{activeItem.title}</h4>
          </div>
          <span className="text-xs text-[#C2B4A3] tabular-nums">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
