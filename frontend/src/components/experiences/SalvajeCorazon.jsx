import { useState } from 'react';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { experiencesTranslations } from '../../i18n/experiencesTranslations';

export function SalvajeCorazon({ lang = 'ES', setLang = () => {}, navigate }) {
  const t =
    experiencesTranslations[lang]?.salvaje ||
    experiencesTranslations.ES.salvaje;

  const [selectedTourId, setSelectedTourId] = useState(null);
  const selectedTour =
    t.toursData.find((tour) => tour.id === selectedTourId) || null;

  const [activeTab, setActiveTab] = useState(0);

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    destino: '',
    personas: '',
    fechaInicio: '',
    fechaFin: '',
    notas: '',
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    const formatFecha = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
    const fechasRango =
      formData.fechaInicio && formData.fechaFin
        ? `${formatFecha(formData.fechaInicio)} al ${formatFecha(formData.fechaFin)}`
        : formatFecha(formData.fechaInicio);

    try {
      const res = await fetch('/api/enviar-reserva', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo: 'salvaje_corazon',
          nombre: formData.nombre,
          apellido: formData.apellido,
          email: formData.email,
          telefono: formData.telefono,
          destino: formData.destino,
          personas: formData.personas,
          fechas: fechasRango,
          notas: formData.notas,
        }),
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
        destino: '',
        personas: '',
        fechaInicio: '',
        fechaFin: '',
        notas: '',
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSending(false);
    }
  };

  const handleImgError = (e) => {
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

  const scrollToReserva = () => {
    const el = document.getElementById('disena-expedicion');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#28211A] overflow-x-hidden font-sans">
      <Navbar lang={lang} setLang={setLang} darkText={false} navigate={navigate} />

      <main>
        <section className="relative w-full min-h-[85vh] flex flex-col justify-end pt-32 pb-16 overflow-hidden">
          <img
            src="/images/salvajeCorazon/heroSalvaje.png"
            onError={handleImgError}
            alt={t.heroAlt}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <p className="font-sans text-xs md:text-sm text-white font-medium tracking-wide flex items-center gap-1.5 mb-6 drop-shadow-md">
              <button
                onClick={goHome}
                className="hover:text-white hover:underline cursor-pointer transition-colors"
              >
                {t.breadcrumbHome}
              </button>
              <span>/</span>
              <span>{t.breadcrumbExp}</span>
              <span>/</span>
              <span className="text-[#AD9E7A]">{t.breadcrumbCurrent}</span>
            </p>

            <div className="max-w-2xl text-left drop-shadow-lg">
              <h1 className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-4">
                {t.heroTitle}
              </h1>
              <p className="font-sans text-white text-sm sm:text-base lg:text-lg leading-relaxed font-light mb-6">
                {t.heroSubtitle}
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-14 md:py-20 text-center flex flex-col items-center">
          <div className="w-72 sm:w-[420px] md:w-[540px] lg:w-[640px] mb-8 transition-all duration-300">
            <img
              src="/images/salvajeCorazon/logoSalvaje.png"
              onError={handleImgError}
              alt={t.logoAlt}
              className="w-full h-auto object-contain mx-auto"
            />
          </div>

          <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal mb-5">
            {t.beyondTitle}
          </h2>
          <p className="font-sans text-[#28211A]/80 text-sm sm:text-base max-w-3xl leading-relaxed font-light">
            {t.beyondText}
          </p>
        </section>

        <section className="relative w-full py-16 md:py-24 overflow-hidden bg-[#2C3E35]">
          <img
            src="/images/salvajeCorazon/tour1.png"
            onError={handleImgError}
            alt={t.toursBgAlt}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          <div className="relative z-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <h2 className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl font-normal mb-10 text-center drop-shadow-md">
              {t.toursTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {t.toursData.map((tour) => (
                <div
                  key={tour.id}
                  onClick={() => setSelectedTourId(tour.id)}
                  className="bg-[#1a2620]/40 backdrop-blur-md border border-white/25 p-6 sm:p-8 flex flex-col justify-between text-white min-h-[260px] sm:min-h-[290px] shadow-xl hover:bg-[#1a2620]/65 hover:border-white/40 transition-all duration-300 cursor-pointer group rounded-sm"
                >
                  <div>
                    <h3 className="font-sans text-xl sm:text-2xl font-normal mb-3 leading-snug group-hover:text-[#AD9E7A] transition-colors">
                      {tour.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm font-light text-white/90 leading-relaxed">
                      {tour.shortDesc}
                    </p>
                  </div>
                  <div className="pt-4 flex items-center gap-1 text-xs uppercase tracking-widest text-[#AD9E7A] font-semibold opacity-90 group-hover:opacity-100 transition-opacity">
                    <span>{t.exploreCta}</span>
                    <span>→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {selectedTour && (
          <div
            onClick={() => setSelectedTourId(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#F9F8F5] shadow-2xl rounded-sm overflow-hidden my-auto"
            >
              <button
                onClick={() => setSelectedTourId(null)}
                className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/90 text-white rounded-full p-2 transition-colors cursor-pointer"
                aria-label={t.closeModalAria}
              >
                <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="w-full h-[260px] sm:h-[340px] bg-[#EFECE6] relative">
                <img
                  src={selectedTour.imgModal}
                  onError={handleImgError}
                  alt={selectedTour.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 md:p-10 text-[#28211A] space-y-4">
                <h3 className="font-sans text-2xl sm:text-3xl text-[#2C3E35] font-normal leading-snug">
                  {selectedTour.title}
                </h3>

                <p className="font-sans text-sm sm:text-base font-light text-[#28211A]/85 leading-relaxed">
                  {selectedTour.shortDesc}
                </p>

                {selectedTour.duration && (
                  <p className="font-sans text-xs sm:text-sm font-semibold text-[#8C8377]">
                    {t.durationLabel}{' '}
                    <span className="font-normal text-[#28211A]">{selectedTour.duration}</span>
                  </p>
                )}

                {selectedTour.format && (
                  <p className="font-sans text-xs sm:text-sm font-semibold text-[#8C8377]">
                    {t.formatLabel}{' '}
                    <span className="font-normal text-[#28211A]">{selectedTour.format}</span>
                  </p>
                )}

                <div className="pt-2">
                  <p className="font-sans text-xs sm:text-sm font-semibold text-[#8C8377] mb-1">
                    {t.experienceLabel}
                  </p>
                  <p className="font-sans text-xs sm:text-sm font-light text-[#28211A]/85 leading-relaxed">
                    {selectedTour.experience}
                  </p>
                </div>

                {selectedTour.phases && selectedTour.phases.length > 0 && (
                  <div className="pt-2">
                    <p className="font-sans text-xs sm:text-sm font-semibold text-[#8C8377] mb-2">
                      {t.phasesLabel}
                    </p>
                    <ul className="space-y-1.5 font-sans text-xs sm:text-sm font-light text-[#28211A]/85">
                      {selectedTour.phases.map((phase, idx) => (
                        <li key={idx}>{phase}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-[#2C3E35]/10 flex justify-end">
                  <button
                    onClick={() => {
                      setSelectedTourId(null);
                      scrollToReserva();
                    }}
                    className="bg-[#2C3E35] text-white font-sans text-xs uppercase tracking-widest px-6 py-3 hover:bg-[#1f2d26] transition-colors cursor-pointer"
                  >
                    {t.quoteCta}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-14 md:py-20 border-t border-[#2C3E35]/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-14">
            <div className="w-full h-[320px] sm:h-[400px] lg:h-[440px] overflow-hidden bg-[#EFECE6] shadow-sm">
              <img
                src="/images/salvajeCorazon/historia.png"
                onError={handleImgError}
                alt={t.historyImgAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                {t.historyEyebrow}
              </span>
              <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal leading-tight mb-5">
                {t.historyTitleLine1}
                <br />
                {t.historyTitleLine2}
              </h2>
              <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed font-light">
                {t.historyText}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left pt-6">
            {t.pillars.map((pillar, idx) => (
              <div key={idx}>
                <h4 className="font-sans text-[#2C3E35] text-lg font-normal mb-2">
                  {pillar.title}
                </h4>
                <p className="font-sans text-[#28211A]/75 text-xs sm:text-sm leading-relaxed font-light">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="relative w-full py-16 md:py-24 overflow-hidden text-white">
          <img
            src="/images/salvajeCorazon/planificacion.png"
            onError={handleImgError}
            alt={t.planningBgAlt}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          <div className="relative z-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <div className="mb-8 drop-shadow-md">
              <h2 className="font-serif text-white text-3xl sm:text-4xl font-normal mb-2">
                {t.planningTitle}
              </h2>
              <p className="font-sans text-white/90 text-xs sm:text-sm font-light">
                {t.planningSubtitle}
              </p>
            </div>

            <div className="w-full">
              <div className="flex flex-wrap gap-2 border-b border-white/20">
                {t.planningTabs.map((tab, index) => {
                  const isActive = activeTab === index;
                  return (
                    <button
                      key={index}
                      onClick={() => setActiveTab(index)}
                      className={`px-5 py-3 font-sans text-xs sm:text-sm font-medium transition-all rounded-t-md cursor-pointer ${
                        isActive
                          ? 'bg-[#1a2620]/60 backdrop-blur-md text-white border-t-2 border-[#AD9E7A] -mb-px shadow-lg border-x border-white/20'
                          : 'bg-black/30 backdrop-blur-sm text-white/80 hover:bg-black/50 border-t border-x border-white/10'
                      }`}
                    >
                      {tab.title}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#1a2620]/45 backdrop-blur-md p-6 sm:p-8 lg:p-10 rounded-b-md rounded-tr-md shadow-2xl border border-white/20 min-h-[220px]">
                <ul className="space-y-4">
                  {t.planningTabs[activeTab].content.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-sans text-xs sm:text-sm font-light text-white leading-relaxed drop-shadow-sm"
                    >
                      <span className="text-[#AD9E7A] font-bold">•</span>
                      <span>
                        <strong className="font-semibold text-white">{item.bold} </strong>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="disena-expedicion" className="py-16 md:py-24 bg-[#F9F8F5]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <div className="bg-[#F4F1EA] border border-[#2C3E35]/10 shadow-sm p-8 sm:p-12 lg:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-5">
                    {t.formTitle}
                  </h2>
                  <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed font-light">
                    {t.formText}
                  </p>
                </div>

                <div className="lg:col-span-7 bg-[#EFECE6] p-6 sm:p-8 border border-[#2C3E35]/10 shadow-sm">
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-[#8C8377] uppercase tracking-wider mb-1">
                          {t.name}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.nombre}
                          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                          className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        />
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-[#8C8377] uppercase tracking-wider mb-1">
                          {t.lastName}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.apellido}
                          onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                          className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-[#8C8377] uppercase tracking-wider mb-1">
                          {t.email}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        />
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-[#8C8377] uppercase tracking-wider mb-1">
                          {t.phone}
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.telefono}
                          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                          className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-[#8C8377] uppercase tracking-wider mb-1">
                          {t.destination}
                        </label>
                        <select
                          value={formData.destino}
                          onChange={(e) => setFormData({ ...formData, destino: e.target.value })}
                          className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        >
                          <option value="">{t.destinationPlaceholder}</option>
                          {t.destinations.map((dest) => (
                            <option key={dest.value} value={dest.value}>
                              {dest.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-[#8C8377] uppercase tracking-wider mb-1">
                          {t.people}
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="20"
                          placeholder="2"
                          value={formData.personas}
                          onChange={(e) => setFormData({ ...formData, personas: e.target.value })}
                          className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-xs font-semibold text-[#8C8377] uppercase tracking-wider mb-1">
                          {t.dates}
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="date"
                            required
                            aria-label={t.startDateAria}
                            value={formData.fechaInicio}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                fechaInicio: e.target.value,
                                fechaFin:
                                  formData.fechaFin && formData.fechaFin < e.target.value
                                    ? ''
                                    : formData.fechaFin,
                              })
                            }
                            className="w-full bg-white border border-[#2C3E35]/15 px-2.5 py-2.5 font-sans text-xs sm:text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                          />
                          <input
                            type="date"
                            required
                            aria-label={t.endDateAria}
                            min={formData.fechaInicio || undefined}
                            value={formData.fechaFin}
                            onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                            className="w-full bg-white border border-[#2C3E35]/15 px-2.5 py-2.5 font-sans text-xs sm:text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-sans text-xs font-semibold text-[#8C8377] uppercase tracking-wider mb-1">
                          {t.notes}
                        </label>
                        <input
                          type="text"
                          value={formData.notas}
                          onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                          className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        />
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
                      className="w-full bg-[#2C3E35] text-white font-sans text-xs uppercase tracking-widest font-semibold py-3.5 hover:bg-[#1f2d26] transition-colors mt-3 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {sending ? t.sending : t.submit}
                    </button>
                  </form>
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

export default SalvajeCorazon;