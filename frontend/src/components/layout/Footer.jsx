import { translations } from '../../i18n/translations';

export function Footer({ lang = 'ES' }) {
  const t = translations[lang]?.footer || translations.ES.footer;

  const handleLogoError = (e) => {
    const src = e.currentTarget.src;
    if (src.endsWith('.png')) {
      e.currentTarget.src = src.replace('.png', '.svg');
    } else if (src.endsWith('.svg')) {
      e.currentTarget.src = src.replace('.svg', '.jpg');
    }
  };

  return (
    <footer className="bg-[#212F2B] text-white py-[64px] px-6 md:px-12 lg:px-[80px]">
      <div className="max-w-[1440px] mx-auto space-y-[32px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pb-[32px] border-b border-white/15">
          <div className="md:col-span-4 flex flex-col justify-between items-start">
            <div>
              <img
                src="/images/patagonialogoHome.png"
                alt="Patagonia House Logo"
                className="h-28 md:h-36 w-auto object-contain mb-4"
              />
              <h3 className="font-serif text-2xl font-normal text-white">
                Patagonia House
              </h3>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#8C8377] font-medium block mt-1">
                {t.tagline}
              </span>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2 font-sans text-sm text-white/80 justify-start pt-2">
            <span className="text-white font-medium underline underline-offset-4 decoration-white/30 mb-2">
              {t.location}
            </span>
            <p className="leading-relaxed">
              Camino Campo<br />
              Alegre S/N<br />
              Coyhaique, XI Región<br />
              Chile<br />
              <span className="text-white/60 text-xs mt-1 block">
                {t.postalCode}
              </span>
            </p>
          </div>

          <div className="md:col-span-5 w-full h-64 md:h-72 rounded-xl overflow-hidden border border-white/15 relative shadow-lg bg-stone-900">
            <iframe
              title="Ubicación Hotel Patagonia House Coyhaique"
              src="https://maps.google.com/maps?q=Hotel%20Patagonia%20House%20Coyhaique&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 contrast-[1.05]"
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2 items-start">
          <div className="md:col-span-4 flex flex-col items-start">
            <h4 className="font-serif text-xl font-normal text-white">
              Patagonia House
            </h4>
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#8C8377] font-medium block mb-2">
              {t.tagline}
            </span>
            <p className="font-sans text-xs text-white/70 leading-relaxed max-w-xs">
              {t.description}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-1 font-sans text-xs text-white/80">
            <span className="text-white font-medium text-sm mb-1">{t.contactTitle}</span>
            <a
              href="mailto:recepcion@patagonia-house.com"
              className="hover:text-white transition-colors underline decoration-white/30 w-fit"
            >
              recepcion@patagonia-house.com
            </a>
            <p>{t.emergencies}: +56933617995</p>
            <p>{t.reception}: +56672211488</p>
            <p className="text-white/50 text-[11px] mt-2">
              {t.socialPending}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2 font-sans text-xs text-white/80">
            <a
              href="#cancelacion"
              className="hover:text-white transition-colors underline underline-offset-4 decoration-white/30 w-fit"
            >
              {t.cancellation}
            </a>
            <a
              href="#faq"
              className="hover:text-white transition-colors underline underline-offset-4 decoration-white/30 w-fit"
            >
              {t.faq}
            </a>
          </div>

          <div className="md:col-span-2 flex justify-start md:justify-end items-center">
            <img
              src="/images/logo_chile_footer.png"
              onError={handleLogoError}
              alt="Marca Chile"
              className="h-20 md:h-24 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
