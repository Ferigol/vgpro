import { motion } from 'framer-motion';
import './Precio.css';

const HOTMART_URL = 'https://pay.hotmart.com/D99475807E';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

const includes = [
  '6 módulos completos',
  '5 bonos exclusivos',
  'Acceso de por vida',
  'Actualizaciones incluidas',
  '7 días de garantía',
];

export default function Precio() {
  return (
    <section className="precio section" id="precio">
      <div className="container">
        <motion.div
          className="precio-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label">LA INVERSIÓN</span>
          <h2>EL PRECIO DE LLEGAR A LA ÉLITE</h2>
        </motion.div>

        <motion.div
          className="precio-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={1}
        >
          <div>
            <span className="precio-old">+$160 USD</span>
            <div className="precio-amount">$47 USD</div>
          </div>

          <div className="precio-body">
            <ul className="precio-includes">
              {includes.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <img
              src="/Garantia-7-dias.png"
              alt="Garantía 7 días"
              className="precio-garantia-img"
            />
          </div>

          <p className="precio-note">En algunos países Hotmart ofrece cuotas automáticamente.</p>

          <div className="precio-cta-wrapper">
            <a href={HOTMART_URL} className="btn-cta" target="_blank" rel="noopener noreferrer">
              QUIERO EMPEZAR AHORA → $47 USD
            </a>
            <div className="precio-pagos-inline">
              <span className="precio-pagos-inline-label"><span>PAGA CON</span><span>SEGURIDAD</span></span>
              <div className="precio-pagos-inline-logos">
                <img src="/logo-pago-hotmart.svg"      alt="Hotmart" />
                <img src="/logo-pago-visa.svg"         alt="Visa" />
                <img src="/logo-pago-master.svg"       alt="Mastercard" />
                <img src="/logo-pago-yape.svg"         alt="Yape" />
                <img src="/logo-pago-paypal.svg"       alt="PayPal" />
                <img src="/logo-pago-pagoefectivo.svg" alt="PagoEfectivo" />
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
