import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { lodgeAndRoomsTranslations } from '../../i18n/lodgeAndRoomsTranslations';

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
          <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
            <p className="font-sans text-sm sm:text-[15px] text-[#28211A] leading-relaxed font-normal mb-5">
              {t.intro1}
            </p>
            <p className="font-sans text-sm sm:text-[15px] text-[#28211A] font-normal">
              {t.intro2}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-12 max-w-4xl mx-auto">
            {t.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col items-center text-center px-2"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 mb-4 flex items-center justify-center">
                  <img
                    src={pillar.icon}
                    onError={handleImgError}
                    alt={pillar.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h2 className="font-sans text-base sm:text-[18px] text-[#28211A] font-normal mb-2">
                  {pillar.title}
                </h2>
                <p className="font-sans text-xs sm:text-[13px] text-[#3D3832] leading-relaxed font-normal max-w-sm">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-16 lg:px-28 pb-12 md:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-12">
            {t.cards.map((card) => (
              <article
                key={card.id}
                className="bg-[#EFECE6] flex flex-col overflow-hidden"
              >
                <div className="w-full h-[220px] sm:h-[260px] lg:h-[280px] overflow-hidden bg-[#E5E1D8]">
                  <img
                    src={card.image}
                    onError={handleImgError}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="px-8 py-9 sm:px-10 sm:py-10 flex-1 flex flex-col">
                  <h3 className="font-sans text-lg sm:text-[19px] text-[#28211A] font-normal leading-snug mb-5">
                    {card.title}
                  </h3>
                  <div className="space-y-3.5 font-sans text-[13px] sm:text-sm text-[#3D3832] leading-relaxed font-normal">
                    {card.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#F9F8F5] py-[50px]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-16 lg:px-28">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-10 items-center">
              <div className="flex justify-center md:justify-start">
                <div className="w-full max-w-[500px] h-[190px] sm:h-[230px] lg:h-[270px] flex items-center justify-center">
                  <img
                    src="/images/logge/logo_turismo.png"
                    onError={handleImgError}
                    alt={t.certTurismoAlt}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="flex justify-center items-center">
                <div className="h-[190px] sm:h-[230px] lg:h-[270px] flex items-center justify-center">
                  <img
                    src="/images/logge/logo_sernatur.png"
                    onError={handleImgError}
                    alt={t.certSernaturAlt}
                    className="h-full w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}

export default ElLodge;