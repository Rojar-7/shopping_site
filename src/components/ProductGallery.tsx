import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { GalleryImage } from '../data/products';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductGalleryProps {
  images: GalleryImage[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  productName: string;
}

export function ProductGallery({
  images,
  activeIndex,
  onSelectIndex,
  productName,
}: ProductGalleryProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const safeIndex = activeIndex >= 0 && activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  return (
    <>
      <div className="flex flex-col-reverse gap-4 md:grid md:grid-cols-[84px_1fr] md:gap-5">
        {/* Thumbnail Rail */}
        {images.length > 1 && (
          <div
            aria-label={`${productName} gallery thumbnails`}
            className="grid grid-cols-4 gap-3 md:flex md:flex-col md:gap-3"
          >
            {images.map((img, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${images.length}: ${img.alt}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`group relative aspect-[3/4] w-full overflow-hidden bg-[#EDE7DD] transition-opacity duration-200 ${
                    isSelected
                      ? 'ring-1 ring-[#111111] ring-offset-2 ring-offset-[#F7F4EF]'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <ImageWithFallback
                    src={img.src}
                    alt={img.alt}
                    className={`h-full w-full object-cover ${img.position ?? 'object-center'}`}
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Main Image Stage */}
        <div
          className={`relative aspect-[3/4] w-full overflow-hidden bg-[#EDE7DD] ${
            images.length <= 1 ? 'md:col-span-2' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`View ${productName} full size`}
            className="group block h-full w-full cursor-zoom-in text-left"
          >
            <ImageWithFallback
              src={activeImage.src}
              alt={activeImage.alt}
              fallbackLabel={productName}
              className={`h-full w-full object-cover ${activeImage.position ?? 'object-center'} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]`}
            />
          </button>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="Inspect image full size"
            className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center bg-[#FFFFFF]/90 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
          >
            <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Fullscreen Image Viewer */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} full view`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close full image view"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center bg-[#FFFFFF] text-[#111111] transition-opacity hover:opacity-80 sm:right-8 sm:top-8"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] max-w-4xl overflow-hidden bg-[#EDE7DD]"
          >
            <ImageWithFallback
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[88vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
