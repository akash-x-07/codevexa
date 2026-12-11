
import { useState } from "react";
import "./Templates.css";

const templates = [
  {
    id: "birthday-01",
    name: "Birthday Celebration",
    category: "Birthday",
    price: 299,
    tag: "Popular",
    description: "A beautiful surprise website for someone's special day.",
    style: "birthday",
    previewUrl: "",
  },
  {
    id: "anniversary-01",
    name: "Forever Together",
    category: "Anniversary",
    price: 399,
    tag: "Romantic",
    description: "Celebrate your memories with a personal love story.",
    style: "anniversary",
    previewUrl: "",
  },
  {
    id: "newyear-01",
    name: "New Year Countdown",
    category: "Celebration",
    price: 299,
    tag: "Trending",
    description: "A countdown experience for a fresh new beginning.",
    style: "newyear",
    previewUrl: "",
  },
  {
    id: "portfolio-01",
    name: "Personal Portfolio",
    category: "Portfolio",
    price: 499,
    tag: "Professional",
    description: "Showcase your work with a clean personal website.",
    style: "portfolio",
    previewUrl: "",
  },
  {
    id: "birthday-02",
    name: "Birthday Memories",
    category: "Birthday",
    price: 349,
    tag: "New",
    description: "A photo and memory-based birthday surprise.",
    style: "memories",
    previewUrl: "",
  },
  {
    id: "anniversary-02",
    name: "Our Story",
    category: "Anniversary",
    price: 449,
    tag: "Premium",
    description: "A personalized timeline of your favourite moments.",
    style: "story",
    previewUrl: "",
  },
];

