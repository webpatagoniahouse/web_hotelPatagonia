import { useState, useEffect } from 'react';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { openBooking } from '../config/booking';
import { lodgeAndRoomsTranslations } from '../../i18n/lodgeAndRoomsTranslations';

const baseSuperiorGroup1 = [
  {
    id: 'cerro-castillo',
    name: 'Cerro Castillo',
    images: [
      '/images/cerroCastillo/cerrocastillo1.png',
      '/images/cerroCastillo/cerrocastillo2.png',
      '/images/cerroCastillo/cerrocastillo3.png',
    ],
  },
  {
    id: 'nire',
    name: 'Ñire',
    images: [
      '/images/Ñire/ñire1.png',
      '/images/Ñire/ñire2.png',
      '/images/Ñire/ñire3.png',
      '/images/Ñire/ñire4.png',
      '/images/Ñire/ñire5.png',
      '/images/Ñire/ñire6.png',
      '/images/Ñire/ñire7.png',
    ],
  },
  {
    id: 'cipres',
    name: 'Ciprés',
    images: [
      '/images/Cipres/cipres1.png',
      '/images/Cipres/cipres2.png',
      '/images/Cipres/cipres3.png',
      '/images/Cipres/cipres4.png',
    ],
  },
  {
    id: 'manio',
    name: 'Mañío',
    images: [
      '/images/Manio/manio1.png',
      '/images/Manio/manio2.png',
      '/images/Manio/manio3.png',
      '/images/Manio/manio4.png',
    ],
  },
  {
    id: 'coihue',
    name: 'Coihue',
    images: ['/images/Coihue/coihue1.png', '/images/Coihue/coihue2.png'],
  },
];

const baseNotroRoom = {
  id: 'notro',
  name: 'Notro',
  images: [
    '/images/Notro/notro1.png',
    '/images/Notro/notro2.png',
    '/images/Notro/notro3.png',
    '/images/Notro/notro4.png',
    '/images/Notro/notro5.png',
    '/images/Notro/notro6.png',
  ],
};

