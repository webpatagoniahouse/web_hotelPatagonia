import { useState, useRef, useEffect } from 'react';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { experiencesTranslations } from '../../i18n/experiencesTranslations';

export function Borek({ lang = 'ES', setLang = () => {}, navigate }) {
  const t =
    experiencesTranslations[lang]?.borek || experiencesTranslations.ES.borek;

  const video1Ref = useRef(null);
  const video2Ref = useRef(null);

  const galleryImages = [
    '/images/borek/galeria1.png',
    '/images/borek/galeria2.png',
    '/images/borek/galeria3.png',
    '/images/borek/galeria4.png',
    '/images/borek/galeria5.png',
    '/images/borek/galeria6.png',
    '/images/borek/galeria7.png',
    '/images/borek/galeria8.png',
  ];

  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    [video1Ref, video2Ref].forEach((ref) => {
      if (ref.current) {
        ref.current.muted = true;
        ref.current.play().catch(() => {});
      }
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentGalleryIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [galleryImages.length]);

  const nextGallery = () => {
    setCurrentGalleryIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevGallery = () => {
    setCurrentGalleryIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const nextLightbox = (e) => {
    e?.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevLightbox = (e) => {
    e?.stopPropagation();
    setLightboxIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'Escape') setLightboxIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const handleImgError = (e) => {
    if (e.target.src.endsWith('.png')) {
      e.target.src = e.target.src.replace('.png', '.jpg');
    } else if (e.target.src.endsWith('.jpg')) {
      e.target.src = e.target.src.replace('.jpg', '.png');
    }
  };

  const goHome = () => {
    if (navigate) navigate('/');
    else window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#28211A] overflow-x-hidden font-sans">
      <Navbar lang={lang} setLang={setLang} darkText={true} navigate={navigate} />

      <main className="pt-28 md:pt-36">
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pt-4 pb-2">
          <p className="font-sans text-xs md:text-sm text-[#8C8377] font-medium tracking-wide flex items-center gap-1.5">
            <button
              onClick={goHome}
              className="hover:text-[#2C3E35] hover:underline cursor-pointer transition-colors"
            >
              {t.breadcrumbHome}
            </button>
            <span>/</span>
            <span className="text-[#C88E4B]">{t.breadcrumbCurrent}</span>
          </p>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-8 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col justify-center pr-0 lg:pr-4">
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                {t.eyebrow}
              </span>
              <h1 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-5">
                {t.titleLine1}
                <br />
                {t.titleLine2}
              </h1>
              <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed font-light mb-8">
                {t.subtitle}
              </p>
              <div>
                <a
                  href="https://borek19.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#2C3E35] text-white font-sans text-xs sm:text-sm tracking-wider uppercase px-7 py-3.5 hover:bg-[#1f2d26] transition-colors cursor-pointer rounded-sm"
                >
                  {t.heroCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4 h-[380px] sm:h-[480px] lg:h-[540px]">
              <div className="w-full h-full overflow-hidden bg-[#EFECE6] shadow-sm relative">
                <video
                  ref={video1Ref}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/images/borek/videoBorek1.webm" type="video/webm" />
                  <source src="/images/borek/videoBorek1.mp4" type="video/mp4" />
                </video>
                <img
                  src="/images/borek/videoBorek1.png"
                  onError={handleImgError}
                  alt="Cocina de origen Bòrek 1"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none -z-10"
                />
              </div>

              <div className="w-full h-full overflow-hidden bg-[#EFECE6] shadow-sm relative">
                <video
                  ref={video2Ref}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/images/borek/videoBorek2.webm" type="video/webm" />
                  <source src="/images/borek/videoBorek2.mp4" type="video/mp4" />
                </video>
                <img
                  src="/images/borek/videoBorek2.png"
                  onError={handleImgError}
                  alt="Cocina de origen Bòrek 2"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none -z-10"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16 border-t border-[#2C3E35]/10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="mb-8 w-48 sm:w-64">
              <img
                src="/images/borek/logoBorek.png"
                onError={handleImgError}
                alt="Logo Restaurant BÖREK"
                className="w-full h-auto object-contain mx-auto"
              />
            </div>

            <p className="font-sans text-[#28211A]/85 text-sm sm:text-base md:text-lg leading-relaxed font-light">
              {t.manifesto}
            </p>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {t.pillars.map((pillar, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="w-full h-[320px] sm:h-[360px] overflow-hidden bg-[#EFECE6] mb-5 shadow-sm">
                  <img
                    src={pillar.img}
                    onError={handleImgError}
                    alt={pillar.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-serif text-[#2C3E35] text-xl sm:text-2xl font-normal mb-3">
                  {pillar.title}
                </h3>
                <p className="font-sans text-[#28211A]/75 text-xs sm:text-sm leading-relaxed font-light">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="reserva-borek" className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-[#F4F1EA] border border-[#2C3E35]/10 p-6 sm:p-10 lg:p-12 shadow-sm">
            <div className="w-full h-[320px] sm:h-[400px] lg:h-[440px] overflow-hidden bg-[#EFECE6]">
              <img
                src="/images/borek/visita.png"
                onError={handleImgError}
                alt={t.visitImgAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center px-2 lg:px-6">
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                {t.visitEyebrow}
              </span>
              <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal leading-tight mb-4">
                {t.visitTitle}
              </h2>
              <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed font-light mb-8">
                {t.visitText}
              </p>
              <div>
                <a
                  href="https://borek19.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#2C3E35] text-white font-sans text-xs sm:text-sm tracking-wider uppercase px-7 py-3.5 hover:bg-[#1f2d26] transition-colors rounded-sm cursor-pointer"
                >
                  {t.visitCta}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16 border-t border-[#2C3E35]/10">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="font-sans text-xs uppercase tracking-widest text-[#8C8377] font-medium block mb-1">
                {t.galleryEyebrow}
              </span>
              <h2 className="font-serif text-[#C88E4B] text-2xl sm:text-3xl lg:text-4xl font-normal">
                {t.galleryTitle}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prevGallery}
                aria-label={t.prevImg}
                className="p-3 bg-[#2C3E35] text-white hover:bg-[#1f2d26] transition-colors rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>

              <button
                onClick={nextGallery}
                aria-label={t.nextImg}
                className="p-3 bg-[#2C3E35] text-white hover:bg-[#1f2d26] transition-colors rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 ease-in-out">
            <div
              onClick={() => setLightboxIndex(currentGalleryIndex)}
              className="group h-[380px] sm:h-[460px] bg-[#EFECE6] overflow-hidden shadow-sm cursor-pointer relative"
            >
              <img
                src={galleryImages[currentGalleryIndex]}
                onError={handleImgError}
                alt={`${t.galleryAlt} ${currentGalleryIndex + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs uppercase tracking-widest bg-black/60 px-4 py-2 backdrop-blur-sm rounded-sm">
                  {t.zoom}
                </span>
              </div>
            </div>

            <div
              onClick={() => setLightboxIndex((currentGalleryIndex + 1) % galleryImages.length)}
              className="group hidden md:block h-[380px] sm:h-[460px] bg-[#EFECE6] overflow-hidden shadow-sm cursor-pointer relative"
            >
              <img
                src={galleryImages[(currentGalleryIndex + 1) % galleryImages.length]}
                onError={handleImgError}
                alt={`${t.galleryAlt} ${(currentGalleryIndex + 2) % galleryImages.length}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs uppercase tracking-widest bg-black/60 px-4 py-2 backdrop-blur-sm rounded-sm">
                  {t.zoom}
                </span>
              </div>
            </div>

            <div
              onClick={() => setLightboxIndex((currentGalleryIndex + 2) % galleryImages.length)}
              className="group hidden lg:block h-[380px] sm:h-[460px] bg-[#EFECE6] overflow-hidden shadow-sm cursor-pointer relative"
            >
              <img
                src={galleryImages[(currentGalleryIndex + 2) % galleryImages.length]}
                onError={handleImgError}
                alt={`${t.galleryAlt} ${(currentGalleryIndex + 3) % galleryImages.length}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs uppercase tracking-widest bg-black/60 px-4 py-2 backdrop-blur-sm rounded-sm">
                  {t.zoom}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 cursor-pointer select-none"
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-white text-3xl font-light hover:text-[#C88E4B] transition-colors cursor-pointer z-50 p-2"
            aria-label={t.closeZoom}
          >
            ✕
          </button>

          <button
            onClick={prevLightbox}
            aria-label={t.prevImg}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-[#2C3E35] text-white p-3 sm:p-4 rounded-full backdrop-blur-sm transition-all cursor-pointer z-50 border border-white/20"
          >
            <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          <div
            className="relative max-w-full max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[lightboxIndex]}
              alt={`${t.galleryAlt} ${lightboxIndex + 1}`}
              onError={handleImgError}
              className="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-sm transition-all duration-300"
            />
            <span className="text-white/70 font-sans text-xs uppercase tracking-widest mt-4">
              {lightboxIndex + 1} / {galleryImages.length}
            </span>
          </div>

          <button
            onClick={nextLightbox}
            aria-label={t.nextImg}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-[#2C3E35] text-white p-3 sm:p-4 rounded-full backdrop-blur-sm transition-all cursor-pointer z-50 border border-white/20"
          >
            <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      )}

      <Footer lang={lang} />
    </div>
  );
}

export default Borek;