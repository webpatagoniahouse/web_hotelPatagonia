import { translations } from '../../i18n/translations';
import { siteMedia } from '../../config/siteMedia';

export function LocationMap({ lang = 'ES' }) {
  const t = translations[lang]?.home?.locationMap || translations.ES.home.locationMap;
  const media = siteMedia.home.locationMap;

  return (
    <section className="w-full bg-[#F9F8F5]">
      <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[600px] overflow-hidden">
        <img
          src={media.image}
          alt="Ubicación Patagonia House"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none"></div>

        <div className="absolute bottom-8 left-0 right-0 z-10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-white">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal mb-2 leading-tight">
              {t.title}
            </h2>
            <p className="font-sans text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed font-light">
              {t.addressLine1}
              <br />
              {t.addressLine2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}