function RoomCard({ room, t, onOpenLightbox, onReserveClick }) {
  const initialBottomIndex = room.images.length > 2 ? 2 : 0;
  const [bottomImgIndex, setBottomImgIndex] = useState(initialBottomIndex);
  const secondImgIndex = room.images.length > 1 ? 1 : 0;

  const prevBottomImage = (e) => {
    e.stopPropagation();
    setBottomImgIndex((prev) => (prev === 0 ? room.images.length - 1 : prev - 1));
  };

  const nextBottomImage = (e) => {
    e.stopPropagation();
    setBottomImgIndex((prev) => (prev + 1) % room.images.length);
  };

  const handleImgError = (e, imgPath) => {
    if (imgPath.endsWith('.png')) {
      e.target.src = imgPath.replace('.png', '.jpg');
    } else if (imgPath.endsWith('.jpg')) {
      e.target.src = imgPath.replace('.jpg', '.png');
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center px-2 lg:px-8">
          <h2 className="font-serif text-[#C88E4B] text-3xl sm:text-4xl lg:text-5xl font-normal mb-3">
            {room.name}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#8C8377] font-medium tracking-wide mb-6">
            {room.specs}
          </p>
          <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed max-w-md mb-8 font-light">
            {room.description}
          </p>
          <button
            type="button"
            onClick={onReserveClick}
            className="border border-[#C88E4B] text-[#C88E4B] hover:bg-[#C88E4B] hover:text-white font-sans text-xs sm:text-sm tracking-wider px-8 py-2.5 transition-colors duration-300 cursor-pointer"
          >
            {t.reserve}
          </button>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6 w-full">
          <div
            onClick={() => onOpenLightbox(room.images, 0, room.name)}
            className="relative w-full h-[320px] sm:h-[460px] lg:h-[620px] overflow-hidden bg-[#EFECE6] shadow-sm group cursor-pointer"
          >
            <img
              src={room.images[0]}
              alt={`${room.name} ${t.view1}`}
              onError={(e) => handleImgError(e, room.images[0])}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>

          <div
            onClick={() => onOpenLightbox(room.images, secondImgIndex, room.name)}
            className="relative w-full h-[320px] sm:h-[460px] lg:h-[620px] overflow-hidden bg-[#EFECE6] shadow-sm group cursor-pointer"
          >
            <img
              src={room.images[secondImgIndex]}
              alt={`${room.name} ${t.view2}`}
              onError={(e) => handleImgError(e, room.images[secondImgIndex])}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="mt-4 sm:mt-6 w-full">
        <div
          onClick={() => onOpenLightbox(room.images, bottomImgIndex, room.name)}
          className="relative w-full h-[300px] sm:h-[440px] lg:h-[580px] overflow-hidden bg-[#EFECE6] shadow-sm group cursor-pointer"
        >
          <img
            src={room.images[bottomImgIndex]}
            alt={`${room.name} ${t.panoramic} ${bottomImgIndex + 1}`}
            onError={(e) => handleImgError(e, room.images[bottomImgIndex])}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />

          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
            <span className="bg-black/60 text-white font-sans text-xs px-3.5 py-1.5 rounded-full backdrop-blur-sm">
              {t.zoomImage}
            </span>
          </div>

          {room.images.length > 1 && (
            <button
              type="button"
              onClick={prevBottomImage}
              aria-label={t.prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/75 text-white p-2.5 sm:p-3 transition-all cursor-pointer rounded-full backdrop-blur-sm"
            >
              <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
          )}

          {room.images.length > 1 && (
            <button
              type="button"
              onClick={nextBottomImage}
              aria-label={t.nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/75 text-white p-2.5 sm:p-3 transition-all cursor-pointer rounded-full backdrop-blur-sm"
            >
              <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          )}

          {room.images.length > 1 && (
            <div className="absolute bottom-4 right-4 z-10 bg-black/50 text-white font-sans text-xs px-3 py-1 rounded backdrop-blur-sm">
              {bottomImgIndex + 1} / {room.images.length}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Superior({ lang = 'ES', setLang = () => {}, navigate }) {
  const dict = lodgeAndRoomsTranslations[lang] || lodgeAndRoomsTranslations.ES;
  const t = dict.roomsCommon;
  const roomTexts = dict.rooms.superior;

  const superiorRoomsGroup1 = baseSuperiorGroup1.map((r) => ({
    ...r,
    ...(roomTexts[r.id] || {}),
  }));
  const notroRoom = {
    ...baseNotroRoom,
    ...(roomTexts.notro || {}),
  };

  const [lightbox, setLightbox] = useState({
    isOpen: false,
    images: [],
    index: 0,
    title: '',
  });

  const openLightbox = (images, index, title) => {
    setLightbox({ isOpen: true, images, index, title });
  };

  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  };

  const lightboxPrev = () => {
    setLightbox((prev) => ({
      ...prev,
      index: prev.index === 0 ? prev.images.length - 1 : prev.index - 1,
    }));
  };

  const lightboxNext = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % prev.images.length,
    }));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightbox.isOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev();
      if (e.key === 'ArrowRight') lightboxNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.isOpen]);

  const handleImgErrorFallback = (e) => {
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

  const goRooms = () => {
    if (navigate) navigate('/habitaciones');
    else window.location.href = '/habitaciones';
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#28211A] overflow-x-hidden">
      <Navbar lang={lang} setLang={setLang} darkText={false} navigate={navigate} />

      <section className="relative w-full h-[85vh] lg:h-[840px] bg-[#2C3E35] overflow-hidden select-none">
        <img
          src="/images/habitacionSuperior.png"
          onError={handleImgErrorFallback}
          alt="Superior Patagonia House"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75 pointer-events-none" />

        <div className="absolute inset-0 z-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col justify-end items-center text-center pb-14 sm:pb-16">
          <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.25em] text-white/90 font-medium mb-2 drop-shadow-sm">
            {t.heroLabel}
          </span>
          <h1 className="font-serif text-white text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide drop-shadow-md">
            Superior
          </h1>
        </div>
      </section>

      <main className="pt-8 md:pt-12">
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pt-2 pb-2">
          <p className="font-sans text-xs md:text-sm text-[#8C8377] font-medium tracking-wide flex items-center gap-1.5">
            <button
              onClick={goHome}
              className="hover:text-[#2C3E35] hover:underline cursor-pointer transition-colors"
            >
              {t.breadcrumbHome}
            </button>
            <span>/</span>
            <button
              onClick={goRooms}
              className="hover:text-[#2C3E35] hover:underline cursor-pointer transition-colors"
            >
              {t.breadcrumbRooms}
            </button>
            <span>/</span>
            <span className="text-[#C88E4B]">Superior</span>
          </p>
        </section>

        <div className="flex flex-col divide-y divide-[#2C3E35]/10">
          {superiorRoomsGroup1.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              t={t}
              onOpenLightbox={openLightbox}
              onReserveClick={() => openBooking(room.id)}
            />
          ))}
        </div>

        <section className="bg-[#F9F8F5] py-8 md:py-12 border-t border-[#8C8377]/15">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <img
              src="/images/ameneidadesSuperior.png"
              onError={handleImgErrorFallback}
              alt="Amenidades Superior Patagonia House"
              className="w-full h-auto object-contain"
            />
          </div>
        </section>

        <div className="border-t border-[#2C3E35]/10">
          <RoomCard
            room={notroRoom}
            t={t}
            onOpenLightbox={openLightbox}
            onReserveClick={() => openBooking(notroRoom.id)}
          />
        </div>

        <section className="bg-[#F9F8F5] py-8 md:py-12 border-t border-[#8C8377]/15">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <img
              src="/images/ameneidadesNotro.png"
              onError={handleImgErrorFallback}
              alt="Amenidades Notro Patagonia House"
              className="w-full h-auto object-contain"
            />
          </div>
        </section>

        <section className="relative w-full py-16 md:py-24 bg-[#2C3E35] overflow-hidden">
          <img
            src="/images/infoUtil.png"
            alt={t.usefulInfoBgAlt}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="absolute inset-0 bg-black/50 z-10 pointer-events-none" />

          <div className="relative z-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-white">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal mb-10">
              {t.usefulInfoTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <div className="bg-black/40 backdrop-blur-md border border-white/15 p-6 sm:p-8 flex flex-col gap-4 font-sans text-xs sm:text-sm font-light leading-relaxed">
                <h3 className="font-sans font-medium text-base text-white">
                  {t.breakfastTitle}
                </h3>
                <p>{t.breakfastIntro}</p>
                <p className="mt-2">
                  <strong className="font-medium text-white block">{t.breakfastPlaceLabel}</strong>
                  {t.breakfastPlaceText}
                </p>
                <p>
                  <strong className="font-medium text-white block">{t.breakfastBoxLabel}</strong>
                  {t.breakfastBoxText}
                </p>
                <p>
                  <strong className="font-medium text-white block">{t.breakfastSpecialLabel}</strong>
                  {t.breakfastSpecialText}
                </p>
              </div>

              <div className="bg-black/40 backdrop-blur-md border border-white/15 p-6 sm:p-8 flex flex-col gap-4 font-sans text-xs sm:text-sm font-light leading-relaxed">
                <h3 className="font-sans font-medium text-base text-white">
                  {t.checkinTitle}
                </h3>
                <div>
                  <strong className="font-medium text-white block mb-1">{t.checkinHoursLabel}</strong>
                  <ul className="list-disc list-inside space-y-1">
                    {t.checkinItems.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <p className="mt-2">{t.checkinNote}</p>
              </div>

              <div className="bg-black/40 backdrop-blur-md border border-white/15 p-6 sm:p-8 flex flex-col gap-4 font-sans text-xs sm:text-sm font-light leading-relaxed">
                <h3 className="font-sans font-medium text-base text-white">
                  {t.extraBedsTitle}
                </h3>
                <p>{t.extraBedsIntro}</p>
                <ul className="list-disc list-inside space-y-1">
                  {t.extraBedsItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <p className="mt-2">{t.extraBedsNote}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {lightbox.isOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-between p-6 text-white animate-fadeIn">
          <div className="flex justify-between items-center max-w-[1440px] w-full mx-auto">
            <div>
              <h3 className="font-serif text-2xl text-[#C88E4B]">{lightbox.title}</h3>
              <p className="font-sans text-xs text-white/70">
                {t.imageWord} {lightbox.index + 1} {t.ofWord} {lightbox.images.length}
              </p>
            </div>

            <button
              onClick={closeLightbox}
              className="p-2 text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label={t.closeLightbox}
            >
              <svg className="w-8 h-8 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            <img
              src={lightbox.images[lightbox.index]}
              alt={`${lightbox.title} ${t.expanded}`}
              onError={handleImgErrorFallback}
              className="max-h-[82vh] max-w-[90vw] object-contain shadow-2xl transition-all duration-300"
            />

            {lightbox.images.length > 1 && (
              <>
                <button
                  onClick={lightboxPrev}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/80 text-white transition-colors cursor-pointer rounded-full"
                  aria-label={t.prev}
                >
                  <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>

                <button
                  onClick={lightboxNext}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/80 text-white transition-colors cursor-pointer rounded-full"
                  aria-label={t.next}
                >
                  <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </>
            )}
          </div>

          <div className="text-center font-sans text-xs text-white/50">
            {t.lightboxHint}
          </div>
        </div>
      )}

      <Footer lang={lang} />
    </div>
  );
}

export default Superior;