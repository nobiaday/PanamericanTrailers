import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Inicio", to: "/#hero" },
  { label: "Historias", to: "/#clientes" },
  { label: "Valores", to: "/#valores" },
  { label: "Proceso", to: "/#proceso" },
  { label: "Shop", to: "/builder", variant: "route" },
  { label: "Agenda una cita", to: "/#contacto", variant: "cta" },
];

function Topbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const handleToggle = () => setOpen((prev) => !prev);

  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Link className="logo" to="/">
          <span className="logo__mark">PA</span>
          <span className="logo__text">
            <span>Panamerican</span>
            <span>Trailers</span>
          </span>
        </Link>
        <nav className={`nav ${open ? "is-open" : ""}`} id="site-nav">
          {NAV_ITEMS.map(({ label, to, variant }) => {
            const isBuilderLink = to === "/builder";
            const isHashLink = to.startsWith("/#");
            const targetHash = isHashLink ? to.replace("/", "") : "";
            const isActive = isBuilderLink
              ? location.pathname === "/builder"
              : location.pathname === "/" && location.hash === targetHash;

            const linkClassNames = [variant === "cta" ? "nav__cta" : "", isActive ? "nav__link--active" : ""]
              .filter(Boolean)
              .join(" ");

            return (
              <Link key={to} to={to} onClick={handleLinkClick} className={linkClassNames}>
                {label}
              </Link>
            );
          })}
        </nav>
        <button
          className="nav-toggle"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={handleToggle}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Topbar;