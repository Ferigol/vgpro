import { motion } from 'framer-motion';
import './Transformacion.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

const slides = [
  { src: '/alumno-1-benja.webp',     name: 'Benja Lira',       country: 'CHILE',   flag: '🇨🇱' },
  { src: '/alumno-2-aaron.webp',     name: 'Aarón Medina',     country: 'ESPAÑA',  flag: '🇪🇸' },
  { src: '/alumno-3-omar.webp',      name: 'Omar Rodríguez',   country: 'PERÚ',    flag: '🇵🇪' },
  { src: '/alumno-4-juanma.webp',    name: 'Juanma García',    country: 'MÉXICO',  flag: '🇲🇽' },
  { src: '/alumno-5-sarbast.webp',   name: 'Sarbast Miran',    country: 'IRAQ',    flag: '🇮🇶' },
  { src: '/alumno-6-pedro.webp',     name: 'Pedro Herrera',    country: 'MÉXICO',  flag: '🇲🇽' },
  { src: '/alumno-7-pat.webp',       name: 'Patekeke',         country: 'CAMERÚN', flag: '🇨🇲' },
  { src: '/alumno-8-raul.webp',      name: 'Raúl Gonzales',    country: 'CHIPRE',  flag: '🇨🇾' },
];

const duplicated = [...slides, ...slides];

export default function Transformacion() {
  return (
    <section className="transformacion section" id="transformacion">
      <div className="container">
        <motion.div
          className="transformacion-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">RESULTADOS REALES</span>
          <h2>ESTO PASA CUANDO DEJAS DE IMPROVISAR</h2>
        </motion.div>
      </div>

      <motion.div
        className="transformacion-slider-container"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="transformacion-slider-track">
          {duplicated.map((slide, i) => (
            <div key={i} className="transformacion-slide">
              <img
                src={slide.src}
                alt={slide.name}
                className="transformacion-slide-img"
                loading="lazy"
              />
              <div className="transformacion-slide-info">
                <span className="transformacion-slide-name">{slide.name}</span>
                <span className="transformacion-slide-country">{slide.country} {slide.flag}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="container">
        <motion.div
          className="transformacion-comparativa"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {[
            { before: '/alumno-9-omar.webp',  after: '/alumno-10-omar.webp',  name: 'Omar Rodríguez', country: 'Perú',   flag: '🇵🇪' },
            { before: '/alumno-11-aaron.webp', after: '/alumno-12-aaron.webp', name: 'Aarón Medina',   country: 'España', flag: '🇪🇸' },
          ].map((pair, i) => (
            <div key={i} className="transformacion-comparativa-pair">
              <div className="transformacion-comparativa-slot">
                <div className="transformacion-comparativa-label antes">ANTES</div>
                {pair.before
                  ? <div className="transformacion-comparativa-img-area"><img src={pair.before} alt="Antes" className="transformacion-comparativa-real-img transformacion-img-antes" loading="lazy" /></div>
                  : <div className="transformacion-comparativa-img-area"><span>Imagen ANTES {i + 1}</span></div>
                }
              </div>
              <div className="transformacion-comparativa-slot">
                <div className="transformacion-comparativa-label despues">DESPUÉS</div>
                {pair.after
                  ? <div className="transformacion-comparativa-img-area">
                      <img src={pair.after} alt="Después" className="transformacion-comparativa-real-img transformacion-img-despues" loading="lazy" />
                      <div className="transformacion-comparativa-info">
                        <span className="transformacion-comparativa-name">{pair.name}</span>
                        <span className="transformacion-comparativa-country">{pair.country} {pair.flag}</span>
                      </div>
                    </div>
                  : <div className="transformacion-comparativa-img-area"><span>Imagen DESPUÉS {i + 1}</span></div>
                }
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="transformacion-cierre"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <p>De dibujos planos sin proceso. A dibujos con estilo:<br />sombras, brillos y paleta de color.</p>
        </motion.div>
      </div>
    </section>
  );
}
