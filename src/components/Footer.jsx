function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <a className="logo" href="#hero">
            <span className="logo__mark">PA</span>
            <span className="logo__text">
              <span>Panamerican</span>
              <span>Trailers</span>
            </span>
          </a>
          <p className="footer__copy">
            Mockup redise\u00f1o 2024. Inspirado en Golden State Trailers &amp; Bobs Containers, adaptado a la formalidad de
            Panamerican.
          </p>
        </div>
        <div className="footer__links">
          <a href="mailto:contacto@panamericantrailers.com">contacto@panamericantrailers.com</a>
          <a href="tel:+17864850021">+1 (786) 485 0021</a>
        </div>
        <div className="footer__legal">
          <span>&copy; 2024 Panamerican Trailers. Mockup para presentaci\u00f3n interna.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;



