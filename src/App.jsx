import { useEffect } from 'react';
import './styles/global.css';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Problema from './components/Problema/Problema';
import AnguloIA from './components/AnguloIA/AnguloIA';
import Curso from './components/Curso/Curso';
import Transformacion from './components/Transformacion/Transformacion';
import Testimonios from './components/Testimonios/Testimonios';
import Historia from './components/Historia/Historia';
import ParaQuien from './components/ParaQuien/ParaQuien';
import Bonos from './components/Bonos/Bonos';
import Precio from './components/Precio/Precio';
import FAQ from './components/FAQ/FAQ';
import Cierre from './components/Cierre/Cierre';
import Footer from './components/Footer/Footer';
import StickyCTA from './components/StickyCTA/StickyCTA';

export default function App() {
  useEffect(() => {
    const block = (e) => e.preventDefault();
    document.addEventListener('contextmenu', (e) => {
      if (e.target.tagName === 'IMG') block(e);
    });
    document.addEventListener('dragstart', (e) => {
      if (e.target.tagName === 'IMG') block(e);
    });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <AnguloIA />
        <Curso />
        <Transformacion />
        <Testimonios />
        <Historia />
        <ParaQuien />
        <Bonos />
        <Precio />
        <FAQ />
        <Cierre />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
