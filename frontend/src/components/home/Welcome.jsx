import { translations } from '../../i18n/translations';

export function Welcome({ lang = 'ES' }) {
  const t = translations[lang]?.home?.welcome || translations.ES.home.welcome;

  return (
    <section className="bg-[#F9F8F5] py-12 text-center">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
          <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal">
            {t.title}
          </h2>

          <div className="flex flex-col gap-4 font-sans text-[#28211A] text-base md:text-lg leading-relaxed">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}