import { useState, useEffect } from 'react';
import './Navbar.css';

const HOTMART_URL = 'https://pay.hotmart.com/D99475807E';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#hero" className="navbar-logo">
          <span className="navbar-logo-light">vector </span>
          <span className="navbar-logo-bold">GOL PRO</span>
        </a>
      </div>
    </nav>
  );
}
