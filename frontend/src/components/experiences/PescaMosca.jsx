import { useState, useRef, useEffect } from 'react';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { experiencesTranslations } from '../../i18n/experiencesTranslations';

export function PescaMosca({ lang = 'ES', setLang = () => {}, navigate }) {
  const t =
    experiencesTranslations[lang]?.pesca || experiencesTranslations.ES.pesca;

  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch((error) => {
        console.warn('Autoplay bloqueado por el navegador o video no encontrado:', error);
      });
    }
  }, []);

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    programa: '',
    pescadores: '',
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
          tipo: 'pesca',
          nombre: formData.nombre,
          apellido: formData.apellido,
          email: formData.email,
          telefono: formData.telefono,
          programa: formData.programa,
          pescadores: formData.pescadores,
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
        programa: '',
        pescadores: '',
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

  const scrollToForm = (programaValue = '') => {
    if (programaValue) {
      setFormData((prev) => ({ ...prev, programa: programaValue }));
    }
    const formSection = document.getElementById('reserva-pesca');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goHome = () => {
    if (navigate) {
      navigate('/');
    } else {
      window.location.href = '/';
    }
  };

  const fishingModalities = [
    {
      img: '/images/pescaMosca/arroyos.jpg',
      alt: 'Arroyos de Montaña',
      title: 'Arroyos de Montaña',
      subtitle: '(Small Stream Fishing)',
      text: (
        <>
          Pesca técnica a pez visto (<em>sight-fishing</em>) y presentaciones
          delicadas con mosca seca en <em>spring creeks</em> cristalinos.
        </>
      ),
    },
    {
      img: '/images/pescaMosca/flotadas.jpg',
      alt: 'Flotadas en río patagónico',
      title: 'Flotadas',
      subtitle: '(Float Trips)',
      text: (
        <>
          Jornadas en <em>drift boat</em> recorriendo ríos medianos y caudalosos
          con paisajes cordilleranos ininterrumpidos.
        </>
      ),
    },
    {
      img: '/images/pescaMosca/lagos.jpg',
      alt: 'Pesca en lagos y lagunas',
      title: 'Lagos y Lagunas',
      subtitle: '(Stillwater)',
      text: 'Pesca en aguas calmas y profundas en busca de grandes truchas residentes.',
    },
  ];

  const fishingPrograms = [
    {
      title: 'Mini Adventure',
      duration: '2 días / 3 noches',
      description: 'Escapada intensa para conocer las cuencas clave de Coyhaique.',
      value: 'mini-adventure',
    },
    {
      title: 'Extended Explorer',
      duration: '4 días / 5 noches',
      description: 'Mayor diversidad de escenarios entre flotadas, vadeo y lagos.',
      value: 'extended-explorer',
    },
    {
      title: 'Recommended Program',
      duration: '6 días / 7 noches',
      description:
        'Nuestra experiencia insignia: más ríos explorados, mejor adaptación al clima y una conexión profunda con la Patagonia.',
      value: 'recommended-program',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#28211A] overflow-x-hidden font-sans">
      <Navbar lang={lang} setLang={setLang} darkText={false} navigate={navigate} />

      <main>
        <section className="relative w-full min-h-[85vh] flex flex-col justify-end pt-32 pb-16 bg-[#2C3E35] overflow-hidden">
          <img
            src="/images/pescaMosca/ecosistemaTrucha.png"
            onError={handleImgError}
            alt={t.heroAlt}
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-80"
          />

          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/images/pescaMosca/ecosistemaTrucha.png"
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-90"
          >
            <source src="/images/pescaMosca/pescaVideo.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />

          <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <p className="font-sans text-xs md:text-sm text-white/80 font-medium tracking-wide flex items-center gap-1.5 mb-6">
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

            <div className="max-w-2xl text-left">
              <h1 className="font-serif text-white text-2xl sm:text-3xl lg:text-4xl font-normal leading-tight mb-4">
                {t.heroTitle}
              </h1>

              <p className="font-sans text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
                {t.heroSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Sección 3: Imagen izquierda / Texto derecha */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-14 lg:py-[56px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="w-full h-[340px] sm:h-[400px] lg:h-[420px] overflow-hidden bg-[#EFECE6]">
              <img
                src="/images/pescaMosca/expedicion.jpg"
                onError={handleImgError}
                alt="Río patagónico desde el aire"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                SOBRE NUESTROS GUÍAS
              </span>
              <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal leading-tight mb-5">
                Excelencia y conocimiento profundo del territorio
              </h2>
              <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed font-light mb-8">
                Fundado en Coyhaique por Guillermo Cifuentes y su familia, Fat Trout
                Outfitters nace de la pasión por la pesca con mosca y el respeto
                irrestricto por la naturaleza intacta de la Patagonia chilena. Con más de
                15 años guiando a pescadores de todo el mundo, cada programa se
                construye a la medida de tus expectativas, nivel de experiencia y estilo
                de lance.
              </p>
              <div>
                <button
                  onClick={() => scrollToForm()}
                  className="bg-[#2C3E35] text-white font-sans text-xs sm:text-sm tracking-wide px-7 py-3.5 hover:bg-[#1f2d26] transition-colors cursor-pointer"
                >
                  Diseñar expedición de pesca
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 4: Texto izquierda / Imagen derecha */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-14 lg:py-[100px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="flex flex-col justify-center order-2 lg:order-1">
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                EL TERRITORIO &amp; LAS AGUAS
              </span>
              <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal leading-tight mb-5">
                Cada día en el agua
                <br />
                es distinto
              </h2>
              <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed font-light max-w-md">
                Moldeado por el clima, la luz y el ritmo propio de la Patagonia, nuestro
                territorio ofrece uno de los entornos de trucha marrón (<em>Brown Trout</em>) y
                arcoíris (<em>Rainbow Trout</em>) salvajes más diversos del mundo.
              </p>
            </div>

            <div className="w-full h-[340px] sm:h-[400px] lg:h-[420px] overflow-hidden bg-[#EFECE6] order-1 lg:order-2">
              <img
                src="/images/pescaMosca/territorio.jpg"
                onError={handleImgError}
                alt="Bosque otoñal en la Patagonia"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Franja de 3 destacados */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-8 lg:pb-[100px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 text-center md:text-left">
            <p className="font-sans text-[#B89056] text-base sm:text-lg leading-snug font-light">
              <strong className="font-semibold">15+ años</strong> guiando en
              <br />
              aguas de la Patagonia
            </p>
            <p className="font-sans text-[#B89056] text-base sm:text-lg leading-snug font-light">
              <strong className="font-semibold">Máx. 2</strong> pescadores por
              <br />
              guía profesional local
            </p>
            <p className="font-sans text-[#B89056] text-base sm:text-lg leading-snug font-light">
              <strong className="font-semibold">Acceso exclusivo</strong> a ríos,
              <br />
              arroyos y lagunas de Aysén
            </p>
          </div>
        </section>

        {/* 3 tarjetas con imágenes verticales y descripciones */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[82px] pb-16 md:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {fishingModalities.map((item, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="w-full aspect-[4/5] overflow-hidden bg-[#EFECE6] mb-5">
                  <img
                    src={item.img}
                    onError={handleImgError}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-sans text-[#28211A] text-xl font-normal leading-snug mb-3">
                  {item.title}
                  <br />
                  <span className="italic">{item.subtitle}</span>
                </h3>
                <p className="font-sans text-[#28211A]/80 text-xs sm:text-sm leading-relaxed font-light">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sección Refugio */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pb-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-4 flex flex-col justify-center">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                TU REFUGIO EN COYHAIQUE
              </span>
              <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal leading-tight mb-5">
                Más que alojamiento, parte de la experiencia
              </h2>
              <p className="font-sans text-[#28211A]/80 text-xs sm:text-sm leading-relaxed font-light">
                Ubicado al pie del Cerro Mackay —a solo 3 minutos del centro de
                Coyhaique y 45 minutos del Aeropuerto de Balmaceda—, Patagonia House
                es el punto de encuentro ideal tras una intensa jornada en el río. Con
                capacidad exclusiva para hasta 12 huéspedes, el lodge combina descanso
                silencioso, cocina de origen con ingredientes locales, vinos chilenos
                y cenas gourmet.
              </p>
            </div>

            <div className="lg:col-span-8 w-full h-[340px] sm:h-[440px] lg:h-[520px] overflow-hidden bg-[#EFECE6]">
              <img
                src="/images/pescaMosca/refugio.jpg"
                onError={handleImgError}
                alt="Refugio Patagonia House en Coyhaique"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Sección Programas de pesca */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pb-16 md:pb-24">
          <div className="relative w-full min-h-[620px] lg:min-h-[700px] overflow-hidden bg-[#2C3E35]">
            <img
              src="/images/pescaMosca/programa.png"
              onError={handleImgError}
              alt="Programas de pesca con mosca en la Patagonia"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />

            <div className="absolute inset-0 bg-black/15 z-0 pointer-events-none" />

            <div className="relative z-10 w-full md:w-[400px] lg:w-[36%] min-h-[620px] lg:min-h-[700px] bg-[#1a221d]/65 backdrop-blur-md px-9 py-10 text-white border-r border-white/15 flex flex-col justify-between">
              <div>
                <h2 className="font-sans text-white text-3xl sm:text-4xl font-light leading-tight mb-9">
                  Programas de pesca
                </h2>

                <div className="space-y-8">
                  {fishingPrograms.map((program) => (
                    <div key={program.value}>
                      <h3 className="font-sans font-normal text-white text-xl sm:text-2xl leading-snug mb-1">
                        {program.title}
                      </h3>
                      <p className="font-sans text-white/80 text-xs font-light mb-2">
                        {program.duration}
                      </p>
                      <p className="font-sans text-white/90 text-xs leading-relaxed font-light mb-3.5 max-w-xs">
                        {program.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => scrollToForm(program.value)}
                        className="border border-white/60 text-white font-sans text-[11px] tracking-wide px-4 py-1.5 hover:bg-white hover:text-[#2C3E35] transition-colors cursor-pointer"
                      >
                        Consultar disponibilidad
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <p className="font-sans italic text-white/80 text-[11px] leading-relaxed font-light mt-10 max-w-xs">
                Tarifas a consultar según fechas y tamaño del grupo. También ofrecemos
                modalidades de solo pesca guiada (sin alojamiento).
              </p>
            </div>
          </div>
        </section>

        {/* Sección Qué incluye y políticas */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pb-16 md:pb-20">
          <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal mb-6">
            Qué incluye y políticas
          </h2>

          <div className="border border-[#C88E4B]/45 bg-[#F9F8F5] px-7 sm:px-10 py-8 sm:py-10 font-sans text-[#28211A]/85 text-xs sm:text-sm leading-relaxed space-y-6">
            <div>
              <h3 className="font-semibold text-[#28211A] mb-2">
                Incluido en los programas:
              </h3>
              <ul className="space-y-1.5 font-light">
                <li>· Guías locales profesionales (máximo 2 pescadores por guía).</li>
                <li>· Alojamiento en Patagonia House</li>
                <li>· Desayuno, almuerzo en ruta y cenas gourmet.</li>
                <li>· Transporte privado 4x4, embarcaciones y accesos a ríos.</li>
                <li>· Licencia de pesca y equipo de seguridad/primeros auxilios.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[#28211A] mb-2">No incluido:</h3>
              <p className="font-light">
                · Pasajes aéreos · Seguro de viaje · Servicio de lavandería · Propinas · Equipo de pesca personal.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#28211A] mb-2">
                Políticas de reserva y cancelación:
              </h3>
              <ul className="space-y-1.5 font-light">
                <li>
                  · La reserva se confirma mediante un depósito; el saldo final se abona{' '}
                  <strong className="font-semibold text-[#28211A]">30 días antes</strong> del inicio del viaje.
                </li>
                <li>
                  · Tu programa se confirma con un depósito previo; las condiciones de saldo y cancelación se detallan en tu propuesta personalizada.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="reserva-pesca" className="py-16 md:py-24 bg-[#F9F8F5]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div className="flex flex-col justify-center pt-4">
                <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                  TU PRÓXIMA GRAN HISTORIA EMPIEZA AQUÍ
                </span>
                <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-4">
                  Diseña tu expedición de pesca
                </h2>
                <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed max-w-md font-light">
                  Cuéntanos tus fechas tentativas y qué estilo de pesca buscas.
                  Coordinaremos tu programa junto al equipo de Fat Trout Outfitters
                  (Guillermo Cifuentes &amp; Paola Yáñez).
                </p>
              </div>

              <div className="bg-[#EFECE6] p-6 sm:p-8 border border-[#2C3E35]/10 shadow-sm">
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
                        {t.program}
                      </label>
                      <select
                        value={formData.programa}
                        onChange={(e) => setFormData({ ...formData, programa: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      >
                        <option value="">{t.programPlaceholder}</option>
                        <option value="mini-adventure">Mini Adventure (2 días / 3 noches)</option>
                        <option value="extended-explorer">Extended Explorer (4 días / 5 noches)</option>
                        <option value="recommended-program">Recommended Program (6 días / 7 noches)</option>
                        <option value="personalizado">{t.programCustom}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.anglers}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="12"
                        placeholder="2"
                        value={formData.pescadores}
                        onChange={(e) => setFormData({ ...formData, pescadores: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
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
                          className="w-full bg-white border border-[#2C3E35]/15 px-2.5 py-2 font-sans text-xs sm:text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        />
                        <input
                          type="date"
                          required
                          aria-label={t.endDateAria}
                          min={formData.fechaInicio || undefined}
                          value={formData.fechaFin}
                          onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                          className="w-full bg-white border border-[#2C3E35]/15 px-2.5 py-2 font-sans text-xs sm:text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-medium text-[#8C8377] uppercase tracking-wider mb-1">
                        {t.notes}
                      </label>
                      <input
                        type="text"
                        value={formData.notas}
                        onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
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
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}

export default PescaMosca;