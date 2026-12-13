
import "./Footer.css";

import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Templates", href: "#templates" },
    { name: "Work", href: "#work" },
    { name: "About us", href: "#about" },
    { name: "FAQs", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Web Development",
    "UI/UX Design",
    "SaaS & Software",
    "AI & Automation",
    "Data Solutions",
  ];

  const socials = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/akash-parshad-180082355/",
      icon: <FaLinkedinIn />,
    },
    {
      name: "GitHub",
      url: "https://github.com/akash-x-07",
      icon: <FaGithub />,
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/codevexa.in/",
      icon: <FaInstagram />,
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@codevexaa?si=ZGqwCpJjy7PEKmwv",
      icon: <FaYoutube />,
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61594260630254",
      icon: <FaFacebookF />,
    },
  ];

  return (
    <footer className="footer">

      {/* TOP CTA */}
      <div className="footer-top">
        <div>
          <span className="footer-eyebrow">
            HAVE SOMETHING IN MIND?
          </span>

          <h2>
            Let's build
            <br />
            <span>what's next.</span>
          </h2>
        </div>

        <a href="#contact" className="footer-cta">
          Start a project <span>↗</span>
        </a>
      </div>

      <div className="footer-divider"></div>

      {/* MAIN FOOTER */}
      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            Code<span>Vexa.</span>
          </a>

          <p>
            Turning ideas into meaningful digital experiences.
            We design, develop and build technology for what's next.
          </p>

          {/* SOCIAL ICONS */}
          <div className="footer-socials">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${social.name}`}
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="footer-column">
          <h3>EXPLORE</h3>

          {navigation.map((item) => (
            <a href={item.href} key={item.name}>
              {item.name}
            </a>
          ))}
        </div>

        {/* SERVICES */}
        <div className="footer-column">
          <h3>WHAT WE DO</h3>

          {services.map((service) => (
            <a href="#services" key={service}>
              {service}
            </a>
          ))}
        </div>

        {/* CONTACT */}
        <div className="footer-column footer-contact">
          <h3>LET'S CONNECT</h3>

          <p>
            Have a project or an interesting idea?
            Let's make it happen.
          </p>

          <a href="#contact" className="footer-email-link">
            Get in touch ↗
          </a>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>© {currentYear} CodeVexa. All rights reserved.</p>

        <p>Designed with intention. Built for the future.</p>

        <a href="#home">
          BACK TO TOP ↑
        </a>
      </div>

    </footer>
  );
};

export default Footer;
