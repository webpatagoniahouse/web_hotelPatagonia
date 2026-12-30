import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { lodgeAndRoomsTranslations } from '../../i18n/lodgeAndRoomsTranslations';

const pillarIcons = {
  entorno: (
    <svg className="w-12 h-12 sm:w-14 sm:h-14 text-[#C88E4B]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10C15 18 11 24 11 30a10 10 0 0 0 20 0c0-6-4-12-10-20Z" />
      <path d="M31 15c3.5 5 6 9 6 13.5a6.5 6.5 0 0 1-6.5 6.5c-1.5 0-2.9-.5-4-1.3" />
    </svg>
  ),
  energia: (
    <svg className="w-12 h-12 sm:w-14 sm:h-14 text-[#C88E4B]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 32c-2.5-2.2-5-6-5-10.5a11 11 0 1 1 22 0c0 4.5-2.5 8.3-5 10.5v4H18v-4Z" />
      <path d="M19 40h10" />
      <path d="M21 43h6" />
      <path d="M25.5 14l-5 8h4.5l-2 7 5.5-8.5H24l1.5-6.5Z" />
    </svg>
  ),
  comunidad: (
    <svg className="w-12 h-12 sm:w-14 sm:h-14 text-[#C88E4B]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.5 17.5a3.5 3.5 0 0 0-5 0l-.5.5-.5-.5a3.5 3.5 0 0 0-5 5L16 28l5.5-5.5a3.5 3.5 0 0 0 0-5Z" />
      <path d="M10 34l6-4h9c2 0 3.5 1.2 3.5 2.8S27 35.5 25 35.5h-5" />
      <path d="M25 35.5l10.5-6.5a2.5 2.5 0 0 1 2.7 4.2L26 41c-2.5 1.5-5.5 1.8-8.5 1L10 39.5" />
    </svg>
  ),
  naturaleza: (
    <svg className="w-12 h-12 sm:w-14 sm:h-14 text-[#C88E4B]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 8l-9 9h4.5L13 25h5l-6 9h24l-6-9h5l-6.5-8H33l-9-9Z" />
      <path d="M24 34v8" />
    </svg>
  ),
  construccion: (
    <svg className="w-12 h-12 sm:w-14 sm:h-14 text-[#C88E4B]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 8L9 19l15 11 15-11L24 8Z" />
      <path d="M16.5 13.5l15 11" />
      <path d="M31.5 13.5l-15 11" />
      <path d="M9 26l15 11 15-11" />
      <path d="M9 32l15 11 15-11" />
    </svg>
  ),
  limpieza: (
    <svg className="w-12 h-12 sm:w-14 sm:h-14 text-[#C88E4B]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 15l4 23h20l4-23" />
      <path d="M11 22c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2" />
    </svg>
  ),
};

export function ElLodge({ lang = 'ES', setLang = () => {}, navigate }) {
  const t =
    lodgeAndRoomsTranslations[lang]?.elLodge ||
    lodgeAndRoomsTranslations.ES.elLodge;

  const goHome = () => {
    if (navigate) navigate('/');
    else window.location.href = '/';
  };

  const handleImgError = (e) => {
    const src = e.target.src;
    if (src.endsWith('.svg')) {
      e.target.src = src.replace('.svg', '.png');
    } else if (src.endsWith('.png')) {
      e.target.src = src.replace('.png', '.jpg');
    } else if (src.endsWith('.jpg')) {
      e.target.src = src.replace('.jpg', '.png');
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#28211A] overflow-x-hidden font-sans">
      <Navbar darkText={true} lang={lang} navigate={navigate} setLang={setLang} />

      <main className="pt-28 md:pt-36">
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pt-2 pb-5">
          <p className="font-sans text-xs md:text-sm text-[#9E978E] font-normal tracking-wide flex items-center gap-1.5">
            <button
              onClick={goHome}
              className="hover:text-[#28211A] hover:underline cursor-pointer transition-colors"
            >
              {t.breadcrumbHome}
            </button>
            <span>/</span>
            <span>{t.breadcrumbSection}</span>
            <span>/</span>
            <span className="text-[#C88E4B]">{t.breadcrumbCurrent}</span>
          </p>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="w-full h-[280px] sm:h-[420px] lg:h-[520px] overflow-hidden bg-[#EFECE6]">
            <img
              src="/images/logge/foter_panel.png"
              onError={handleImgError}
              alt={t.heroAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-16 lg:px-28 py-14 md:py-20">
          <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
            <p className="font-sans text-sm sm:text-base text-[#28211A] leading-relaxed font-normal">
              {t.intro1}
            </p>
          </div>

          <div className="flex justify-center items-center mb-16 md:mb-20">
            <img
              src="/images/logge/logo_turismo.png"
              onError={(e) => {
                if (!e.currentTarget.dataset.triedSernatur) {
                  e.currentTarget.dataset.triedSernatur = 'true';
                  e.currentTarget.src = '/images/logge/logo_sernatur.png';
                } else {
                  handleImgError(e);
                }
              }}
              alt={t.certTurismoAlt}
              className="h-24 sm:h-28 w-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-14 max-w-4xl mx-auto">
            {t.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col items-center text-center px-2"
              >
                <div className="mb-4 flex items-center justify-center">
                  {pillarIcons[pillar.id] || (
                    <img
                      src={pillar.icon}
                      onError={handleImgError}
                      alt={pillar.title}
                      className="w-14 h-14 object-contain"
                    />
                  )}
                </div>
                <h2 className="font-sans text-base sm:text-[18px] text-[#28211A] font-normal mb-2.5">
                  {pillar.title}
                </h2>
                <p className="font-sans text-xs sm:text-[13px] text-[#3D3832] leading-relaxed font-normal max-w-sm">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-16 lg:px-28 pb-16 md:pb-24">
          <article className="bg-[#EFECE6] overflow-hidden">
            <div className="w-full h-[260px] sm:h-[380px] lg:h-[460px] overflow-hidden bg-[#E5E1D8]">
              <img
                src={t.principles?.image || '/images/logge/foter_panel.png'}
                onError={handleImgError}
                alt={t.principles?.title || 'Declaración de principios'}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-8 py-10 sm:px-12 sm:py-12 md:px-14 md:py-14">
              <h3 className="font-sans text-xl sm:text-2xl text-[#28211A] font-normal mb-6">
                {t.principles?.title}
              </h3>

              <p className="font-sans text-sm sm:text-[15px] text-[#28211A] font-normal mb-4">
                {t.principles?.intro}
              </p>

              <ul className="list-disc list-inside space-y-1.5 font-sans text-xs sm:text-sm text-[#3D3832] leading-relaxed font-normal mb-6 pl-1">
                {t.principles?.items?.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <p className="font-sans text-xs sm:text-sm text-[#3D3832] leading-relaxed font-normal max-w-3xl">
                {t.principles?.closing}
              </p>
            </div>
          </article>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}

export default ElLodge;