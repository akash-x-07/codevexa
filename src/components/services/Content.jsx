
import "./Content.css";

const services = [
  {
    number: "01",
    category: "DIGITAL DEVELOPMENT",
    title: "Web Experiences",
    description:
      "Beautiful, fast and conversion-focused digital experiences. We create websites and web applications that make brands stand out.",
    tags: ["Web Design", "React", "E-Commerce", "Landing Pages"],
  },
  {
    number: "02",
    category: "SOFTWARE ENGINEERING",
    title: "SaaS & Software",
    description:
      "From custom dashboards to scalable SaaS platforms, we engineer software that simplifies operations and accelerates growth.",
    tags: ["SaaS Platforms", "CRM & ERP", "Web Apps", "APIs"],
  },
  {
    number: "03",
    category: "INTELLIGENT TECHNOLOGY",
    title: "AI & Automation",
    description:
      "Bring intelligence into your business with AI-powered systems, LLM integrations and automated workflows.",
    tags: ["AI Agents", "LLM Integration", "Automation", "Chatbots"],
  },
  {
    number: "04",
    category: "DATA ENGINEERING",
    title: "Data Solutions",
    description:
      "Turn unstructured information into reliable data. We help businesses clean, process and transform their data.",
    tags: ["Data Cleaning", "ETL Pipelines", "Processing", "Analytics"],
  },
  {
    number: "05",
    category: "CREATIVE DIGITAL PRODUCTS",
    title: "Digital Products",
    description:
      "Explore ready-to-use website templates and personalized digital experiences designed for businesses and special moments.",
    tags: ["Website Templates", "Birthday", "Anniversary", "Portfolios"],
  },
];

const Content = () => {
  return (
    <section className="content-box" id="services">

      <div className="content-header">

        <div className="content-label">
          <span className="label-dot"></span>
          WHAT WE DO / OUR EXPERTISE
        </div>

        <h2>
          We create.
          <br />
          <span>We innovate.</span>
        </h2>

        <p>
          From the first pixel to intelligent automation,
          we build digital solutions that help ambitious
          ideas become reality.
        </p>

      </div>

      <div className="services-container">

        {services.map((service) => (
          <article className="service-card" key={service.number}>

            <div className="service-number">
              {service.number}
            </div>

            <div className="service-content">

              <span className="service-category">
                {service.category}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

            </div>

            <div className="service-action">
              <span>↗</span>
            </div>

          </article>
        ))}

      </div>

      <div className="content-footer">

        <span>INDEPENDENT THINKING. INTELLIGENT BUILDING.</span>

        <a href="#contact">
          HAVE A PROJECT IN MIND? <span>↗</span>
        </a>

      </div>

    </section>
  );
};

export default Content;
