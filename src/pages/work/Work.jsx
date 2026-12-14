
import React from "react";
import { Link } from "react-router-dom";
import "./Work.css";

const profiles = [
  {
    id: 1,
    name: "Akash Parshad",
    role: "Full Stack Developer",
    number: "01",
    initials: "AP",
    description:
      "I build modern, scalable and responsive digital experiences — from business websites and custom React templates to powerful MERN stack applications.",
    services: [
      "MERN Stack Development",
      "React.js Websites",
      "Custom Website Templates",
      "Frontend Development",
      "Node.js & Express APIs",
      "MongoDB Database Integration",
      "Admin Dashboards",
      "E-commerce Development",
      "Business & Portfolio Websites",
      "Responsive UI/UX",
      "Website Optimization",
      "Full Stack Web Applications",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "HTML",
      "CSS",
      "Git & GitHub",
    ],
    theme: "developer",
  },
  {
    id: 2,
    name: "Sania",
    role: "Data Scientist & AI/ML Specialist",
    number: "02",
    initials: "S",
    description:
      "I transform raw data into meaningful insights and build intelligent solutions using data science, machine learning, AI automation and LLM-powered agents.",
    services: [
      "Data Science Solutions",
      "Data Cleaning & Preprocessing",
      "Data Analytics",
      "Data Visualization",
      "Machine Learning Models",
      "Predictive Analytics",
      "AI & ML Solutions",
      "Workflow Automation",
      "LLM Integration",
      "AI Agents Development",
      "Intelligent Chatbots",
      "Data Pipelines & Reporting",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "Data Analytics",
      "LLMs",
      "AI Agents",
      "Automation",
      "Data Visualization",
      "SQL",
    ],
    theme: "datascience",
  },
];

const Work = () => {
  return (
    <main className="work-page">
      <section className="work-hero">
        <div className="work-hero-content">
          <span className="work-eyebrow">
            <span className="work-eyebrow-dot"></span>
            THE PEOPLE BEHIND CODEVEXA
          </span>

          <h1>
            Two Minds.
            <br />
            <span>Different Expertise.</span>
            <br />
            One Vision.
          </h1>

          <p>
            We combine full-stack development, data science and artificial
            intelligence to create digital solutions that move businesses
            forward.
          </p>

          <div className="work-hero-bottom">
            <span>WEB DEVELOPMENT</span>
            <span>AI & DATA SCIENCE</span>
            <span>SMART AUTOMATION</span>
          </div>
        </div>

        <div className="work-hero-visual">
          <div className="work-orbit orbit-one"></div>
          <div className="work-orbit orbit-two"></div>

          <div className="work-visual-center">
            <span>CV</span>
            <small>CODEVEXA</small>
          </div>

          <div className="work-floating-card floating-card-one">
            <span>01</span>
            <strong>Development</strong>
            <small>Build & Scale</small>
          </div>

          <div className="work-floating-card floating-card-two">
            <span>02</span>
            <strong>Intelligence</strong>
            <small>Analyze & Automate</small>
          </div>
        </div>
      </section>

      <section className="work-team-section">
        <div className="work-section-heading">
          <div>
            <span className="work-eyebrow">MEET THE TEAM</span>
            <h2>
              Expertise that
              <br />
              <span>works together.</span>
            </h2>
          </div>

          <p>
            From writing code to building intelligent systems, we bring
            different technical skills under one roof.
          </p>
        </div>

        <div className="work-profiles">
          {profiles.map((profile) => (
            <article
              className={`work-profile-card ${profile.theme}`}
              key={profile.id}
            >
              <div className="work-profile-top">
                <span className="work-profile-number">
                  PROFILE / {profile.number}
                </span>
                <span className="work-profile-status">
                  <i></i> AVAILABLE FOR PROJECTS
                </span>
              </div>

              <div className="work-profile-main">
                <div className="work-avatar">
                  <span>{profile.initials}</span>
                  <div className="work-avatar-ring"></div>
                </div>

                <div className="work-profile-info">
                  <span className="work-profile-label">
                    {profile.role}
                  </span>
                  <h3>{profile.name}</h3>
                  <p>{profile.description}</p>
                </div>
              </div>

              <div className="work-profile-divider"></div>

              <div className="work-profile-details">
                <div className="work-detail-column">
                  <span className="work-detail-heading">
                    WHAT I CAN DO
                  </span>

                  <div className="work-service-list">
                    {profile.services.map((service, index) => (
                      <div className="work-service-item" key={service}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {service}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="work-detail-column work-tech-column">
                  <span className="work-detail-heading">
                    TOOLS & TECHNOLOGIES
                  </span>

                  <div className="work-tech-list">
                    {profile.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="work-contact-button"
                    state={{ profile: profile.name }}
                  >
                    Discuss a Project <span>↗</span>
                  </Link>
                </div>
              </div>

              <div className="work-profile-watermark">
                {profile.number}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="work-bottom-cta">
        <span className="work-eyebrow">HAVE AN IDEA?</span>
        <h2>
          Let's build something
          <br />
          <span>meaningful together.</span>
        </h2>
        <p>
          Whether it's a website, an AI solution or a complete digital
          product, let's make it happen.
        </p>
        <Link to="/contact" className="work-cta-button">
          Start a Conversation <span>↗</span>
        </Link>
      </section>
    </main>
  );
};

export default Work;
