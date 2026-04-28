import { motion } from 'framer-motion';
import './Bonos.css';

const HOTMART_URL = 'https://pay.hotmart.com/D99475807E';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

const bonos = [
  { title: 'Feedback personalizado en tu proyecto', value: '$80 USD' },
  { title: 'Pack de pinceles profesionales para Illustrator', value: '$20 USD' },
  { title: 'Comunidad privada de WhatsApp (40+ artistas activos)', value: null },
  { title: 'Pack de logos de marcas deportivas', value: '$15 USD' },
];

export default function Bonos() {
  return (
    <section className="bonos section" id="bonos">
      <div className="container">
        <motion.div
          className="bonos-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">ADEMÁS DEL CURSO</span>
          <h2>RECIBE MÁS VALOR</h2>
        </motion.div>

        <div className="bonos-list">
          {bonos.map((bono, i) => (
            <motion.div
              key={i}
              className="bonos-item"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i}
            >
              <div className="bonos-item-overlay" />
              <span className="bonos-item-number">0{i + 1}</span>
              <div className="bonos-item-content">
                <h3 className="bonos-item-title">{bono.title}</h3>
                {bono.value && (
                  <p className="bonos-item-value">Valor: <span>{bono.value}</span></p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="bonos-cta-wrapper"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <a href={HOTMART_URL} className="btn-cta" target="_blank" rel="noopener noreferrer">
            QUIERO TODO ESTO POR $47 USD →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
