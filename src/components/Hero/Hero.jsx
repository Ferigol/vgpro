import { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import './Hero.css';

function CountUp({ to, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: v => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return <span ref={ref}>{val}</span>;
}

const HOTMART_URL = 'https://pay.hotmart.com/D99475807E';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="hero section" id="hero">
      <div className="container hero-content">
        <div className="hero-left">
          <motion.div
            className="hero-avatar-stack"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <div className="hero-avatars">
              <img src="/1-Aaron.png"    alt="Aaron"    className="hero-avatar" />
              <img src="/2-Benjamin.png" alt="Benjamin" className="hero-avatar" />
              <img src="/3-Carlos.png"   alt="Carlos"   className="hero-avatar" />
              <img src="/4-Raul.png"     alt="Raul"     className="hero-avatar" />
              <img src="/5-Martin.png"   alt="Martin"   className="hero-avatar" />
              <div className="hero-avatar hero-avatar-count">+795</div>
            </div>
            <span className="hero-avatar-label">ya aprendieron a dibujar</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            la iA lo crea<br />en segundos,<br />tú lo creas<br />para siempre.
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            El 99% dibujará con IA. Tú vas a hacerlo trazo a trazo. No importa si eres diseñador, médico o simplemente alguien que ama el fútbol y quiere dibujar con sus propias manos.
          </motion.p>

          <motion.div
            className="hero-cta-group"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}
          >
            <a href={HOTMART_URL} className="btn-cta" target="_blank" rel="noopener noreferrer">
              QUIERO EMPEZAR HOY
            </a>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', alignItems: 'center', maxWidth: '380px', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src="/icon-compra.svg" width="22" height="22" alt="" style={{ opacity: 0.5 }} />
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.3' }}>Compra<br />Segura</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src="/icon-satisfaccion.svg" width="22" height="22" alt="" style={{ opacity: 0.5 }} />
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.3' }}>Satisfacción<br />Garantizada</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src="/icon-privacidad.svg" width="22" height="22" alt="" style={{ opacity: 0.5 }} />
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.3' }}>Privacidad<br />Protegida</span>
              </div>
            </div>
            <span className="cta-subtext" style={{ maxWidth: '380px', marginLeft: '25px' }}>Pago único. Acceso de por vida. 7 días de garantía.</span>
          </motion.div>

          {/* Image shown inline on mobile, hidden on desktop (desktop uses hero-image outside) */}
          <motion.div
            className="hero-image-mobile"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
          >
            <div className="hero-image-glow hero-image-glow--mobile" aria-hidden="true"></div>
            <img src="/hero-laptop.png" alt="Vector GOL PRO en laptop" className="hero-laptop-float" fetchpriority="high" />
          </motion.div>
        </div>

        {/* Image shown on desktop only */}
        <motion.div
          className="hero-image-desktop"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          style={{ flexDirection: 'column', alignItems: 'center' }}
        >
          <div className="hero-image-glow" aria-hidden="true" style={{ width: '800px', height: '320px', bottom: '80px', filter: 'blur(60px)', background: 'radial-gradient(ellipse, rgba(255,90,0,0.65) 0%, transparent 60%)' }}></div>
          <img src="/hero-laptop.png" alt="Vector GOL PRO en laptop" className="hero-laptop-float" style={{ marginTop: '-60px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginTop: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '36px', fontWeight: 800, background: 'linear-gradient(180deg, #ff5a00 0%, #ff5a00 75%, #b60606 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>+<CountUp to={800} /></span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center' }}>Alumnos</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '36px', fontWeight: 800, background: 'linear-gradient(180deg, #ff5a00 0%, #ff5a00 75%, #b60606 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}><CountUp to={14} /></span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center' }}>Años</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '36px', fontWeight: 800, background: 'linear-gradient(180deg, #ff5a00 0%, #ff5a00 75%, #b60606 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}><CountUp to={15} /></span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center' }}>Países</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
