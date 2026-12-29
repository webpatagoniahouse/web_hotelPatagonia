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
    </div>
  );
}

export default Home;