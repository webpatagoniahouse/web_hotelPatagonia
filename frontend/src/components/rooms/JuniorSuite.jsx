import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { openBooking } from '../config/booking';
import { lodgeAndRoomsTranslations } from '../../i18n/lodgeAndRoomsTranslations';
import { RoomGallery } from './RoomGallery';

const baseJuniorSuiteRooms = [
  {
    id: 'san-lorenzo',
    name: 'San Lorenzo Family Junior Suite',
    images: [
      '/images/SanLorenzo/sanlorenzo1.png',
      '/images/SanLorenzo/sanlorenzo2.png',
      '/images/SanLorenzo/sanlorenzo3.png',
      '/images/SanLorenzo/sanlorenzo4.png',
      '/images/SanLorenzo/sanlorenzo5.png',
    ],
    fallbackImages: [
      '/PATAGONIA HOUSE/HABITACIONES/San Lorenzo/sanlorenzo1.png',
      '/PATAGONIA HOUSE/HABITACIONES/San Lorenzo/sanlorenzo2.png',
      '/PATAGONIA HOUSE/HABITACIONES/San Lorenzo/sanlorenzo3.png',
      '/PATAGONIA HOUSE/HABITACIONES/San Lorenzo/sanlorenzo4.png',
      '/PATAGONIA HOUSE/HABITACIONES/San Lorenzo/sanlorenzo5.png',
    ],
  },
  {
    id: 'arrayan-y-luma',
    name: 'Arrayán y Luma',
    images: [
      '/images/Arrayan/arrayan1.png',
      '/images/Arrayan/arrayan2.png',
      '/images/Arrayan/arrayan3.png',
      '/images/Arrayan/arrayan4.png',
    ],
    fallbackImages: [
      '/PATAGONIA HOUSE/HABITACIONES/Arrayán y Luma/arrayan1.png',
      '/PATAGONIA HOUSE/HABITACIONES/Arrayán y Luma/arrayan2.png',
      '/PATAGONIA HOUSE/HABITACIONES/Arrayán y Luma/arrayan3.png',
      '/PATAGONIA HOUSE/HABITACIONES/Arrayán y Luma/arrayan4.png',
    ],
  },
];

function RoomCard({ room, t, onReserveClick, reversed = false }) {
  return (
    <section className="w-full py-12 md:py-16">
      <div
        className={`grid grid-cols-1 items-center ${
          reversed ? 'lg:grid-cols-[62%_38%]' : 'lg:grid-cols-[38%_62%]'
        }`}
      >
        <div
          className={`flex flex-col items-center justify-center text-center px-6 md:px-12 pb-8 lg:pb-0 ${
            reversed ? 'lg:order-2 lg:pl-12 lg:pr-20' : 'lg:order-1 lg:pl-20 lg:pr-12'
          }`}
        >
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

        <div className={reversed ? 'lg:order-1' : 'lg:order-2'}>
          <RoomGallery
            images={room.images}
            fallbackImages={room.fallbackImages}
            alt={room.name}
          />
        </div>
      </div>
    </section>
  );
}

export function JuniorSuite({ lang = 'ES', setLang = () => {}, navigate }) {
  const dict = lodgeAndRoomsTranslations[lang] || lodgeAndRoomsTranslations.ES;
  const t = dict.roomsCommon;
  const roomTexts = dict.rooms.juniorSuite;

  const juniorSuiteRooms = baseJuniorSuiteRooms.map((r) => ({
    ...r,
    ...(roomTexts[r.id] || {}),
  }));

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
          src="/images/habitacionJuniorSuite.png"
          onError={handleImgErrorFallback}
          alt="Junior Suite Patagonia House"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75 pointer-events-none" />

        <div className="absolute inset-0 z-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col justify-end items-center text-center pb-14 sm:pb-16">
          <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.25em] text-white/90 font-medium mb-2 drop-shadow-sm">
            {t.heroLabel}
          </span>
          <h1 className="font-serif text-white text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide drop-shadow-md">
            Junior Suite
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
            <span className="text-[#C88E4B]">Junior Suite</span>
          </p>
        </section>

        <div className="flex flex-col divide-y divide-[#2C3E35]/10">
          {juniorSuiteRooms.map((room, idx) => (
            <RoomCard
              key={room.id}
              room={room}
              t={t}
              reversed={idx % 2 === 1}
              onReserveClick={() => openBooking(room.id)}
            />
          ))}
        </div>

        <section className="bg-[#F9F8F5] py-8 md:py-12 border-t border-[#8C8377]/15">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <img
              src="/images/ameneidadesJunior.png"
              onError={(e) => {
                if (e.target.src.includes('ameneidadesJunior.png')) {
                  e.target.src = '/images/ameneidades.png';
                }
              }}
              alt="Amenidades Junior Suite Patagonia House"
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

      <Footer lang={lang} />
    </div>
  );
}

export default JuniorSuite;