
import "./Navbar.css";
import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    closeMenu();

    if (location.hash) {
      requestAnimationFrame(() => {
        document.querySelector(location.hash)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    { name: "Home", to: "/", end: true },
    { name: "Services", to: "/services" },
    { name: "Templates", to: "/templates" },
    { name: "Work", to: "/work" },
    { name: "About", to: "/about" },
    { name: "FAQ", to: "/#faq" },
  ];

  return (
    <header className={`header ${menuOpen ? "menu-open" : ""}`}>
      <Link to="/" className="logo" onClick={closeMenu}>
        Code<span>Vexa</span>
      </Link>

      <nav
        id="main-navigation"
        className={`nav-links ${menuOpen ? "active" : ""}`}
        aria-label="Main navigation"
      >
        <div className="mobile-nav-heading">
          <span>MENU</span>
          <span className="mobile-nav-line"></span>
        </div>

        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
            onClick={closeMenu}
          >
            {link.name}
          </NavLink>
        ))}

        <Link
          to="/contact"
          className="mobile-contact-link"
          onClick={closeMenu}
        >
          Let's talk <span>↗</span>
        </Link>

        <p className="mobile-nav-footer">
          CODEVEXA — BUILT FOR WHAT'S NEXT.
        </p>
      </nav>

      <Link to="/contact" className="nav-cta">
        Let's talk <span>↗</span>
      </Link>

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        <span></span>
        <span></span>
      </button>

      <div
        className={`nav-backdrop ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </header>
  );
};

export default Navbar;