const categories = [
  "All",
  "Birthday",
  "Anniversary",
  "Celebration",
  "Portfolio",
];

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Templates() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const filteredTemplates =
    activeCategory === "All"
      ? templates
      : templates.filter(
          (item) => item.category === activeCategory
        );

  const openCheckout = (template) => {
    setSelectedTemplate(template);
    setMessage("");
    setCustomer({ name: "", email: "" });
  };

  const closeCheckout = () => {
    if (loading) return;
    setSelectedTemplate(null);
    setMessage("");
  };

  const handlePurchase = async (e) => {
    e.preventDefault();

    if (!selectedTemplate) return;

    const name = customer.name.trim();
    const email = customer.email.trim();

    if (!name || !email) {
      setMessage("Please enter your name and email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const scriptLoaded = await loadRazorpay();

      if (!scriptLoaded) {
        throw new Error("Unable to load payment gateway.");
      }

      // Step 1: Ask backend to create a Razorpay order.
      const orderResponse = await fetch(
        `${API_URL}/api/payments/create-order`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            templateId: selectedTemplate.id,
            name,
            email,
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.message || "Could not create order.");
      }

      // Step 2: Open Razorpay checkout.
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "CodeVexa",
        description: selectedTemplate.name,
        order_id: orderData.orderId,
        prefill: { name, email },
        theme: { color: "#7952a5" },

        // Step 3: Send payment details to backend for verification.
        handler: async (payment) => {
          try {
            const verifyResponse = await fetch(
              `${API_URL}/api/payments/verify-payment`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...payment,
                  templateId: selectedTemplate.id,
                  name,
                  email,
                }),
              }
            );

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                verifyData.message || "Payment verification failed."
              );
            }

            setMessage(
              "Payment verified! Your template will be delivered to your email."
            );
          } catch (error) {
            setMessage(
              error.message ||
                "Payment received, but verification needs attention. Contact support."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        setMessage(
          response.error?.description || "Payment failed. Please try again."
        );
        setLoading(false);
      });

      razorpay.open();
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <section className="templates-section" id="templates">
      <div className="templates-container">

        <div className="templates-heading">
          <div>
            <span className="templates-eyebrow">
              <span className="eyebrow-dot" />
              THE CODEVEXA STORE
            </span>

            <h2>
              Websites for every
              <br />
              <span>special moment.</span>
            </h2>

            <p>
              Explore ready-made websites, choose your favourite,
              and make every moment memorable.
            </p>
          </div>

          <div className="templates-count">
            <strong>01 — 06</strong>
            <span>Curated templates</span>
          </div>
        </div>

        <div className="templates-toolbar">
          <div className="template-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <span className="template-results">
            {filteredTemplates.length} templates
          </span>
        </div>

        <div className="templates-grid">
          {filteredTemplates.map((template, index) => (
            <article
              className="template-card"
              key={template.id}
              style={{ "--card-index": index }}
            >
              <div className={`template-preview ${template.style}`}>
                <span className="template-preview-label">
                  CODEVEXA / TEMPLATE
                </span>

                <span className="template-tag">{template.tag}</span>

                <div className="preview-art">
                  {template.style === "birthday" && (
                    <>
                      <span className="preview-spark">✦</span>
                      <span className="preview-emoji">🎂</span>
                      <h3>It's Your<br />Special Day!</h3>
                      <span className="preview-subtitle">
                        Make a wish ✨
                      </span>
                    </>
                  )}

                  {template.style === "anniversary" && (
                    <>
                      <span className="preview-emoji">♡</span>
                      <h3>Forever<br />& Always</h3>
                      <span className="preview-subtitle">
                        Our beautiful journey
                      </span>
                    </>
                  )}

                  {template.style === "newyear" && (
                    <>
                      <span className="preview-emoji">✦</span>
                      <h3>Hello,<br />New Beginnings.</h3>
                      <span className="preview-subtitle">
                        A new chapter awaits
                      </span>
                    </>
                  )}

                  {template.style === "portfolio" && (
                    <>
                      <span className="preview-emoji">✳</span>
                      <h3>Design.<br />Create. Inspire.</h3>
                      <span className="preview-subtitle">
                        Personal portfolio
                      </span>
                    </>
                  )}

                  {template.style === "memories" && (
                    <>
                      <span className="preview-emoji">📸</span>
                      <h3>Made of<br />Memories.</h3>
                      <span className="preview-subtitle">
                        A day to remember
                      </span>
                    </>
                  )}

                  {template.style === "story" && (
                    <>
                      <span className="preview-emoji">♥</span>
                      <h3>Our Story<br />Continues.</h3>
                      <span className="preview-subtitle">
                        Every moment matters
                      </span>
                    </>
                  )}
                </div>

                <span className="preview-bottom">
                  MADE WITH LOVE — CODEVEXA
                </span>
              </div>

              <div className="template-card-info">
                <div className="template-card-top">
                  <span>{template.category}</span>
                  <span className="template-price">
                    ₹{template.price}
                  </span>
                </div>

                <h3>{template.name}</h3>
                <p>{template.description}</p>

                <div className="template-actions">
                  {template.previewUrl ? (
                    <a
                      href={template.previewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="template-preview-btn"
                    >
                      Live Preview ↗
                    </a>
                  ) : (
                    <button
                      className="template-preview-btn preview-disabled"
                      disabled
                      title="Preview coming soon"
                    >
                      Preview soon
                    </button>
                  )}

                  <button
                    className="template-buy-btn"
                    onClick={() => openCheckout(template)}
                  >
                    Buy now <span>↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="templates-bottom">
          <p>Something custom in mind?</p>
          <a href="#contact">Let's create it together ↗</a>
        </div>
      </div>

      {selectedTemplate && (
        <div
          className="checkout-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeCheckout();
          }}
        >
          <div
            className="checkout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            <button
              className="checkout-close"
              onClick={closeCheckout}
              disabled={loading}
              aria-label="Close checkout"
            >
              ×
            </button>

            <span className="templates-eyebrow">
              CODEVEXA / SECURE CHECKOUT
            </span>

            <h2 id="checkout-title">Almost yours.</h2>
            <p className="checkout-description">
              Enter your details. Your purchase delivery will be sent
              to your email after payment verification.
            </p>

            <div className="checkout-product">
              <div>
                <strong>{selectedTemplate.name}</strong>
                <span>{selectedTemplate.category} template</span>
              </div>
              <strong>₹{selectedTemplate.price}</strong>
            </div>

            <form onSubmit={handlePurchase}>
              <label htmlFor="customer-name">Your name</label>
              <input
                id="customer-name"
                type="text"
                placeholder="Enter your name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({ ...customer, name: e.target.value })
                }
                required
              />

              <label htmlFor="customer-email">Email address</label>
              <input
                id="customer-email"
                type="email"
                placeholder="you@example.com"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
                required
              />

              {message && (
                <p className="checkout-message" role="status">
                  {message}
                </p>
              )}

              <button
                className="checkout-pay-btn"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Processing..."
                  : `Pay ₹${selectedTemplate.price} securely ↗`}
              </button>
            </form>

            <span className="checkout-secure">
              🔒 Secure payment powered by Razorpay
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
