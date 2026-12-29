import { translations } from '../../i18n/translations';

export function Experiences({ lang = 'ES' }) {
  const t = translations[lang]?.home?.experiences || translations.ES.home.experiences;

  return (
    <div className="bg-[#F9F8F5] flex flex-col gap-16 py-14">
      <section className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="w-full h-[360px] sm:h-[420px] lg:h-[460px]">
            <img
              src="/images/tinajaHome.png"
              alt={t.wellness.eyebrow}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col items-start justify-center">
            <span className="font-sans text-xs uppercase tracking-widest text-[#8C8377] font-medium block mb-3">
              {t.wellness.eyebrow}
            </span>
            <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal leading-tight mb-4">
              {t.wellness.title}
            </h2>
            <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              {t.wellness.text}
            </p>
            <a
              href="#tinajas"
              className="px-6 py-3 bg-[#2C3E35] text-white font-sans text-sm font-medium hover:bg-[#1f2d26] transition-colors"
            >
              {t.wellness.cta}
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="flex flex-col items-start justify-center order-2 lg:order-1">
            <span className="font-sans text-xs uppercase tracking-widest text-[#8C8377] font-medium block mb-3">
              {t.gastronomy.eyebrow}
            </span>
            <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal leading-tight mb-4">
              {t.gastronomy.title}
            </h2>
            <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              {t.gastronomy.text}
            </p>
            <a
              href="#borek"
              className="px-6 py-3 bg-[#2C3E35] text-white font-sans text-sm font-medium hover:bg-[#1f2d26] transition-colors"
            >
              {t.gastronomy.cta}
            </a>
          </div>

          <div className="w-full h-[360px] sm:h-[420px] lg:h-[460px] order-1 lg:order-2">
            <img
              src="/images/borekHome.png"
              alt={t.gastronomy.eyebrow}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}