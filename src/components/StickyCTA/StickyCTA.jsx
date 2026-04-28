import { useState, useEffect } from 'react';
import './StickyCTA.css';

const HOTMART_URL = 'https://pay.hotmart.com/D99475807E';

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`sticky-cta ${visible ? 'visible' : ''}`}>
      <a href={HOTMART_URL} className="btn-cta" target="_blank" rel="noopener noreferrer">
        QUIERO ENTRAR → $47 USD
      </a>
    </div>
  );
}
