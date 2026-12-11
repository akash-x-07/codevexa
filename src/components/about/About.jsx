
import "./About.css";

const values = [
  {
    number: "01",
    title: "Think beyond ordinary.",
    description:
      "We look beyond standard solutions to create digital experiences with a clear purpose.",
  },
  {
    number: "02",
    title: "Build with intention.",
    description:
      "Every interaction, feature and design decision should solve a real problem.",
  },
  {
    number: "03",
    title: "Keep evolving.",
    description:
      "Technology never stands still. Neither should the experiences we create.",
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Section heading */}
        <div className="about-topline">
          <span className="about-label">
            <span className="about-dot" />
            GET TO KNOW US
          </span>
          <span className="about-index">05 / ABOUT CODEVEXA</span>
        </div>

        {/* Main statement */}
        <div className="about-hero">
          <h2>
            Not just building
            <br />
            websites. Building
            <br />
            <span>what comes next.</span>
          </h2>

          <div className="about-intro">
            <span className="about-intro-mark">✳</span>
            <p>
              We are a digital-first creative studio focused on
              turning ambitious ideas into meaningful digital
              experiences.
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="about-content">

          <div className="about-visual">
            <div className="about-visual-orbit orbit-one" />
            <div className="about-visual-orbit orbit-two" />

            <div className="about-visual-center">
              <span className="about-symbol">C.</span>
              <span className="about-symbol-caption">
                CREATE / INNOVATE / EVOLVE
              </span>
            </div>

            <span className="visual-floating floating-one">✳</span>
            <span className="visual-floating floating-two">↗</span>
            <span className="visual-coordinate">
              31°13' N — DIGITAL WORLD
            </span>
          </div>

          <div className="about-story">
            <span className="about-small-heading">
              OUR PERSPECTIVE
            </span>

            <h3>
              Good ideas deserve
              <span> great execution.</span>
            </h3>

            <p>
              At CodeVexa, we believe technology should do more
              than simply look impressive. It should make things
              easier, smarter and more meaningful.
            </p>

            <p>
              From modern websites and custom software to AI-powered
              solutions and digital products, our focus is on
              building experiences that move ideas forward.
            </p>

            <a href="#services" className="about-link">
              Explore what we do <span>↗</span>
            </a>
          </div>
        </div>

        {/* Brand values */}
        <div className="about-values-heading">
          <span className="about-small-heading">WHAT DRIVES US</span>
          <h3>Our mindset. Our method.</h3>
        </div>

        <div className="about-values">
          {values.map((value) => (
            <article className="about-value-card" key={value.number}>
              <span className="value-number">{value.number}</span>
              <div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
              <span className="value-arrow">↗</span>
            </article>
          ))}
        </div>

        {/* Closing statement */}
        <div className="about-closing">
          <span>THE FUTURE IS BUILT, NOT WAITED FOR.</span>
          <p>
            Have an idea? <a href="#contact">Let's make it happen ↗</a>
          </p>
        </div>

      </div>
    </section>
  );
}
