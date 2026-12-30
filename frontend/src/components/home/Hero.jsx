import { translations } from '../../i18n/translations';
import { siteMedia } from '../../config/siteMedia';

export function Hero({ lang = 'ES' }) {
  const t = translations[lang]?.home?.hero || translations.ES.home.hero;
  const media = siteMedia.home.hero;

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-end pt-32 pb-16 bg-[#2C3E35] overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={media.poster}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={media.video} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />

      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-xl text-left">
          <h1 className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-4">
            {t.titleLine1}
            <br />
            {t.titleLine2}
          </h1>

          <p className="font-sans text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;