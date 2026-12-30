import { translations } from '../../i18n/translations';
import { siteMedia } from '../../config/siteMedia';

export function CtaBanner({ lang = 'ES' }) {
  const t = translations[lang]?.home?.ctaBanner || translations.ES.home.ctaBanner;
  const media = siteMedia.home.ctaBanner;

  return (
    <section
      style={{ backgroundImage: `url('${media.image}')` }}
      className="relative bg-cover bg-center bg-no-repeat py-12 md:py-16"
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-3xl">
        <h2 className="font-serif text-white text-3xl sm:text-4xl font-bold leading-tight">
          {t.title}
        </h2>

        <p className="font-sans text-white text-base md:text-lg mt-3 mb-6">
          {t.text}
        </p>

        <a
          href={media.link}
          className="inline-flex items-center justify-center px-6 py-2.5 border border-white bg-transparent text-white font-sans font-semibold hover:bg-white hover:text-ph-oscuro transition-colors duration-300"
        >
          {t.cta}
        </a>
      </div>
    </section>
  );
}