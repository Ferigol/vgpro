import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FAQ.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] },
  }),
};

const faqs = [
  { q: '¿Necesito saber dibujar?', a: 'No necesitas ser experto. Si te gusta dibujar, tienes lo básico.' },
  { q: '¿Necesito ser diseñador gráfico?', a: 'No. Tengo alumnos ingenieros, abogados, contadores.' },
  { q: '¿Qué programas necesito?', a: 'Adobe Illustrator y Adobe Photoshop.' },
  { q: '¿Cuánto dura el curso?', a: 'Aprox. 5 horas de video. Acceso de por vida.' },
  { q: '¿Puedo pagar en cuotas?', a: 'Depende del país. Hotmart lo ofrece automáticamente.' },
  { q: '¿Para qué aprender si la IA dibuja por mí?', a: 'Una IA genera imágenes genéricas. Crear desde cero, con tu estilo, eso no lo replica una máquina.' },
  { q: '¿Qué pasa si no me gusta?', a: '7 días de garantía. Si no es para ti, te devolvemos el dinero.' },
  { q: '¿Solo aprendo a dibujar futbolistas?', a: 'El método T.O.P. aplica a cualquier ilustración.' },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="faq-item"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      custom={index}
    >
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{faq.q}</span>
        <span className={`faq-icon ${open ? 'open' : ''}`}>+</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="faq-answer-inner">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section className="faq section" id="faq">
      <div className="container">
        <motion.div
          className="faq-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">TIENES DUDAS</span>
          <h2>PREGUNTAS FRECUENTES</h2>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
