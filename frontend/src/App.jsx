import { useState, useEffect } from 'react';
import { Home } from './components/home/Home';
import { RoomsSubhome } from './components/rooms/RoomsSubhome';
import { Standard } from './components/rooms/Standard';
import { Superior } from './components/rooms/Superior';
import { JuniorSuite } from './components/rooms/JuniorSuite';
import { Apartment } from './components/rooms/Apartment';
import { BienestarTinajas } from './components/experiences/BienestarTinajas';
import { PescaMosca } from './components/experiences/PescaMosca';
import { SalvajeCorazon } from './components/experiences/SalvajeCorazon';
import { Borek } from './components/gastronomia/Borek';
import { ElLodge } from './components/lodge/ElLodge';

export function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [lang, setLang] = useState(() => localStorage.getItem('ph_lang') || 'ES');

  useEffect(() => {
    localStorage.setItem('ph_lang', lang);
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  const sharedProps = { lang, setLang, navigate };

  if (currentPath === '/habitaciones') return <RoomsSubhome {...sharedProps} />;
  if (currentPath === '/habitaciones/standard') return <Standard {...sharedProps} />;
  if (currentPath === '/habitaciones/superior') return <Superior {...sharedProps} />;
  if (currentPath === '/habitaciones/junior-suite') return <JuniorSuite {...sharedProps} />;
  if (currentPath === '/habitaciones/apartment') return <Apartment {...sharedProps} />;
  if (currentPath === '/experiencias/bienestar') return <BienestarTinajas {...sharedProps} />;
  if (currentPath === '/experiencias/pesca-mosca' || currentPath === '/pesca-mosca') {
    return <PescaMosca {...sharedProps} />;
  }
  if (currentPath === '/gastronomia') return <Borek {...sharedProps} />;
  if (currentPath === '/experiencias/salvaje-corazon') return <SalvajeCorazon {...sharedProps} />;
  if (currentPath === '/lodge') return <ElLodge {...sharedProps} />;

  return <Home {...sharedProps} />;
}

export default App;