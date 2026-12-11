
import { useState } from "react";
import "./Process.css";

const steps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "First, we listen.",
    description:
      "We understand your idea, goals, audience and challenges before deciding what needs to be built.",
    details: ["Project discussion", "Goal identification", "Requirement planning"],
    icon: "✳",
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Then, we imagine.",
    description:
      "We shape your idea into a thoughtful experience with a clear structure, visual direction and user journey.",
    details: ["Visual direction", "UI/UX planning", "Design refinement"],
    icon: "◈",
  },
  {
    number: "03",
    title: "Develop",
    subtitle: "Now, we build.",
    description:
      "We turn the approved design into a functional digital product using modern technologies and clean development practices.",
    details: ["Frontend development", "Backend integration", "Testing and refinement"],
    icon: "⌘",
  },
  {
    number: "04",
    title: "Deliver",
    subtitle: "Ready for what's next.",
    description:
      "We prepare your project for launch, review the final experience and help you move forward with confidence.",
    details: ["Final quality checks", "Deployment", "Project handover"],
    icon: "↗",
  },
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = steps[activeStep];

  return (
    <section className="process-section" id="process">
      <div className="process-container">

        <div className="process-topline">
          <span className="process-label">
            <span className="process-dot" />
            HOW WE WORK
          </span>
          <span className="process-index">06 / OUR PROCESS</span>
        </div>

        <div className="process-heading">
          <div>
            <h2>
              From idea
              <br />
              <span>to impact.</span>
            </h2>
          </div>

          <p>
            Great digital experiences don't happen by accident.
            They are built through a thoughtful process,
            one step at a time.
          </p>
        </div>

        <div className="process-workspace">

          <div className="process-steps">
            {steps.map((step, index) => (
              <button
                key={step.number}
                className={`process-step ${
                  activeStep === index ? "active" : ""
                }`}
                onClick={() => setActiveStep(index)}
                aria-pressed={activeStep === index}
              >
                <span className="process-step-number">
                  {step.number}
                </span>

                <span className="process-step-name">
                  {step.title}
                </span>

                <span className="process-step-icon">
                  {step.icon}
                </span>
              </button>
            ))}
          </div>

          <div className="process-detail" key={currentStep.number}>
            <div className="process-detail-top">
              <span>STEP {currentStep.number} / 04</span>
              <span className="process-detail-icon">
                {currentStep.icon}
              </span>
            </div>

            <div className="process-detail-content">
              <span className="process-subtitle">
                {currentStep.subtitle}
              </span>

              <h3>{currentStep.title}.</h3>

              <p>{currentStep.description}</p>

              <div className="process-detail-list">
                {currentStep.details.map((detail) => (
                  <div key={detail}>
                    <span>↗</span>
                    {detail}
                  </div>
                ))}
              </div>
            </div>

            <div className="process-detail-bottom">
              <span>CODEVEXA / THE WAY FORWARD</span>

              <div className="process-controls">
                <button
                  onClick={() =>
                    setActiveStep((prev) =>
                      prev === 0 ? steps.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous step"
                >
                  ←
                </button>

                <button
                  onClick={() =>
                    setActiveStep((prev) =>
                      prev === steps.length - 1 ? 0 : prev + 1
                    )
                  }
                  aria-label="Next step"
                >
                  →
                </button>
              </div>
            </div>
          </div>

        </div>

        <div className="process-bottom">
          <p>
            Every great result starts with a conversation.
          </p>
          <a href="#contact">
            Let's discuss your project <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
