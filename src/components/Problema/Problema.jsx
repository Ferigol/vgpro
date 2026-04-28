import { motion } from 'framer-motion';
import './Problema.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

const painPoints = [
  'Abres Illustrator con una idea clara. Pero cuando te enfrentas al lienzo en blanco, no sabes por dónde empezar.',
  'Intentas hacer sombras y brillos pero todo se ve plano.',
  'Los tonos de piel te quedan raros. Demasiado anaranjados. Demasiado grises. Nunca naturales.',
  'Dibujas lento. Dudas en cada trazo. Y al final terminas abandonando.',
];

export default function Problema() {
  return (
    <section className="problema section" id="problema">
      <div className="container">
        <motion.div
          className="problema-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">TE IDENTIFICAS, ¿VERDAD?</span>
          <h2>sabes que puedes, pero no sale<br />como lo imaginas.</h2>
        </motion.div>

        <div className="problema-grid">
          {painPoints.map((point, i) => (
            <motion.div
              key={i}
              className={`problema-card ${i % 2 === 0 ? 'problema-card--a' : 'problema-card--b'}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={i}
            >
              <div className="problema-card-overlay" />
              <span className="problema-card-number">0{i + 1}</span>
              <p className="problema-card-text">{point}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="problema-cierre"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
        >
          <h3 style={{ textTransform: 'none' }}>Lo que te falta no es talento. Lo que te falta es un <span style={{ color: '#ffffff' }}>método</span>.</h3>
        </motion.div>
      </div>
    </section>
  );
}
