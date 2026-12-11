
import "./Scroler.css";

const services = [
  "WEB DEVELOPMENT",
  "UI/UX DESIGN",
  "FULL STACK DEVELOPMENT",
  "SAAS DEVELOPMENT",
  "SEO OPTIMIZATION",
  "AI & AUTOMATION",
  "WEBSITE REDESIGN",
  "CUSTOM SOFTWARE",
];

const Scroller = () => {
  return (
    <section className="scroller" aria-label="Our services">
      <div className="scroller-track">

        {[0, 1].map((group) => (
          <div
            className="scroller-group"
            key={group}
            aria-hidden={group === 1 ? "true" : undefined}
          >
            {services.map((service, index) => (
              <span className="scroller-item" key={`${group}-${index}`}>
                {service}
                <span className="scroller-star">✳</span>
              </span>
            ))}
          </div>
        ))}

      </div>
    </section>
  );
};

export default Scroller;
