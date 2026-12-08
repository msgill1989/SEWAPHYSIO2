import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PATIENT_TESTIMONIALS } from '../data/testimonials';

export function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = PATIENT_TESTIMONIALS.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 45) goPrev();
    else if (deltaX < -45) goNext();
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goPrev();
    else if (e.key === 'ArrowRight') goNext();
  };

  const current = PATIENT_TESTIMONIALS[activeIndex];
  const nextItem = PATIENT_TESTIMONIALS[(activeIndex + 1) % total];

  return (
    <section
      aria-label="Patient Reviews Carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="space-y-6 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167C80]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <blockquote className="rounded-2xl bg-white border border-[#123F46]/10 p-7 sm:p-9 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <Quote className="w-7 h-7 text-[#D6A86A]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#263238]/50 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>
              <p className="text-base sm:text-lg text-[#263238] leading-relaxed">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>
            <footer className="mt-6 pt-4 border-t border-[#123F46]/8">
              <div className="font-display text-base font-bold text-[#123F46]">
                {current.author}
              </div>
              <div className="text-xs text-[#263238]/65 mt-0.5">
                {current.contextLabel}
              </div>
            </footer>
          </blockquote>

          <blockquote className="hidden lg:flex rounded-2xl bg-white border border-[#123F46]/10 p-7 sm:p-9 flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <Quote className="w-7 h-7 text-[#D6A86A]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#263238]/50 tabular-nums">
                  {String(((activeIndex + 1) % total) + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>
              <p className="text-base sm:text-lg text-[#263238] leading-relaxed">
                &ldquo;{nextItem.quote}&rdquo;
              </p>
            </div>
            <footer className="mt-6 pt-4 border-t border-[#123F46]/8">
              <div className="font-display text-base font-bold text-[#123F46]">
                {nextItem.author}
              </div>
              <div className="text-xs text-[#263238]/65 mt-0.5">
                {nextItem.contextLabel}
              </div>
            </footer>
          </blockquote>
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial slide">
          {PATIENT_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View review by ${item.author}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                idx === activeIndex ? 'w-8 bg-[#167C80]' : 'w-3 bg-[#123F46]/20 hover:bg-[#123F46]/40'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
            className="h-10 px-3.5 rounded-lg border border-[#123F46]/15 bg-white text-[#123F46] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#E8F4F1] transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous patient review"
            className="w-10 h-10 rounded-lg border border-[#123F46]/15 bg-white text-[#123F46] inline-flex items-center justify-center hover:bg-[#E8F4F1] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next patient review"
            className="w-10 h-10 rounded-lg border border-[#123F46]/15 bg-white text-[#123F46] inline-flex items-center justify-center hover:bg-[#E8F4F1] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
