import { motion } from 'framer-motion';
import './Historia.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

const brands = [
  { name: 'Real Madrid',   src: '/Logos-web-Real-Madrid.svg' },
  { name: 'Bundesliga',    src: '/Logos-web-bundesliga.svg' },
  { name: 'Boca Juniors',  src: '/Logos-web-boca-juniors.svg' },
  { name: 'Goal',          src: '/Logos-web-goal.svg' },
  { name: 'La Liga',       src: '/Logos-web-laliga.svg' },
  { name: 'Espanyol',      src: '/Logos-web-espanyol.svg' },
  { name: 'New Balance',   src: '/Logos-web-new-balance.svg' },
  { name: 'FIFA',          src: '/Logos-web-fifa.svg' },
  { name: 'Monterrey',     src: '/Logos-web-monterrey.svg' },
  { name: 'La Bicolor',    src: '/Logos-web-labicolor.svg' },
];

const paragraphs = [
  'Juego al fútbol desde los 8 años. Estuve a punto de ser profesional. Pasé por las reservas de Universitario de Deportes y la selección sub-17 de Perú.',
  'Pero no llegó. Y lo dejé.',
  'Me fui a España a estudiar Comunicaciones. Y ahí, en una clase, conocí un programa de diseño que me cambió la vida. Trabajé como director de arte en agencias de publicidad durante años.',
  'En 2011 volví a Perú. Abrí mi propio estudio de diseño. Y lo cerré a los 8 meses. Porque ya no me gustaba lo que hacía.',
  'Un día me pregunté: ¿qué es lo que más me gusta en la vida?',
  'La respuesta fue clara: fútbol y dibujar.',
  'Hasta que un día Boca Juniors me contrató para hacer un dibujo de Juan Román Riquelme.',
  'Poco después, Ronaldinho posteó en su Instagram un dibujo que hice de él. Y me etiquetó.',
];

export default function Historia() {
  return (
    <section className="historia section" id="historia">
      <div className="container">
        <motion.div
          className="historia-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">¿QUIÉN TE ENSEÑA?</span>
          <h2>FER TABOADA</h2>
          <p className="historia-tagline">TRANSFORMA FÚTBOL EN ARTE</p>
        </motion.div>

        <div className="historia-layout">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0}
          >
            <motion.img
              src="/Fer-landing.webp"
              alt="Fer Taboada"
              className="historia-photo"
              initial={{ filter: 'grayscale(100%)' }}
              whileInView={{ filter: 'grayscale(0%)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{ objectFit: 'cover', display: 'block' }}
            />
          </motion.div>

          <motion.div
            className="historia-content"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
          >
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <p style={{ color: 'var(--c-white)', fontWeight: 600 }}>
              Hoy llevo 14 años creando arte para los clubes y marcas más grandes del mundo.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="historia-brands"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="historia-brands-label">Ha trabajado con</div>
          <div className="historia-brands-marquee">
            <div className="historia-brands-track">
              {[...brands, ...brands].map((brand, i) => (
                <img
                  key={i}
                  src={brand.src}
                  alt={brand.name}
                  className="historia-brand-logo"
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
