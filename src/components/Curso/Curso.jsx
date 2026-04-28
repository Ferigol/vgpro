import { motion } from 'framer-motion';
import './Curso.css';

const HOTMART_URL = 'https://pay.hotmart.com/D99475807E';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

const modules = [
  { num: '01', title: 'Técnica y orden', desc: 'Cómo pensar un dibujo antes de hacerlo. Trabajar por capas, agrupar, flujo limpio.' },
  { num: '02', title: 'Trazos del crack', desc: 'Manos al Illustrator. Creas el trazo completo con pluma y pincel.' },
  { num: '03', title: 'Sombras y brillos', desc: 'Profundidad, volumen y realismo. Adiós a los dibujos planos.' },
  { num: '04', title: 'Color y detalles', desc: 'Paleta de colores, tonos de piel naturales, efectos y detalles finales.' },
  { num: '05', title: 'Ai → Ps', desc: 'Retoque final en Ps. ChatGPT para crear fondos creativos tipo grafiti.' },
  { num: '06', title: 'Bonos artísticos', desc: 'Recursos extra para seguir mejorando.' },
];

export default function Curso() {
  return (
    <section className="curso section" id="curso">
      <div className="container">
        <motion.div
          className="curso-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">EL MÉTODO T.O.P.</span>
          <h2>TÉCNICA. ORDEN. PRÁCTICA.</h2>
          <p className="curso-subtitle">El sistema que desarrollé después de 14 años dibujando para clubes y marcas.</p>
        </motion.div>

        <div className="curso-grid">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.num}
              className="glass-card curso-module"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i}
            >
              <span className="curso-module-number">MÓDULO {mod.num}</span>
              <h3 className="curso-module-title">{mod.title}</h3>
              <p className="curso-module-desc">{mod.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="curso-cta-wrapper"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <a href={HOTMART_URL} className="btn-cta btn-cta-fixed" target="_blank" rel="noopener noreferrer">
            QUIERO EMPEZAR HOY
          </a>
        </motion.div>
      </div>
    </section>
  );
}
