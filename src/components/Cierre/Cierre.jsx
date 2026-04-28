import { motion } from 'framer-motion';
import './Cierre.css';

const HOTMART_URL = 'https://pay.hotmart.com/D99475807E';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Cierre() {
  return (
    <section className="cierre section" id="cierre">
      <div className="container">
        <motion.div
          className="cierre-content"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2>HACE AÑOS YO ESTABA DONDE TÚ ESTÁS AHORA</h2>

          <p>Amaba el fútbol. Amaba dibujar. Pero no sabía cómo unir las dos cosas.</p>
          <p>Hoy dibujo para los clubes y marcas más grandes del mundo.</p>
          <p>No te digo que vas a llegar al mismo lugar. Eso depende de ti.</p>
          <p>Lo que sí te digo es que el camino existe. Y este curso es el primer paso.</p>
          <p className="highlight">La pregunta no es si puedes aprender. La pregunta es ¿cuánto tiempo más vas a esperar?</p>

          <div className="cierre-cta-wrapper">
            <a href={HOTMART_URL} className="btn-cta" target="_blank" rel="noopener noreferrer">
              EMPIEZO HOY → $47 USD
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
