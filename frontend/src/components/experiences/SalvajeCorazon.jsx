import { useState } from 'react';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import { experiencesTranslations } from '../../i18n/experiencesTranslations';

const TOURS_DATA = [
  {
    id: 'queulat',
    title: 'Parque Nacional Queulat',
    subtitle: 'Excursión privada de día completo',
    shortDesc: 'Excursión privada de día completo. Duración de 11 a 13 Hrs.',
    imgModal: '/images/salvajeCorazon/tour2.jpg',
    description: [
      'Descubre uno de los paisajes más impresionantes de la Patagonia chilena en una excursión de día completo al Parque Nacional Queulat.',
      'La experiencia comienza en Patagonia House, desde donde nos dirigiremos hacia el norte por la emblemática Carretera Austral, atravesando paisajes de montañas, ríos, cascadas y exuberantes bosques nativos que caracterizan a la Región de Aysén.',
      'Una vez en el parque, nos adentraremos en el bosque siempreverde patagónico a través de sus senderos, hasta contemplar el majestuoso Ventisquero Colgante, una impresionante formación glaciar suspendida entre montañas, cuyas cascadas de deshielo descienden hacia la Laguna Témpanos.',
      'Durante la jornada disfrutaremos de momentos de contemplación, fotografía y conexión con la naturaleza, además de un box lunch en un entorno privilegiado. Finalizaremos la experiencia regresando a Patagonia House durante la tarde.',
    ],
    specs: [
      { icon: '/images/salvajeCorazon/dificultad.svg', label: 'Dificultad:', value: 'Baja a Media.' },
      { icon: '/images/salvajeCorazon/duracion.svg', label: 'Duración:', value: 'Full Day – 11 a 13 Hrs.' },
      { icon: '/images/salvajeCorazon/tiempo-de-traslado.svg', label: 'Tiempo de traslado ida y vuelta:', value: '7 a 8 Hrs.' },
      { icon: '/images/salvajeCorazon/tipo-de-sendero.svg', label: 'Tipo de sendero:', value: 'Ida y vuelta.' },
      { icon: '/images/salvajeCorazon/tiempo-de-caminata.svg', label: 'Tiempo de caminata:', value: '3 Hrs. aproximadamente.' },
      { icon: '/images/salvajeCorazon/distancia.svg', label: 'Distancia:', value: '6 Km / 3,7 Mi.' },
      { icon: '/images/salvajeCorazon/desnivel.svg', label: 'Desnivel:', value: '444 m / 1.457 Ft.' },
      { icon: '/images/salvajeCorazon/altitud-mxima-estimada.svg', label: 'Altitud máxima estimada:', value: '375 m / 1.230 Ft.' },
      { icon: '/images/salvajeCorazon/lugar-de-almuerzo.svg', label: 'Lugar de almuerzo:', value: 'Área abierta.' },
    ],
    recommendations: null,
  },
  {
    id: 'capillas-marmol',
    title: 'Capillas de Mármol',
    subtitle: 'Excursión privada de día completo',
    shortDesc: 'Excursión privada de día completo. Un encuentro con la naturaleza. Duración de 11 a 13 Hrs.',
    imgModal: '/images/salvajeCorazon/tour3.jpg',
    description: [
      'Descubre uno de los tesoros naturales más fascinantes de la Patagonia chilena, donde las aguas turquesas del Lago General Carrera se funden con impresionantes formaciones de mármol esculpidas por la naturaleza durante miles de años.',
      'Desde Patagonia House, emprenderemos un viaje hacia el sur por la emblemática Carretera Austral, recorriendo paisajes de montañas imponentes, bosques nativos, lagos cristalinos y extensos valles, pasando por el majestuoso entorno de Cerro Castillo hasta llegar a Puerto Río Tranquilo.',
      'Allí, una navegación por el Lago General Carrera nos permitirá descubrir la belleza de las Capillas, Cavernas y Catedral de Mármol, admirando sus singulares formas, tonalidades y reflejos sobre el agua.',
      'Una experiencia que invita a contemplar, explorar y conectar con la esencia de la Patagonia, disfrutando de paisajes extraordinarios y momentos inolvidables en uno de los escenarios naturales más cautivadores del sur de Chile.',
    ],
    specs: [
      { icon: '/images/salvajeCorazon/dificultad.svg', label: 'Dificultad:', value: 'Baja.' },
      { icon: '/images/salvajeCorazon/duracion.svg', label: 'Duración:', value: 'Full Day – 11 a 13 Hrs.' },
      { icon: '/images/salvajeCorazon/tiempo-de-traslado.svg', label: 'Tiempo de traslado ida y vuelta:', value: '8 a 10 Hrs.' },
      { icon: '/images/salvajeCorazon/tipo-de-sendero.svg', label: 'Tipo de recorrido:', value: 'Terrestre y lacustre.' },
      { icon: '/images/salvajeCorazon/tiempo-de-caminata.svg', label: 'Tiempo de caminata:', value: 'Mínimo.' },
      { icon: '/images/salvajeCorazon/tiempo-navegacion.svg', label: 'Tiempo de navegación:', value: '1,5 hrs.' },
      { icon: '/images/salvajeCorazon/distancia.svg', label: 'Distancia de traslado terrestre:', value: '440 km / 273,4 Mi.' },
      { icon: '/images/salvajeCorazon/desnivel.svg', label: 'Desnivel:', value: 'No aplica.' },
      { icon: '/images/salvajeCorazon/lugar-de-almuerzo.svg', label: 'Lugar de almuerzo:', value: 'Área abierta.' },
    ],
    recommendations: null,
  },
  {
    id: 'cerro-cinchao',
    title: 'Cerro Cinchao',
    subtitle: 'Reserva Coyhaique',
    shortDesc: 'Reserva Coyhaique. Duración de 6 a 7 Hrs.',
    imgModal: '/images/salvajeCorazon/tour4.jpg',
    description: [
      'Adéntrate en los bosques de la Reserva Nacional Coyhaique y asciende al Cerro Cinchao, descubriendo impresionantes vistas panorámicas de montañas, valles y lagunas. Una aventura que combina el desafío del trekking con la belleza de la naturaleza patagónica, a pocos kilómetros de Patagonia House.',
    ],
    specs: [
      { icon: '/images/salvajeCorazon/dificultad.svg', label: 'Dificultad:', value: 'Media.' },
      { icon: '/images/salvajeCorazon/duracion.svg', label: 'Duración:', value: 'Full Day – 6 a 7 Hrs.' },
      { icon: '/images/salvajeCorazon/tiempo-de-traslado.svg', label: 'Tiempo de traslado ida y vuelta:', value: '40 a 60 Min.' },
      { icon: '/images/salvajeCorazon/tipo-de-sendero.svg', label: 'Tipo de sendero:', value: 'Ida y vuelta.' },
      { icon: '/images/salvajeCorazon/tiempo-de-caminata.svg', label: 'Tiempo de caminata:', value: '5 a 6 Hrs.' },
      { icon: '/images/salvajeCorazon/distancia.svg', label: 'Distancia:', value: '13,2 Km / 8,2 Mi.' },
      { icon: '/images/salvajeCorazon/desnivel.svg', label: 'Desnivel:', value: '850 m / 2.789 Ft.' },
      { icon: '/images/salvajeCorazon/altitud-mxima-estimada.svg', label: 'Altitud máxima estimada:', value: '1.361 m / 4.465 Ft.' },
      { icon: '/images/salvajeCorazon/lugar-de-almuerzo.svg', label: 'Lugar de almuerzo:', value: 'Área abierta.' },
    ],
    recommendations: null,
  },
  {
    id: 'cuatro-lagunas',
    title: 'Cuatro lagunas',
    subtitle: null,
    shortDesc: 'Duración de 4 a 7 Hrs.',
    imgModal: '/images/salvajeCorazon/tour4.jpg',
    description: [
      'Sumérgete en los bosques de la Reserva Nacional Coyhaique y descubre tres hermosas lagunas rodeadas de vegetación y paisajes de montaña. Una experiencia perfecta para explorar, desconectar y disfrutar de la tranquilidad de la naturaleza patagónica, a pocos kilómetros de Patagonia House.',
    ],
    specs: [
      { icon: '/images/salvajeCorazon/dificultad.svg', label: 'Dificultad:', value: 'Media.' },
      { icon: '/images/salvajeCorazon/duracion.svg', label: 'Duración:', value: '4 a 7 Hrs.' },
      { icon: '/images/salvajeCorazon/tiempo-de-traslado.svg', label: 'Tiempo de traslado ida y vuelta:', value: '40 a 60 Min.' },
      { icon: '/images/salvajeCorazon/tipo-de-sendero.svg', label: 'Tipo de sendero:', value: 'Circuito circular.' },
      { icon: '/images/salvajeCorazon/tiempo-de-caminata.svg', label: 'Tiempo de caminata:', value: '3 a 6 Hrs.' },
      { icon: '/images/salvajeCorazon/distancia.svg', label: 'Distancia:', value: '11,5 Km / 7,1 Mi.' },
      { icon: '/images/salvajeCorazon/desnivel.svg', label: 'Desnivel:', value: '466 m / 1.529 Ft.' },
      { icon: '/images/salvajeCorazon/altitud-mxima-estimada.svg', label: 'Altitud máxima estimada:', value: '777 m / 2.549 Ft.' },
      { icon: '/images/salvajeCorazon/lugar-de-almuerzo.svg', label: 'Lugar de almuerzo:', value: 'Área abierta.' },
    ],
    recommendations: null,
  },
  {
    id: 'laguna-duff',
    title: 'Laguna Duff',
    subtitle: null,
    shortDesc: 'Duración de 12 a 14 Hrs.',
    imgModal: '/images/salvajeCorazon/tour3.jpg',
    description: [
      'Laguna Duff es una experiencia imperdible para los entusiastas del senderismo en buena condición física. La aventura comienza en Patagonia House, desde donde nos dirigimos hacia el sector Estero Parada, en el Parque Nacional Cerro Castillo.',
      'El recorrido nos adentra en bosques nativos de lenga y valles de origen glaciar, atravesando arroyos y paisajes de montaña hasta alcanzar la espectacular Laguna Duff, rodeada de imponentes paredes rocosas, glaciares y cumbres patagónicas. Una travesía desafiante que recompensa cada paso con la belleza de uno de los rincones menos explorados del parque.',
    ],
    specs: [
      { icon: '/images/salvajeCorazon/dificultad.svg', label: 'Dificultad:', value: 'Media Alta.' },
      { icon: '/images/salvajeCorazon/duracion.svg', label: 'Duración:', value: 'Full Day – 12 a 14 Hrs.' },
      { icon: '/images/salvajeCorazon/tiempo-de-traslado.svg', label: 'Tiempo de traslado ida y vuelta:', value: '3 Hrs.' },
      { icon: '/images/salvajeCorazon/tipo-de-sendero.svg', label: 'Tipo de sendero:', value: 'Ida y vuelta.' },
      { icon: '/images/salvajeCorazon/tiempo-de-caminata.svg', label: 'Tiempo de caminata:', value: '9 a 10 Hrs.' },
      { icon: '/images/salvajeCorazon/distancia.svg', label: 'Distancia:', value: '22 Km / 13,7 Mi.' },
      { icon: '/images/salvajeCorazon/desnivel.svg', label: 'Desnivel:', value: '1.150 m / 3.773 Ft.' },
      { icon: '/images/salvajeCorazon/altitud-mxima-estimada.svg', label: 'Altitud máxima estimada:', value: '1.433 m / 4.701 Ft.' },
      { icon: '/images/salvajeCorazon/lugar-de-almuerzo.svg', label: 'Lugar de almuerzo:', value: 'Área abierta.' },
    ],
    recommendations:
      'contar con buena condición física, llevar calzado de trekking, bastones de caminata, ropa de abrigo, vestimenta impermeable, agua y protección solar. Experiencia sujeta a las condiciones meteorológicas y al estado del sendero.',
  },
  {
    id: 'laguna-cerro-castillo',
    title: 'Laguna Cerro Castillo',
    subtitle: 'Alcanzar la laguna: una aventura entre cumbres y glaciares',
    shortDesc: 'Alcanzar la laguna: una aventura entre cumbres y glaciares. Duración de 10 a 12 Hrs.',
    imgModal: '/images/salvajeCorazon/tour3.jpg',
    description: [
      'Ubicada en el corazón del Parque Nacional Cerro Castillo, esta impresionante laguna de aguas turquesas es el destino de una caminata desafiante y progresiva. El sendero atraviesa bosques nativos, arroyos cristalinos y laderas montañosas, ofreciendo extraordinarias vistas del valle del río Ibáñez y la cordillera patagónica. El ascenso culmina frente a las majestuosas cumbres y glaciares del Cerro Castillo, en uno de los escenarios naturales más espectaculares de la Región de Aysén.',
    ],
    specs: [
      { icon: '/images/salvajeCorazon/dificultad.svg', label: 'Dificultad:', value: 'Media Alta.' },
      { icon: '/images/salvajeCorazon/duracion.svg', label: 'Duración:', value: 'Full Day – 10 a 12 Hrs.' },
      { icon: '/images/salvajeCorazon/tiempo-de-traslado.svg', label: 'Tiempo de traslado ida y vuelta:', value: '3 Hrs.' },
      { icon: '/images/salvajeCorazon/tipo-de-sendero.svg', label: 'Tipo de sendero:', value: 'Ida y vuelta.' },
      { icon: '/images/salvajeCorazon/tiempo-de-caminata.svg', label: 'Tiempo de caminata:', value: '7 Hrs.' },
      { icon: '/images/salvajeCorazon/distancia.svg', label: 'Distancia:', value: '13 Km / 8,1 Mi.' },
      { icon: '/images/salvajeCorazon/desnivel.svg', label: 'Desnivel:', value: '1.122 m / 3.681 Ft.' },
      { icon: '/images/salvajeCorazon/altitud-mxima-estimada.svg', label: 'Altitud máxima estimada:', value: '1.429 m / 4.688 Ft.' },
      { icon: '/images/salvajeCorazon/lugar-de-almuerzo.svg', label: 'Lugar de almuerzo:', value: 'Área abierta.' },
    ],
    recommendations:
      'contar con buena condición física, llevar calzado de trekking, bastones de caminata, ropa de abrigo, vestimenta impermeable, agua y protección solar. Experiencia sujeta a las condiciones meteorológicas y al estado del sendero.',
  },
];

