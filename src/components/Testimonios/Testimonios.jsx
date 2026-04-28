import { motion } from 'framer-motion';
import './Testimonios.css';

const HOTMART_URL = 'https://pay.hotmart.com/D99475807E';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};


export default function Testimonios() {
  return (
    <section className="testimonios section" id="testimonios">
      <div className="container">
        <motion.div
          className="testimonios-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">NO ME CREAS A MÍ</span>
          <h2>ESCUCHA A QUIENES YA<br />LO VIVIERON</h2>
        </motion.div>

        <div className="testimonios-video-grid">
          <motion.div
            className="testimonios-video-wrapper"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
          >
            <iframe
              src="https://iframe.mediadelivery.net/embed/137319/892cce08-007b-49e1-8ad0-585f3fb329e0?autoplay=false&loop=false&muted=false&preload=true&responsive=true"
              loading="lazy"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-presentation"
              title="Video testimonio 1"
            />
          </motion.div>

          <motion.div
            className="testimonios-video-wrapper"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={2}
          >
            <iframe
              src="https://iframe.mediadelivery.net/embed/137319/83cdea1a-4f0c-44aa-b2c2-2724db72d86a?autoplay=false&loop=false&muted=false&preload=true&responsive=true"
              loading="lazy"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-presentation"
              title="Video testimonio 2"
            />
          </motion.div>

          <motion.div
            className="testimonios-video-wrapper"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={3}
          >
            <iframe
              src="https://iframe.mediadelivery.net/embed/137319/512d5e4c-6452-4eba-9320-f490ff951c8a?autoplay=false&loop=false&muted=false&preload=true&responsive=true"
              loading="lazy"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-presentation"
              title="Video testimonio 3"
            />
          </motion.div>
        </div>

        <div className="testimonios-capturas">
          {[
            { src: '/testimonio-1-benja.webp',   alt: 'Testimonio Benja' },
            { src: '/testimonio-2-martin.webp',  alt: 'Testimonio Martín' },
            { src: '/testimonio-3-sarbast.webp', alt: 'Testimonio Sarbast' },
            { src: '/testimonio-4-leandro.webp', alt: 'Testimonio Leandro' },
          ].map((t, i) => (
            <motion.img
              key={i}
              src={t.src}
              alt={t.alt}
              className="testimonios-captura-img"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              custom={i}
              loading="lazy"
            />
          ))}
        </div>

        <motion.div
          className="testimonios-cierre"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <p>Todos entraron con esas dudas. Todos salieron dibujando.</p>
        </motion.div>

        <motion.div
          className="testimonios-cta-wrapper"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <a href={HOTMART_URL} className="btn-cta btn-cta-fixed" target="_blank" rel="noopener noreferrer">
            QUIERO SER EL PRÓXIMO
          </a>
        </motion.div>
      </div>
    </section>
  );
}
