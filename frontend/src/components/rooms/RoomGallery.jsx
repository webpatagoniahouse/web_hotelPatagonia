import { useState, useEffect } from 'react';

export function RoomGallery({
  images = [],
  fallbackImages = [],
  alt = 'Habitación',
  intervalMs = 4000,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeImages = images.filter(Boolean);
  const total = safeImages.length;

  useEffect(() => {
    if (total <= 1 || isPaused || lightboxOpen) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [total, isPaused, lightboxOpen, intervalMs]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % total);
      if (e.key === 'ArrowLeft') setCurrentIndex((prev) => (prev - 1 + total) % total);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, total]);

  if (total === 0) return null;

  const prev = (e) => {
    e?.stopPropagation();
    setCurrentIndex((p) => (p - 1 + total) % total);
  };

  const next = (e) => {
    e?.stopPropagation();
    setCurrentIndex((p) => (p + 1) % total);
  };

  const handleImgError = (e, idx) => {
    const src = e.currentTarget.src;
    if (src.endsWith('.png') && !e.currentTarget.dataset.triedJpg) {
      e.currentTarget.dataset.triedJpg = 'true';
      e.currentTarget.src = src.replace('.png', '.jpg');
    } else if (src.endsWith('.jpg') && !e.currentTarget.dataset.triedPng) {
      e.currentTarget.dataset.triedPng = 'true';
      e.currentTarget.src = src.replace('.jpg', '.png');
    } else if (fallbackImages[idx] && !e.currentTarget.dataset.triedFallback) {
      e.currentTarget.dataset.triedFallback = 'true';
      e.currentTarget.src = fallbackImages[idx];
    }
  };

  return (
    <>
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onClick={() => setLightboxOpen(true)}
        className="relative w-full h-[380px] sm:h-[460px] lg:h-[580px] overflow-hidden bg-[#EFECE6] cursor-zoom-in group select-none"
      >
        {safeImages.map((src, idx) => (
          <img
            key={src + idx}
            src={src}
            alt={`${alt} ${idx + 1}`}
            onError={(e) => handleImgError(e, idx)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
              idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          />
        ))}

        {total > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Imagen anterior"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/35 hover:bg-black/65 text-white p-2.5 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            <button
              onClick={next}
              aria-label="Imagen siguiente"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/35 hover:bg-black/65 text-white p-2.5 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
            >
              {safeImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ver imagen ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === currentIndex ? 'w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            aria-label="Cerrar galería"
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2 cursor-pointer"
          >
            <svg className="w-7 h-7 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {total > 1 && (
            <button
              onClick={prev}
              aria-label="Imagen anterior"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white p-3 rounded-full transition-colors cursor-pointer"
            >
              <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
          )}

          <img
            src={safeImages[currentIndex]}
            alt={`${alt} ${currentIndex + 1}`}
            onError={(e) => handleImgError(e, currentIndex)}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] object-contain select-none"
          />

          {total > 1 && (
            <>
              <button
                onClick={next}
                aria-label="Imagen siguiente"
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white p-3 rounded-full transition-colors cursor-pointer"
              >
                <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>

              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-sans text-xs text-white/80 tracking-widest">
                {currentIndex + 1} / {total}
              </span>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default RoomGallery;