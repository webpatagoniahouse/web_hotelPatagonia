import { Navbar } from '../layout/Navbar';
import { Hero } from './Hero';
import { Welcome } from './Welcome';
import { Ecosystem } from './Ecosystem';
import { RoomsPreview } from './RoomsPreview';
import { CtaBanner } from './CtaBanner';
import { Experiences } from './Experiences';
import { Footer } from '../layout/Footer';

export function Home({ lang = 'ES', setLang, navigate }) {
  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#28211A]">
      <Navbar lang={lang} setLang={setLang} navigate={navigate} />

      <Hero lang={lang} />
      <Welcome lang={lang} />
      <Ecosystem lang={lang} navigate={navigate} />
      <RoomsPreview lang={lang} navigate={navigate} />
      <CtaBanner lang={lang} />
      <Experiences lang={lang} navigate={navigate} />
      <Footer lang={lang} />

      <a
        href="https://wa.me/56933617995?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20una%20consulta%20sobre%20Patagonia%20House"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 sm:w-14 sm:h-14 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 flex items-center justify-center"
      >
        <img
          src="/images/boton-wsp.svg"
          alt="WhatsApp Patagonia House"
          className="w-full h-full object-contain"
        />
      </a>
    </div>
  );
}

export default Home;