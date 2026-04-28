import { motion } from 'framer-motion';
import './ParaQuien.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

const yesItems = [
  'Eres diseñador gráfico y quieres especializarte en ilustración deportiva',
  'Trabajas en creatividad y quieres sumar una habilidad de alto valor',
  'No eres diseñador pero amas dibujar y quieres aprender en digital',
  'Usas Ai o Ps pero no sabes cómo aplicarlos a una ilustración real',
  'Quieres un proceso claro para no empezar de cero cada vez',
  'Sueñas con trabajar para clubes, marcas o vender tu arte',
];

const noItems = [
  'Buscas soluciones mágicas sin práctica',
  'No te interesa el fútbol ni el arte deportivo',
  'Quieres que una IA haga el trabajo por ti',
  'No estás dispuesto a invertir tiempo',
];

export default function ParaQuien() {
  return (
    <section className="para-quien section" id="para-quien">
      <div className="container">
        <motion.div
          className="para-quien-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">¿ESTE CURSO ES PARA TI?</span>
          <h2>TE LO DIGO CLARITO</h2>
        </motion.div>

        <div className="para-quien-grid">
          <motion.div
            className="glass-card para-quien-column"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0}
          >
            <h3 className="para-quien-column-title">
              <span className="icon-yes">✓</span> SÍ ES PARA TI
            </h3>
            <div className="para-quien-list">
              {yesItems.map((item, i) => (
                <div key={i} className="para-quien-item">
                  <span className="check yes">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass-card para-quien-column"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
          >
            <h3 className="para-quien-column-title">
              <span className="icon-no">✕</span> NO ES PARA TI
            </h3>
            <div className="para-quien-list">
              {noItems.map((item, i) => (
                <div key={i} className="para-quien-item">
                  <span className="check no">✕</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
