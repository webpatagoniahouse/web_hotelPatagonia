import { useState } from 'react';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { experiencesTranslations } from '../../i18n/experiencesTranslations';

export function BienestarTinajas({ lang = 'ES', setLang = () => {}, navigate }) {
  const t =
    experiencesTranslations[lang]?.bienestar ||
    experiencesTranslations.ES.bienestar;

  const galleryImages = [
    '/images/bienestarTinajas/tinaja1.png',
    '/images/bienestarTinajas/tinaja2.png',
    '/images/bienestarTinajas/tinajaHome.png',
  ];

  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    medioContacto: '',
    personas: '',
    fecha: '',
    horario: '',
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      const res = await fetch('/api/enviar-reserva', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo: 'tinajas', ...formData }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || t.errorFallback);
      }

      setStatus({
        type: 'success',
        message: t.successMsg,
      });
      setFormData({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        medioContacto: '',
        personas: '',
        fecha: '',
        horario: '',
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSending(false);
    }
  };

  const nextGallery = () => {
    setCurrentGalleryIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevGallery = () => {
    setCurrentGalleryIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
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

  const scrollToReservas = () => {
    const section = document.getElementById('reservas-tinajas');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goHome = () => {
    if (navigate) {
      navigate('/');
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#28211A] overflow-x-hidden">
      <Navbar lang={lang} setLang={setLang} darkText={true} navigate={navigate} />

      <main className="pt-20 md:pt-24">
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pt-2 pb-1">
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

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pt-3 pb-8 md:pt-4 md:pb-10">
          <div className="text-left mb-4 md:mb-5">
            <span className="font-sans text-xs uppercase tracking-widest text-[#8C8377] font-medium block mb-1.5">
              {t.eyebrow}
            </span>
            <h1 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-3">
              {t.title}
            </h1>
            <p className="font-sans text-[#28211A]/80 text-sm sm:text-base font-light max-w-3xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="w-full h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#EFECE6] shadow-sm">
            <img
              src="/images/tinajaExp.jpg"
              onError={(e) => {
                if (e.target.src.includes('tinajaExp.jpg')) {
                  e.target.src = '/images/tinajaExp.png';
                } else {
                  handleImgError(e);
                }
              }}
              alt={t.mainImgAlt}
              className="w-full h-full object-cover object-[center_70%]"
            />
          </div>
        </section>

        <section className="max-w-[1060px] mx-auto px-6 md:px-12 py-10 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:gap-24 items-stretch">
            {/* Programa 1 */}
            <div className="flex flex-col h-full w-full border border-[#C88E4B]/40 bg-[#F9F8F5] p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-5 flex items-center">
                <img
                  src="/images/bienestarTinajas/icono_tinajas.svg"
                  onError={handleImgError}
                  alt="Icono tinajas"
                  className="w-10 h-10 object-contain"
                />
              </div>

              <span className="font-sans text-[11px] uppercase tracking-widest text-[#8C8377] font-medium mb-2">
                PROGRAMA 1 – ESTADÍA Y TINAJAS
              </span>
              <h3 className="font-sans text-[#28211A] text-2xl sm:text-[26px] font-normal leading-snug mb-6">
                Descanso, tinajas y sabores
              </h3>

              <div className="font-sans text-[#28211A]/85 text-sm leading-relaxed space-y-5">
                <div>
                  <p className="font-semibold text-[#28211A] mb-2">Incluye:</p>
                  <ul className="space-y-1 font-light">
                    <li>· Habitación matrimonial</li>
                    <li>· Cena a la carta para dos personas</li>
                    <li>· Desayuno incluido</li>
                    <li>· 3 horas de tinaja</li>
                    <li>· Uso de bata y toallas</li>
                    <li>· Tragos a elección</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-[#28211A] mb-2">Paquetes disponibles:</p>
                  <ul className="space-y-1 font-light">
                    <li>2 personas — habitación doble</li>
                    <li>3 personas — habitación triple</li>
                    <li>4 personas — habitación cuádruple</li>
                    <li>Grupos más grandes — programa personalizado</li>
                  </ul>
                </div>
              </div>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={scrollToReservas}
                  className="bg-[#2C3E35] text-white font-sans text-xs sm:text-sm tracking-wide px-6 py-3 hover:bg-[#1f2d26] transition-colors cursor-pointer"
                >
                  Consultar disponibilidad
                </button>
              </div>
            </div>

            {/* Programa 2 */}
            <div className="flex flex-col h-full w-full border border-[#C88E4B]/40 bg-[#F9F8F5] p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-5 flex items-center">
                <img
                  src="/images/bienestarTinajas/icono_tinajas.svg"
                  onError={handleImgError}
                  alt="Icono tinajas"
                  className="w-10 h-10 object-contain"
                />
              </div>

              <span className="font-sans text-[11px] uppercase tracking-widest text-[#8C8377] font-medium mb-2">
                PROGRAMA 2 – TINAJAS Y GASTRONOMÍA
              </span>
              <h3 className="font-sans text-[#28211A] text-2xl sm:text-[26px] font-normal leading-snug mb-6">
                Tinajas y mesa patagónica
              </h3>

              <div className="font-sans text-[#28211A]/85 text-sm leading-relaxed space-y-5">
                <div>
                  <p className="font-semibold text-[#28211A] mb-2">Incluye:</p>
                  <ul className="space-y-1 font-light">
                    <li>· Almuerzo o cena a la carta</li>
                    <li>· 3 horas de tinaja</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-[#28211A] mb-2">Paquetes disponibles:</p>
                  <ul className="space-y-1 font-light">
                    <li>2 personas</li>
                    <li>3 personas</li>
                    <li>4 personas</li>
                    <li>5 personas</li>
                    <li>Grupos más grandes — programa personalizado</li>
                  </ul>
                </div>
              </div>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={scrollToReservas}
                  className="bg-[#2C3E35] text-white font-sans text-xs sm:text-sm tracking-wide px-6 py-3 hover:bg-[#1f2d26] transition-colors cursor-pointer"
                >
                  Consultar disponibilidad
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-10 md:py-14 border-t border-[#2C3E35]/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="w-full h-[380px] sm:h-[460px] lg:h-[500px] overflow-hidden shadow-sm bg-[#EFECE6]">
              <img
                src="/images/borekExp.png"
                onError={handleImgError}
                alt={t.borekImgAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center px-2 lg:px-6">
              <span className="font-sans text-xs uppercase tracking-widest text-[#8C8377] font-medium block mb-3">
                {t.borekEyebrow}
              </span>
              <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-5">
                {t.borekTitle}
              </h2>
              <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed font-light mb-8">
                {t.borekText}
              </p>
              <div>
                <button
                  onClick={() => {
                    if (navigate) navigate('/gastronomia');
                    else window.location.href = '/gastronomia';
                  }}
                  className="bg-[#2C3E35] text-white font-sans text-xs sm:text-sm tracking-wider uppercase px-6 py-3.5 hover:bg-[#1f2d26] transition-colors cursor-pointer"
                >
                  {t.borekCta}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-10 md:py-14 border-t border-[#2C3E35]/10">
          <div className="flex justify-between items-end mb-6">
            <h2 className="font-serif text-[#C88E4B] text-2xl sm:text-3xl font-normal">
              {t.galleryTitle}
            </h2>

            <div className="flex items-center gap-3">
              <button
                onClick={prevGallery}
                aria-label={t.prevImg}
                className="p-3 bg-[#2C3E35] text-white hover:bg-[#1f2d26] transition-colors rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>

              <button
                onClick={nextGallery}
                aria-label={t.nextImg}
                className="p-3 bg-[#2C3E35] text-white hover:bg-[#1f2d26] transition-colors rounded-full cursor-pointer"
              >
                <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative w-full overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-500 ease-in-out">
              <div className="h-[460px] sm:h-[560px] lg:h-[620px] bg-[#EFECE6] overflow-hidden shadow-sm">
                <img
                  src={galleryImages[currentGalleryIndex]}
                  onError={handleImgError}
                  alt={`${t.galleryAlt} ${currentGalleryIndex + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-102"
                />
              </div>

              <div className="hidden md:block h-[460px] sm:h-[560px] lg:h-[620px] bg-[#EFECE6] overflow-hidden shadow-sm">
                <img
                  src={galleryImages[(currentGalleryIndex + 1) % galleryImages.length]}
                  onError={handleImgError}
                  alt={`${t.galleryAlt} ${(currentGalleryIndex + 2) % galleryImages.length}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-102"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="reservas-tinajas" className="bg-[#F4F1EA] py-16 md:py-20 text-[#28211A]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <div className="flex flex-col justify-center">
                <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-4">
                  {t.formTitle}
                </h2>
                <p className="font-sans text-[#28211A]/80 text-sm sm:text-base lg:text-lg leading-relaxed max-w-md font-light">
                  {t.formSubtitle}
                </p>
              </div>

              <div className="bg-[#EFECE6] p-6 sm:p-8 border border-[#2C3E35]/10 flex flex-col gap-4">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.name}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.lastName}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.apellido}
                        onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.email}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.phone}
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.contactMethod}
                      </label>
                      <select
                        value={formData.medioContacto}
                        onChange={(e) => setFormData({ ...formData, medioContacto: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      >
                        <option value="">{t.selectPlaceholder}</option>
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Email">Email</option>
                        <option value="Llamada">{t.contactCall}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.people}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        placeholder="2"
                        value={formData.personas}
                        onChange={(e) => setFormData({ ...formData, personas: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.date}
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.fecha}
                        onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.schedule}
                      </label>
                      <select
                        value={formData.horario}
                        onChange={(e) => setFormData({ ...formData, horario: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      >
                        <option value="">{t.schedulePlaceholder}</option>
                        <option value="12:00 - 15:00">12:00 - 15:00 hrs</option>
                        <option value="15:30 - 18:30">15:30 - 18:30 hrs</option>
                        <option value="19:00 - 22:00">19:00 - 22:00 hrs</option>
                      </select>
                    </div>
                  </div>

                  {status && (
                    <p
                      className={`font-sans text-xs sm:text-sm p-3 border ${
                        status.type === 'success'
                          ? 'bg-[#2C3E35]/10 border-[#2C3E35]/30 text-[#2C3E35]'
                          : 'bg-red-50 border-red-200 text-red-700'
                      }`}
                    >
                      {status.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full bg-[#2C3E35] text-white font-sans text-sm font-medium py-3 hover:bg-[#1f2d26] transition-colors mt-3 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? t.sending : t.submit}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}

export default BienestarTinajas;