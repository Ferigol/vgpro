import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-bottom">
          <span className="footer-copy">© {new Date().getFullYear()} Fer Taboada. Todos los derechos reservados.</span>
          <span className="footer-hotmart">Procesado por Hotmart</span>
        </div>
      </div>
    </footer>
  );
}