export function SalvajeCorazon({ lang = 'ES', setLang = () => {}, navigate }) {
  const t =
    experiencesTranslations[lang]?.salvaje ||
    experiencesTranslations.ES.salvaje;

  const [selectedTourId, setSelectedTourId] = useState(null);
  const selectedTour =
    TOURS_DATA.find((tour) => tour.id === selectedTourId) || null;

  const [activeTab, setActiveTab] = useState(0);

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    destino: '',
    personas: '',
    fecha: '',
    notas: '',
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    const formatFecha = (iso) => (iso ? iso.split('-').reverse().join('/') : '');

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
          fechas: formatFecha(formData.fecha),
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
        fecha: '',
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
        {/* Hero */}
        <section className="relative w-full min-h-[85vh] flex flex-col justify-end pt-32 pb-10 md:pb-12 overflow-hidden">
          <img
            src="/images/salvajeCorazon/heroSalvaje.png"
            onError={handleImgError}
            alt={t.heroAlt}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <p className="font-sans text-xs md:text-sm text-white font-medium tracking-wide flex items-center gap-1.5 mb-4 drop-shadow-md">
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

            <div className="max-w-md lg:max-w-lg text-left drop-shadow-lg">
              <h1 className="font-serif text-white text-2xl sm:text-3xl lg:text-[34px] font-normal leading-tight mb-3">
                Salvaje Corazón: El pulso
                <br />
                indómito de la Patagonia
              </h1>
              <p className="font-sans text-white/90 text-sm sm:text-base leading-relaxed font-light">
                Travesías privadas y expediciones de autor a tu propio ritmo por los
                rincones más remotos de Aysén.
              </p>
            </div>
          </div>
        </section>

        {/* Logo y Más allá del mapa */}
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

        {/* Nuestros Tours */}
        <section className="relative w-full py-16 md:py-24 overflow-hidden bg-[#2C3E35]">
          <img
            src="/images/salvajeCorazon/fondo_tours.jpg"
            onError={handleImgError}
            alt={t.toursBgAlt}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          <div className="relative z-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <h2 className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl font-normal mb-10 text-center drop-shadow-md">
              {t.toursTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {TOURS_DATA.map((tour) => (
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
                    <span>Explorar</span>
                    <span>→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modal Tour */}
        {selectedTour && (
          <div
            onClick={() => setSelectedTourId(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F4F1EA] shadow-2xl rounded-sm my-auto"
            >
              <button
                onClick={() => setSelectedTourId(null)}
                className="sticky top-4 float-right mr-4 z-20 bg-black/60 hover:bg-black/90 text-white rounded-full p-2 transition-colors cursor-pointer"
                aria-label={t.closeModalAria}
              >
                <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="w-full h-[240px] sm:h-[320px] bg-[#EFECE6] relative -mt-9">
                <img
                  src={selectedTour.imgModal}
                  onError={handleImgError}
                  alt={selectedTour.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 md:p-10 text-[#28211A] space-y-5">
                <div>
                  <h3 className="font-sans text-2xl sm:text-3xl text-[#2C3E35] font-normal leading-snug">
                    {selectedTour.title}
                  </h3>
                  {selectedTour.subtitle && (
                    <p className="font-sans text-base sm:text-lg text-[#2C3E35]/85 font-normal mt-1">
                      {selectedTour.subtitle}
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  {selectedTour.description.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="font-sans text-xs sm:text-sm font-light text-[#28211A]/85 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="pt-3">
                  <h4 className="font-sans text-xs sm:text-sm font-semibold text-[#28211A] mb-4">
                    Información técnica
                  </h4>
                  <ul className="space-y-3">
                    {selectedTour.specs.map((spec, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 font-sans text-xs sm:text-sm text-[#28211A]/85"
                      >
                        <img
                          src={spec.icon}
                          alt=""
                          className="w-7 h-7 object-contain shrink-0"
                        />
                        <span>
                          <strong className="font-semibold text-[#28211A]">{spec.label}</strong>{' '}
                          <span className="font-light">{spec.value}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedTour.recommendations && (
                  <p className="font-sans text-xs text-[#28211A]/80 leading-relaxed pt-2">
                    <strong className="font-semibold text-[#28211A]">Recomendaciones:</strong>{' '}
                    <span className="font-light">{selectedTour.recommendations}</span>
                  </p>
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

        {/* Nuestra Historia & Filosofía */}
        <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16">
            <div className="w-full h-[320px] sm:h-[380px] lg:h-[400px] overflow-hidden bg-[#EFECE6]">
              <img
                src="/images/salvajeCorazon/historia.png"
                onError={handleImgError}
                alt={t.historyImgAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                NUESTRA HISTORIA &amp; FILOSOFÍA
              </span>
              <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl font-normal leading-tight mb-5">
                Exploradores del territorio,
                <br />
                no operadores de catálogo.
              </h2>
              <p className="font-sans text-[#28211A]/80 text-xs sm:text-sm leading-relaxed font-light max-w-lg">
                Llevamos más de una década trazando rutas entre Puerto Montt y el
                Estrecho de Magallanes. Nacimos con la convicción de mostrar la
                Patagonia que no aparece en las guías masivas: aquella donde los
                caminos se desvanecen, el contacto con las familias gauchas es
                auténtico y el silencio austral sigue intacto.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 text-center pt-4">
            <div className="flex flex-col items-center">
              <h4 className="font-sans text-[#B89056] text-xs sm:text-sm font-semibold leading-snug mb-2">
                Centro de operaciones
                <br />
                propio en Coyhaique
              </h4>
              <p className="font-sans text-[#28211A]/80 text-xs leading-relaxed font-light max-w-xs">
                No intermediamos; operamos directamente desde el corazón de Aysén.
                Esto nos permite controlar cada detalle logístico, el estado de las
                rutas y la seguridad de cada salida.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <h4 className="font-sans text-[#B89056] text-xs sm:text-sm font-semibold leading-snug mb-2">
                Expediciones 100% privadas
                <br />
                y flexibles
              </h4>
              <p className="font-sans text-[#28211A]/80 text-xs leading-relaxed font-light max-w-xs">
                Cada grupo viaja a su propio ritmo. Diseñamos travesías técnicas para
                aventureros experimentados, así como viajes contemplativos adaptados a
                familias.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <h4 className="font-sans text-[#B89056] text-xs sm:text-sm font-semibold leading-snug mb-2">
                El privilegio de llegar primero
              </h4>
              <p className="font-sans text-[#28211A]/80 text-xs leading-relaxed font-light max-w-xs">
                Acceso exclusivo a estancias privadas, pasos cordilleranos y valles
                vírgenes gracias a un vínculo de confianza forjado por años con la
                comunidad local.
              </p>
            </div>
          </div>
        </section>

        {/* Planificación del Viaje */}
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
              <div className="flex flex-wrap items-end gap-1">
                {t.planningTabs.map((tab, index) => {
                  const isActive = activeTab === index;
                  return (
                    <button
                      key={index}
                      onClick={() => setActiveTab(index)}
                      className={`px-5 py-2.5 font-sans text-xs sm:text-sm font-medium transition-all rounded-t-md cursor-pointer ${
                        isActive
                          ? 'bg-[#28211A]/45 backdrop-blur-md text-white border-t border-x border-white/25 -mb-px relative z-10'
                          : 'bg-[#28211A]/25 backdrop-blur-sm text-white/75 hover:text-white hover:bg-[#28211A]/35'
                      }`}
                    >
                      {tab.title}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#28211A]/45 backdrop-blur-md p-6 sm:p-8 lg:p-10 rounded-b-md rounded-tr-md shadow-2xl border border-white/25 min-h-[210px]">
                <ul className="space-y-4">
                  {t.planningTabs[activeTab].content.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-sans text-xs sm:text-sm font-light text-white leading-relaxed"
                    >
                      <span className="text-white/90 font-bold">•</span>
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

        {/* Formulario Diseña tu expedición con nosotros */}
        <section id="disena-expedicion" className="py-16 md:py-24 bg-[#F9F8F5]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8C8377] font-medium block mb-3">
                  TU PRÓXIMA GRAN HISTORIA EMPIEZA AQUÍ
                </span>
                <h2 className="font-serif text-[#2C3E35] text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight mb-4">
                  Diseña tu expedición
                  <br />
                  con nosotros
                </h2>
                <p className="font-sans text-[#28211A]/80 text-sm sm:text-base leading-relaxed max-w-md font-light">
                  No creemos en los paquetes cerrados. Cuéntanos qué paisajes deseas
                  descubrir, tu nivel de experiencia y de cuántos días dispones, y
                  nuestros expertos en territorio diseñarán una ruta exclusiva para tu
                  grupo.
                </p>
              </div>

              <div className="lg:col-span-6 bg-[#EFECE6] p-7 sm:p-9">
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-semibold text-[#5C5346] mb-1.5">
                        Nombre*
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
                      <label className="block font-sans text-xs font-semibold text-[#5C5346] mb-1.5">
                        Apellido*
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
                      <label className="block font-sans text-xs font-semibold text-[#5C5346] mb-1.5">
                        Email*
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
                      <label className="block font-sans text-xs font-semibold text-[#5C5346] mb-1.5">
                        Número de Teléfono*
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
                      <label className="block font-sans text-xs font-semibold text-[#5C5346] mb-1.5">
                        Destino de interés
                      </label>
                      <select
                        value={formData.destino}
                        onChange={(e) => setFormData({ ...formData, destino: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      >
                        <option value=""></option>
                        {TOURS_DATA.map((tour) => (
                          <option key={tour.id} value={tour.id}>
                            {tour.title}
                          </option>
                        ))}
                        <option value="itinerario-a-medida">Itinerario a medida</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-semibold text-[#5C5346] mb-1.5">
                        N° de personas
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={formData.personas}
                        onChange={(e) => setFormData({ ...formData, personas: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-xs font-semibold text-[#5C5346] mb-1.5">
                        Fechas tentativas*
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.fecha}
                        onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                        className="w-full bg-white border border-[#2C3E35]/15 px-3 py-2.5 font-sans text-sm text-[#28211A] focus:outline-none focus:border-[#2C3E35]"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-xs font-semibold text-[#5C5346] mb-1.5">
                        Notas o requerimientos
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
                    className="w-full bg-[#2C3E35] text-white font-sans text-xs sm:text-sm font-semibold py-3 hover:bg-[#1f2d26] transition-colors mt-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? t.sending : 'Solicitar itinerario privado'}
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

export default SalvajeCorazon;