
import "./WhyUs.css";

const reasons = [
  {
    number: "01",
    icon: "✳",
    title: "Built around your vision.",
    description:
      "Every project starts with understanding your goals. We shape the solution around what you actually need.",
    className: "vision-card",
  },
  {
    number: "02",
    icon: "⌘",
    title: "Technology that works.",
    description:
      "Modern tools and thoughtful development come together to create reliable digital experiences.",
    className: "technology-card",
  },
  {
    number: "03",
    icon: "◈",
    title: "Design with purpose.",
    description:
      "We focus on clear layouts, intuitive experiences and details that make your product memorable.",
    className: "design-card",
  },
  {
    number: "04",
    icon: "↗",
    title: "Made to move forward.",
    description:
      "We think beyond launch, building solutions that can evolve as your ideas and business grow.",
    className: "growth-card",
  },
];

export default function WhyUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">

        <div className="why-topline">
          <span className="why-label">
            <span className="why-dot" />
            THE CODEVEXA DIFFERENCE
          </span>
          <span className="why-index">07 / WHY US</span>
        </div>

        <div className="why-heading">
          <div>
            <h2>
              Different thinking.
              <br />
              <span>Better possibilities.</span>
            </h2>
          </div>

          <p>
            Your idea deserves more than a standard solution.
            It deserves the right thinking, the right technology
            and the right execution.
          </p>
        </div>

        <div className="why-featured">
          <div className="why-featured-content">
            <span className="why-featured-label">
              OUR CORE BELIEF / 001
            </span>

            <h3>
              We don't just
              <br />
              follow what's next.
              <br />
              <span>We build for it.</span>
            </h3>

            <p>
              From the first conversation to the final experience,
              every decision is guided by one goal: making your
              idea work in the real world.
            </p>

            <a href="#contact">
              Have a project in mind? <span>↗</span>
            </a>
          </div>

          <div className="why-featured-art">
            <div className="why-art-circle circle-one" />
            <div className="why-art-circle circle-two" />
            <div className="why-art-circle circle-three" />

            <div className="why-art-center">
              <span>CV</span>
              <small>THINK FORWARD</small>
            </div>

            <span className="why-art-star">✳</span>
            <span className="why-art-arrow">↗</span>
            <span className="why-art-caption">
              IDEAS → POSSIBILITY
            </span>
          </div>
        </div>

        <div className="why-cards-heading">
          <span>WHAT SETS US APART</span>
          <span>FOUR REASONS / ONE VISION</span>
        </div>

        <div className="why-grid">
          {reasons.map((reason) => (
            <article
              className={`why-card ${reason.className}`}
              key={reason.number}
            >
              <div className="why-card-top">
                <span>{reason.number}</span>
                <span className="why-card-icon">{reason.icon}</span>
              </div>

              <div className="why-card-content">
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>

              <div className="why-card-bottom">
                <span>CODEVEXA / {reason.number}</span>
                <span className="why-card-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>

        <div className="why-bottom">
          <p>Good technology. Thoughtful design. Real purpose.</p>
          <a href="#services">Explore our capabilities ↗</a>
        </div>

      </div>
    </section>
  );
}
