import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_GALLERY, type GalleryPhoto } from '../data/gallery';
import { OptimizedImage } from './OptimizedImage';

interface GalleryProps {
  limit?: number;
  showFilters?: boolean;
}

const CATEGORIES: ('All' | GalleryPhoto['category'])[] = [
  'All',
  'Rehabilitation Gym',
  'Treatment Rooms',
  'Reception & Hallway',
  'Clinic Exterior',
];

export function Gallery({ limit, showFilters = true }: GalleryProps) {
  const [filter, setFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filtered =
    filter === 'All'
      ? CLINIC_GALLERY
      : CLINIC_GALLERY.filter((item) => item.category === filter);

  const visiblePhotos = typeof limit === 'number' ? filtered.slice(0, limit) : filtered;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div className="space-y-6">
      {showFilters && (
        <div
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F2F5F5] border border-[#123F46]/10"
          role="group"
          aria-label="Filter clinic gallery by area"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setFilter(category);
                setLightboxIndex(null);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filter === category
                  ? 'bg-white text-[#123F46] shadow-xs font-semibold'
                  : 'text-[#263238]/75 hover:text-[#123F46]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 auto-rows-[230px]">
        {visiblePhotos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className={`group relative rounded-2xl overflow-hidden bg-[#F2F5F5] border border-[#123F46]/10 text-left cursor-pointer ${
              filter === 'All' && photo.aspectClass ? photo.aspectClass : ''
            }`}
          >
            <OptimizedImage
              src={photo.srcJpg}
              webpSrc={photo.srcWebp}
              alt={photo.alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#123F46]/88 via-[#123F46]/25 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#D6A86A]">{photo.category}</p>
                  <p className="font-display text-base font-semibold text-white mt-0.5">
                    {photo.title}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-lg bg-white/15 text-white flex items-center justify-center shrink-0">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Lightbox Modal with Thumbnail Strip */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (delta > 45) {
                setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length);
              } else if (delta < -45) {
                setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length);
              }
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-50 bg-[#123F46]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#123F46]/10">
                <div>
                  <p className="text-xs font-medium text-[#167C80]">
                    {activePhoto.category} &middot;{' '}
                    <span className="tabular-nums">
                      {lightboxIndex + 1} / {visiblePhotos.length}
                    </span>
                  </p>
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#123F46]">
                    {activePhoto.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image lightbox"
                  className="w-10 h-10 rounded-lg text-[#123F46] hover:bg-[#E8F4F1] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-[#123F46] aspect-[16/10] max-h-[60vh]">
                <OptimizedImage
                  src={activePhoto.srcJpg}
                  webpSrc={activePhoto.srcWebp}
                  alt={activePhoto.alt}
                  loading="eager"
                  className="w-full h-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length)
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/92 text-[#123F46] hover:bg-white shadow-md flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/92 text-[#123F46] hover:bg-white shadow-md flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="px-5 py-3 bg-[#FAFCFB] text-sm text-[#263238]/85 border-b border-[#123F46]/8">
                {activePhoto.caption}
              </div>

              {/* Thumbnail selector strip */}
              <div className="px-5 py-3 bg-white flex items-center gap-2 overflow-x-auto">
                {visiblePhotos.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${thumb.title}`}
                    className={`w-14 h-10 rounded-md overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      idx === lightboxIndex
                        ? 'border-[#167C80] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <OptimizedImage
                      src={thumb.srcJpg}
                      webpSrc={thumb.srcWebp}
                      alt={thumb.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
