
import { useState } from "react";
import "./Contact.css";

const API_URL = "https://codevexa-backend.onrender.com/api/contact";

const initialForm = {
  name: "",
  email: "",
  project: "",
  budget: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.project ||
      !form.message.trim()
    ) {
      setStatus("Please complete all required fields.");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

    if (!emailValid) {
      setStatus("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send inquiry.");
      }

      setStatus("Your inquiry has been sent successfully!");
      setForm(initialForm);

    } catch (error) {
      console.error("Contact form error:", error);

      setStatus(
        error.message || "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-left">
          <div className="contact-eyebrow">
            <span></span>
            LET'S CREATE SOMETHING
          </div>

          <h2>
            Have an idea?
            <br />
            <span>Let's make it real.</span>
          </h2>

          <p className="contact-description">
            Tell us what you're imagining. Whether it's a
            website, software, automation or something entirely
            different — we'd love to hear about it.
          </p>

          <div className="contact-bottom">
            <div className="contact-orbit">C.</div>

            <div>
              <span className="contact-small-label">
                YOUR NEXT BIG MOVE
              </span>
              <p>Starts with a conversation.</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span>PROJECT INQUIRY</span>
            <span className="contact-form-number">01 / 01</span>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">

            <div className="contact-field">
              <label htmlFor="contact-name">YOUR NAME *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">EMAIL ADDRESS *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-project">
                WHAT DO YOU NEED? *
              </label>

              <select
                id="contact-project"
                name="project"
                value={form.project}
                onChange={handleChange}
                required
              >
                <option value="">Select project type</option>
                <option value="Website Development">Website Development</option>
                <option value="E-commerce">E-commerce</option>
                <option value="SaaS / Web Application">
                  SaaS / Web Application
                </option>
                <option value="AI & Automation">AI & Automation</option>
                <option value="Custom Software">Custom Software</option>
                <option value="Data Solutions">Data Solutions</option>
                <option value="Other">Something else</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-budget">ESTIMATED BUDGET</label>

              <select
                id="contact-budget"
                name="budget"
                value={form.budget}
                onChange={handleChange}
              >
                <option value="">Select your budget</option>
                <option value="Below ₹5,000">Below ₹5,000</option>
                <option value="₹5,000 - ₹15,000">₹5,000 - ₹15,000</option>
                <option value="₹15,000 - ₹30,000">₹15,000 - ₹30,000</option>
                <option value="₹30,000 - ₹50,000">₹30,000 - ₹50,000</option>
                <option value="₹50,000+">₹50,000+</option>
                <option value="Not decided">Not decided yet</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                TELL US ABOUT YOUR IDEA *
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Describe your project, goals and requirements..."
                rows="4"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send project inquiry"}
              <span>↗</span>
            </button>

            <p className="contact-privacy">
              Your information will only be used to respond to your inquiry.
            </p>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;
