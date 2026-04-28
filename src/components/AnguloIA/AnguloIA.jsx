import { motion } from 'framer-motion';
import './AnguloIA.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function AnguloIA() {
  return (
    <section className="angulo-ia section" id="angulo-ia">
      <div className="container">
        <motion.span
          className="label"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          LA PREGUNTA QUE TODOS SE HACEN
        </motion.span>

        <div className="angulo-ia-layout">
          <motion.div
            className="angulo-ia-left"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0}
          >
            <h2>PERO SI UNA iA PUEDE<br />DIBUJAR EN UN CLIC,<br />¿PARA QUÉ APRENDER?</h2>
          </motion.div>

          <motion.div
            className="angulo-ia-right"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={1}
          >
            <p>¿Cuánto vale una comida de microondas vs. un plato hecho por un chef con sus manos? Ambos alimentan. Solo uno tiene valor real.</p>
            <p>Con la IA pasa lo mismo. Cualquiera puede escribir un prompt y generar una imagen genérica en segundos. Pero crear una ilustración desde cero, con tu estilo, tu trazo, tu visión. Eso no lo reemplaza ninguna máquina.</p>
            <p>En un mundo donde todos pueden generar, muy pocos pueden crear. Y tú vas a ser uno de esos pocos.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
