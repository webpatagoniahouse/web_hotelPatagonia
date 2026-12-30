import { useState, useEffect } from 'react';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { lodgeAndRoomsTranslations } from '../../i18n/lodgeAndRoomsTranslations';

export function RoomsSubhome({ lang = 'ES', setLang = () => {}, navigate }) {
  const t =
    lodgeAndRoomsTranslations[lang]?.roomsSubhome ||
    lodgeAndRoomsTranslations.ES.roomsSubhome;
  const roomSlides = t.slides;

  const [heroIndex, setHeroIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  useEffect(() => {
    if (isHeroPaused) return;
    const heroTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % roomSlides.length);
    }, 4500);
    return () => clearInterval(heroTimer);
  }, [isHeroPaused, roomSlides.length]);

  const goHome = () => {
    if (navigate) navigate('/');
    else window.location.href = '/';
  };

  const handleNavigate = (path) => {
    if (navigate) navigate(path);
    else window.location.href = path;
  };

  const prevHero = (e) => {
    e.stopPropagation();
    setHeroIndex((prev) => (prev === 0 ? roomSlides.length - 1 : prev - 1));
  };

  const nextHero = (e) => {
    e.stopPropagation();
    setHeroIndex((prev) => (prev + 1) % roomSlides.length);
  };

  const handleImgError = (e) => {
    if (e.target.src.endsWith('.png')) {
      e.target.src = e.target.src.replace('.png', '.jpg');
    } else if (e.target.src.endsWith('.jpg')) {
      e.target.src = e.target.src.replace('.jpg', '.png');
    }
  };

  const activeHeroRoom = roomSlides[heroIndex];

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#28211A] overflow-x-hidden">
      <Navbar lang={lang} setLang={setLang} darkText={false} navigate={navigate} />

      <section
        onMouseEnter={() => setIsHeroPaused(true)}
        onMouseLeave={() => setIsHeroPaused(false)}
        onClick={() => handleNavigate(activeHeroRoom.path)}
        className="relative w-full h-[85vh] lg:h-[840px] bg-[#2C3E35] overflow-hidden cursor-pointer select-none group"
      >
        {roomSlides.map((room, idx) => {
          const isActive = idx === heroIndex;
          return (
            <div
              key={room.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={room.image}
                onError={handleImgError}
                alt={`${t.roomAlt} ${room.title}`}
                className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75 pointer-events-none" />
            </div>
          );
        })}

        <button
          onClick={prevHero}
          aria-label={t.prevRoom}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/65 text-white p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <button
          onClick={nextHero}
          aria-label={t.nextRoom}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/65 text-white p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        <div className="relative z-20 h-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col justify-end items-center text-center pb-14 sm:pb-16">
          <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.25em] text-white/90 font-medium mb-2 drop-shadow-sm">
            {t.heroLabel}
          </span>
          <h1 className="font-serif text-white text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide drop-shadow-md transition-transform duration-300 group-hover:-translate-y-0.5">
            {activeHeroRoom.title}
          </h1>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2.5 mt-6"
          >
            {roomSlides.map((room, idx) => (
              <button
                key={room.id}
                onClick={() => setHeroIndex(idx)}
                aria-label={`${t.goTo} ${room.title}`}
                className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                  idx === heroIndex ? 'w-10 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <main className="pt-8 md:pt-12">
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pt-2 pb-4">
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

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="w-full h-[360px] sm:h-[460px] lg:h-[500px] overflow-hidden bg-[#EFECE6] shadow-sm">
              <img
                src="/images/subHome.png"
                onError={(e) => {
                  if (e.target.src.includes('subHome.png')) {
                    e.target.src = '/images/refugioHome.png';
                  } else {
                    handleImgError(e);
                  }
                }}
                alt={t.refugeImgAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center px-2 lg:px-6">
              <span className="font-sans text-xs uppercase tracking-widest text-[#8C8377] font-medium block mb-2">
                {t.refugeEyebrow}
              </span>
              <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-5">
                {t.refugeTitle}
              </h2>
              <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed font-light mb-8">
                {t.refugeText}
              </p>
              <div>
                <a
                  href="#catalogo-habitaciones"
                  className="inline-block bg-[#2C3E35] text-white font-sans text-xs sm:text-sm tracking-wider uppercase px-6 py-3.5 hover:bg-[#1f2d26] transition-colors"
                >
                  {t.refugeCta}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="catalogo-habitaciones" className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
          <div className="mb-10">
            <span className="font-sans text-xs uppercase tracking-widest text-[#8C8377] font-medium block mb-2">
              {t.gridEyebrow}
            </span>
            <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-4">
              {t.gridTitle}
            </h2>
            <p className="font-sans text-[#28211A]/80 text-sm sm:text-base font-light max-w-3xl leading-relaxed">
              {t.gridText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {roomSlides.map((room) => (
              <div
                key={room.id}
                onClick={() => handleNavigate(room.path)}
                className="relative w-full h-[360px] sm:h-[420px] lg:h-[452px] overflow-hidden bg-[#EFECE6] shadow-sm group cursor-pointer"
              >
                <img
                  src={room.image}
                  onError={handleImgError}
                  alt={room.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                <div className="absolute inset-0 p-7 sm:p-[38px] flex flex-col justify-end text-white z-10">
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal mb-1.5">
                    {room.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-white/90 font-light leading-relaxed mb-3 max-w-md">
                    {room.description}
                  </p>
                  <div>
                    <span className="inline-block font-sans text-xs sm:text-sm text-white border border-white/80 px-5 py-1.5 mt-2 group-hover:bg-white group-hover:text-[#2C3E35] transition-colors duration-300">
                      {t.viewRooms}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16 border-t border-[#2C3E35]/10">
          <div className="mb-8">
            <span className="font-sans text-xs uppercase tracking-widest text-[#8C8377] font-medium block mb-2">
              {t.ecoEyebrow}
            </span>
            <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal mb-3">
              {t.ecoTitle}
            </h2>
            <p className="font-sans text-[#28211A]/80 text-sm sm:text-base font-light max-w-3xl leading-relaxed">
              {t.ecoText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div
              onClick={() => handleNavigate('/experiencias/bienestar')}
              className="group cursor-pointer relative h-[420px] sm:h-[460px] overflow-hidden shadow-sm bg-[#EFECE6]"
            >
              <img
                src="/images/tinajasubHome.png"
                onError={(e) => {
                  if (e.target.src.includes('tinajasubHome.png')) {
                    e.target.src = '/images/tinajaHome.png';
                  } else {
                    handleImgError(e);
                  }
                }}
                alt={t.ecoCards.tinajas.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white">
                <h3 className="font-serif text-2xl sm:text-3xl mb-2 font-normal">
                  {t.ecoCards.tinajas.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/90 font-light leading-relaxed">
                  {t.ecoCards.tinajas.text}
                </p>
              </div>
            </div>

            <div
              onClick={() => handleNavigate('/experiencias/pesca-mosca')}
              className="group cursor-pointer relative h-[420px] sm:h-[460px] overflow-hidden shadow-sm bg-[#EFECE6]"
            >
              <img
                src="/images/pescasubHome.png"
                onError={(e) => {
                  if (e.target.src.includes('pescasubHome.png')) {
                    e.target.src = '/images/pescaMosca/pescasubHome.png';
                  } else {
                    handleImgError(e);
                  }
                }}
                alt={t.ecoCards.pesca.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white">
                <h3 className="font-serif text-2xl sm:text-3xl mb-2 font-normal">
                  {t.ecoCards.pesca.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/90 font-light leading-relaxed">
                  {t.ecoCards.pesca.text}
                </p>
              </div>
            </div>

            <div
              onClick={() => handleNavigate('/gastronomia')}
              className="group cursor-pointer relative h-[420px] sm:h-[460px] overflow-hidden shadow-sm bg-[#EFECE6]"
            >
              <img
                src="/images/boreksubHome.png"
                onError={(e) => {
                  if (e.target.src.includes('boreksubHome.png')) {
                    e.target.src = '/images/gastronomiaHome.png';
                  } else {
                    handleImgError(e);
                  }
                }}
                alt={t.ecoCards.borek.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white">
                <h3 className="font-serif text-2xl sm:text-3xl mb-2 font-normal">
                  {t.ecoCards.borek.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/90 font-light leading-relaxed">
                  {t.ecoCards.borek.text}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}

export default RoomsSubhome;