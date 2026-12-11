
import { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    number: "01",
    question: "What services does CodeVexa offer?",
    answer:
      "We build modern websites, e-commerce platforms, SaaS products, custom software, AI-powered solutions, workflow automation and data-driven applications."
  },
  {
    number: "02",
    question: "How much does a website cost?",
    answer:
      "Pricing depends on your project requirements, features and complexity. Get in touch with us and we'll suggest a solution that fits your goals and budget."
  },
  {
    number: "03",
    question: "How long does it take to complete a project?",
    answer:
      "Every project is different. A simple website may take a few days, while complex platforms and custom applications can take several weeks or more."
  },
  {
    number: "04",
    question: "Can I request changes after delivery?",
    answer:
      "Absolutely. We discuss revisions and support before starting the project so expectations are clear. Additional features or major changes can be scoped separately."
  },
  {
    number: "05",
    question: "Do you provide domain and hosting?",
    answer:
      "We can help you choose and configure a domain and hosting provider. Domain and hosting charges are generally separate from development costs."
  },
  {
    number: "06",
    question: "How can I purchase a ready-made template?",
    answer:
      "Visit our Templates section, choose your favourite design and follow the purchase process. Delivery details will be shared with you after successful payment."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => current === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">

        <div className="faq-header">
          <div className="faq-eyebrow">
            <span></span>
            GOT QUESTIONS?
          </div>

          <h2>
            Good questions.
            <br />
            <span>Clear answers.</span>
          </h2>

          <p>
            Everything you need to know before bringing
            your next big idea to life.
          </p>

          <a href="#contact" className="faq-contact-link">
            Still have questions? <span>Let's talk ↗</span>
          </a>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                className={`faq-item ${isOpen ? "active" : ""}`}
                key={faq.number}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-number">{faq.number}</span>

                  <span className="faq-question-text">
                    {faq.question}
                  </span>

                  <span className="faq-icon">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div className="faq-answer-wrapper">
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FAQ;
