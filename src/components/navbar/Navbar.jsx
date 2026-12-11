
import "./Navbar.css";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const links = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Services", href: "#services", id: "services" },
    { name: "Templates", href: "#templates", id: "templates" },
    { name: "Work", href: "#work", id: "work" },
    { name: "About", href: "#about", id: "about" },
    { name: "FAQ", href: "#faq", id: "faq" },
  ];

  const closeMenu = () => setMenuOpen(false);

  const handleNavigation = (e, href, id) => {
    e.preventDefault();

    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setActiveSection(id);
      closeMenu();
    }
  };

  // Active section detection
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`header ${menuOpen ? "menu-open" : ""}`}>

      {/* LOGO */}
      <a
        href="#home"
        className="logo"
        onClick={(e) => handleNavigation(e, "#home", "home")}
      >
        Code<span>Vexa</span>
      </a>

      {/* NAVIGATION */}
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
          <a
            key={link.name}
            href={link.href}
            className={activeSection === link.id ? "active-link" : ""}
            aria-current={
              activeSection === link.id ? "location" : undefined
            }
            onClick={(e) =>
              handleNavigation(e, link.href, link.id)
            }
          >
            {link.name}
          </a>
        ))}

        <a
          href="#contact"
          className="mobile-contact-link"
          onClick={(e) =>
            handleNavigation(e, "#contact", "contact")
          }
        >
          Let's talk <span>↗</span>
        </a>

        <p className="mobile-nav-footer">
          CODEVEXA — BUILT FOR WHAT'S NEXT.
        </p>
      </nav>

      {/* DESKTOP CTA */}
      <a
        href="#contact"
        className="nav-cta"
        onClick={(e) =>
          handleNavigation(e, "#contact", "contact")
        }
      >
        Let's talk <span>↗</span>
      </a>

      {/* HAMBURGER */}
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

      {/* BACKDROP */}
      <div
        className={`nav-backdrop ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

    </header>
  );
};

export default Navbar;
