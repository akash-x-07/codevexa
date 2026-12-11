
import "./Hero.css";
import "@fontsource-variable/plus-jakarta-sans";

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="hero-box" id="home">
      <div className="hero-content">

        <span className="hero-label">
          <span className="hero-label-dot"></span>
          DIGITAL AGENCY · CREATIVE TECHNOLOGY
        </span>

        <h1>
          Ideas into impact.
          <br />
          <span>Built for what's next.</span>
        </h1>

        <p>
          We design digital experiences, build intelligent
          software and automate the future of businesses.
        </p>

        <div className="hero-buttons">
          <button
            className="hero-btn-primary"
            onClick={() => scrollToSection("contact")}
          >
            Start a project <span>↗</span>
          </button>

          <button
            className="hero-btn-secondary"
            onClick={() => scrollToSection("services")}
          >
            Explore services <span>→</span>
          </button>
        </div>

        <div className="hero-bottom">
          <span>DESIGN. DEVELOP. AUTOMATE.</span>
          <span>TURNING IDEAS INTO REALITY — 2026</span>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <span>✳</span>
        </div>

      </div>
    </section>
  );
};

export default Hero;
