
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./Templates.css";

const templates = [
  // BIRTHDAY
  {
    id: "birthday-01",
    name: "Birthday Celebration",
    category: "Birthday",
    price: 299,
    tag: "Popular",
    description: "A beautiful surprise website for someone's special day.",
    style: "birthday",
    icon: "🎂",
    heading: "It's Your Special Day!",
    subtitle: "Make a wish ✨",
  },
  {
    id: "birthday-02",
    name: "Birthday Memories",
    category: "Birthday",
    price: 349,
    tag: "New",
    description: "A photo and memory-based birthday surprise.",
    style: "memories",
    icon: "📸",
    heading: "Made of Memories.",
    subtitle: "A day to remember",
  },
  {
    id: "birthday-03",
    name: "Birthday Surprise",
    category: "Birthday",
    price: 399,
    tag: "Premium",
    description: "A special surprise experience for your loved ones.",
    style: "birthday",
    icon: "🎁",
    heading: "A Special Surprise",
    subtitle: "Made just for you",
  },
  {
    id: "birthday-04",
    name: "Birthday For Brother",
    category: "Birthday",
    price: 349,
    tag: "Special",
    description: "A fun birthday surprise for your brother.",
    style: "memories",
    icon: "👑",
    heading: "Best Brother Ever!",
    subtitle: "Cheers to your special day",
  },
  {
    id: "birthday-05",
    name: "Birthday For Best Friend",
    category: "Birthday",
    price: 399,
    tag: "Popular",
    description: "Celebrate your best friend's birthday with memories.",
    style: "birthday",
    icon: "🎉",
    heading: "Happy Birthday, Bestie!",
    subtitle: "More memories to make",
  },

  // ANNIVERSARY
  {
    id: "anniversary-01",
    name: "Forever Together",
    category: "Anniversary",
    price: 399,
    tag: "Popular",
    description: "Celebrate your memories with a personal story.",
    style: "anniversary",
    icon: "♡",
    heading: "Forever & Always",
    subtitle: "Our beautiful journey",
  },
  {
    id: "anniversary-02",
    name: "Our Story",
    category: "Anniversary",
    price: 449,
    tag: "Premium",
    description: "A personalized timeline of your favourite moments.",
    style: "story",
    icon: "♥",
    heading: "Our Story Continues.",
    subtitle: "Every moment matters",
  },
  {
    id: "anniversary-03",
    name: "Wedding Anniversary",
    category: "Anniversary",
    price: 499,
    tag: "Special",
    description: "Celebrate another beautiful year together.",
    style: "anniversary",
    icon: "💍",
    heading: "Another Year Together",
    subtitle: "A journey worth celebrating",
  },
  {
    id: "anniversary-04",
    name: "Parents Anniversary",
    category: "Anniversary",
    price: 449,
    tag: "Family",
    description: "A heartfelt anniversary surprise for parents.",
    style: "memories",
    icon: "🌹",
    heading: "A Lifetime of Love",
    subtitle: "Celebrating your journey",
  },

  // VALENTINE'S DAY
  {
    id: "valentine-01",
    name: "Valentine Surprise",
    category: "Valentine's Day",
    price: 399,
    tag: "Trending",
    description: "A special digital surprise for Valentine's Day.",
    style: "anniversary",
    icon: "❤️",
    heading: "You Make Life Beautiful",
    subtitle: "A little surprise for you",
  },
  {
    id: "valentine-02",
    name: "Valentine Memories",
    category: "Valentine's Day",
    price: 449,
    tag: "Popular",
    description: "Collect favourite pictures and memorable moments.",
    style: "memories",
    icon: "💗",
    heading: "Our Little Memories",
    subtitle: "Every moment is special",
  },
  {
    id: "valentine-03",
    name: "Be My Valentine",
    category: "Valentine's Day",
    price: 399,
    tag: "Special",
    description: "A creative Valentine's Day invitation experience.",
    style: "story",
    icon: "💌",
    heading: "A Question For You",
    subtitle: "Make this day memorable",
  },

  // FRIENDSHIP
  {
    id: "friendship-01",
    name: "Best Friend Forever",
    category: "Friendship",
    price: 349,
    tag: "Popular",
    description: "A beautiful website celebrating your friendship.",
    style: "memories",
    icon: "🫂",
    heading: "Partners In Crime!",
    subtitle: "Friends forever",
  },
  {
    id: "friendship-02",
    name: "Friendship Memories",
    category: "Friendship",
    price: 399,
    tag: "Premium",
    description: "A collection of pictures, jokes and memories.",
    style: "birthday",
    icon: "📸",
    heading: "Crazy Memories Together",
    subtitle: "The good old days",
  },
  {
    id: "friendship-03",
    name: "Long Distance Friend",
    category: "Friendship",
    price: 399,
    tag: "Special",
    description: "A surprise for a friend living far away.",
    style: "story",
    icon: "🌍",
    heading: "Miles Apart, Friends Forever",
    subtitle: "Distance changes nothing",
  },

  // SORRY / APOLOGY
  {
    id: "sorry-01",
    name: "I'm Sorry",
    category: "Apology",
    price: 299,
    tag: "Popular",
    description: "A thoughtful digital apology message.",
    style: "anniversary",
    icon: "🥺",
    heading: "I Am Truly Sorry",
    subtitle: "Some words come from the heart",
  },
  {
    id: "sorry-02",
    name: "Please Forgive Me",
    category: "Apology",
    price: 349,
    tag: "Special",
    description: "A personalized page to express an apology.",
    style: "story",
    icon: "💌",
    heading: "Can We Start Again?",
    subtitle: "A message from my heart",
  },
  {
    id: "sorry-03",
    name: "Sorry Best Friend",
    category: "Apology",
    price: 349,
    tag: "New",
    description: "Make things right with your best friend.",
    style: "memories",
    icon: "🫂",
    heading: "Friendship Matters",
    subtitle: "Let's leave the bad days behind",
  },

  // COMMITMENT
  {
    id: "promise-01",
    name: "Promise Day",
    category: "Commitment",
    price: 349,
    tag: "Trending",
    description: "A special page for meaningful promises.",
    style: "anniversary",
    icon: "🤝",
    heading: "A Promise From The Heart",
    subtitle: "Words that truly matter",
  },
  {
    id: "promise-02",
    name: "Forever Commitment",
    category: "Commitment",
    price: 399,
    tag: "Premium",
    description: "A personalized commitment and memories page.",
    style: "story",
    icon: "💍",
    heading: "Together Through Everything",
    subtitle: "One journey, many memories",
  },
  {
    id: "promise-03",
    name: "Our Promises",
    category: "Commitment",
    price: 349,
    tag: "Special",
    description: "Create a collection of meaningful promises.",
    style: "memories",
    icon: "✨",
    heading: "Promises To Remember",
    subtitle: "A page full of meaningful words",
  },

  // LOVE
  {
    id: "love-01",
    name: "Love Letters",
    category: "Love",
    price: 399,
    tag: "Popular",
    description: "A digital collection of heartfelt letters.",
    style: "anniversary",
    icon: "💌",
    heading: "Letters From The Heart",
    subtitle: "Words worth remembering",
  },
  {
    id: "love-02",
    name: "A Special Person",
    category: "Love",
    price: 449,
    tag: "Premium",
    description: "A personalized surprise for someone special.",
    style: "story",
    icon: "❤️",
    heading: "You Are Special",
    subtitle: "A little page just for you",
  },
  {
    id: "love-03",
    name: "Our Memories",
    category: "Love",
    price: 449,
    tag: "Trending",
    description: "Showcase your favourite moments together.",
    style: "memories",
    icon: "📷",
    heading: "Moments To Remember",
    subtitle: "Our favourite memories",
  },

  // FAMILY
  {
    id: "family-01",
    name: "Brother Surprise",
    category: "Family",
    price: 349,
    tag: "Special",
    description: "A fun and personal surprise for your brother.",
    style: "birthday",
    icon: "🧑‍🤝‍🧑",
    heading: "My Brother, My Hero",
    subtitle: "Partners for life",
  },
  {
    id: "family-02",
    name: "Sister Surprise",
    category: "Family",
    price: 349,
    tag: "Popular",
    description: "A memorable digital surprise for your sister.",
    style: "memories",
    icon: "👭",
    heading: "Best Sister Ever",
    subtitle: "Forever my favourite person",
  },
  {
    id: "family-03",
    name: "Parents Special",
    category: "Family",
    price: 399,
    tag: "Family",
    description: "A heartfelt website dedicated to your parents.",
    style: "story",
    icon: "🏡",
    heading: "Our Biggest Blessing",
    subtitle: "Thank you for everything",
  },

  // CELEBRATION
  {
    id: "celebration-01",
    name: "New Year Countdown",
    category: "Celebration",
    price: 299,
    tag: "Trending",
    description: "A countdown experience for a fresh beginning.",
    style: "newyear",
    icon: "✦",
    heading: "Hello, New Beginnings.",
    subtitle: "A new chapter awaits",
  },
  {
    id: "celebration-02",
    name: "Festival Greetings",
    category: "Celebration",
    price: 299,
    tag: "Popular",
    description: "Share festive wishes through a creative website.",
    style: "memories",
    icon: "✨",
    heading: "Celebrate Together",
    subtitle: "Spread happiness",
  },
  {
    id: "celebration-03",
    name: "Congratulations",
    category: "Celebration",
    price: 299,
    tag: "New",
    description: "Celebrate someone's achievement in a special way.",
    style: "birthday",
    icon: "🏆",
    heading: "You Did It!",
    subtitle: "Your hard work paid off",
  },
  {
    id: "wedding-01",
    name: "Wedding Invitation",
    category: "Wedding",
    price: 499,
    tag: "Special",
    description: "A digital wedding invitation for your special day.",
    style: "anniversary",
    icon: "💍",
    heading: "Together Forever.",
    subtitle: "You're invited",
  },

  // PORTFOLIO
  {
    id: "portfolio-01",
    name: "Personal Portfolio",
    category: "Portfolio",
    price: 499,
    tag: "Professional",
    description: "Showcase your work with a personal website.",
    style: "portfolio",
    icon: "✳",
    heading: "Design. Create. Inspire.",
    subtitle: "Personal portfolio",
  },
  {
    id: "portfolio-02",
    name: "Creative Portfolio",
    category: "Portfolio",
    price: 599,
    tag: "Premium",
    description: "A creative portfolio for designers and developers.",
    style: "portfolio",
    icon: "✳",
    heading: "Think Beyond.",
    subtitle: "Creative portfolio",
  },
  {
    id: "photography-01",
    name: "Photography Portfolio",
    category: "Photography",
    price: 599,
    tag: "Creative",
    description: "Present your photography in a beautiful gallery.",
    style: "memories",
    icon: "📷",
    heading: "Capture The Moment.",
    subtitle: "Photography portfolio",
  },

  // BUSINESS
  {
    id: "business-01",
    name: "Business Landing Page",
    category: "Business",
    price: 699,
    tag: "Popular",
    description: "A professional landing page for your business.",
    style: "portfolio",
    icon: "◈",
    heading: "Grow Your Business.",
    subtitle: "Build your digital presence",
  },
  {
    id: "business-02",
    name: "Digital Agency",
    category: "Business",
    price: 799,
    tag: "Premium",
    description: "A modern website for creative agencies.",
    style: "newyear",
    icon: "✦",
    heading: "Create Something Great.",
    subtitle: "Digital agency",
  },
  {
    id: "ecommerce-01",
    name: "Fashion Store",
    category: "E-commerce",
    price: 899,
    tag: "Trending",
    description: "A stylish online store for fashion brands.",
    style: "story",
    icon: "◇",
    heading: "Style Your Story.",
    subtitle: "Fashion collection",
  },
  {
    id: "ecommerce-02",
    name: "Product Showcase",
    category: "E-commerce",
    price: 799,
    tag: "New",
    description: "Showcase products with a premium storefront.",
    style: "portfolio",
    icon: "◈",
    heading: "Discover Something New.",
    subtitle: "Product showcase",
  },
  {
    id: "fitness-01",
    name: "Gym & Fitness",
    category: "Fitness",
    price: 699,
    tag: "Popular",
    description: "A powerful website for gyms and fitness studios.",
    style: "newyear",
    icon: "✦",
    heading: "Stronger Every Day.",
    subtitle: "Fitness starts here",
  },
  {
    id: "restaurant-01",
    name: "Restaurant Website",
    category: "Restaurant",
    price: 699,
    tag: "Popular",
    description: "A delicious digital experience for restaurants.",
    style: "memories",
    icon: "✧",
    heading: "Taste Something Special.",
    subtitle: "Restaurant experience",
  },
  {
    id: "realestate-01",
    name: "Real Estate",
    category: "Real Estate",
    price: 899,
    tag: "Premium",
    description: "A professional property listing website.",
    style: "portfolio",
    icon: "⌂",
    heading: "Find Your Space.",
    subtitle: "Real estate collection",
  },
  {
    id: "education-01",
    name: "Online Learning",
    category: "Education",
    price: 799,
    tag: "New",
    description: "A modern platform design for online education.",
    style: "portfolio",
    icon: "✎",
    heading: "Learn Without Limits.",
    subtitle: "Online education",
  },
];

const categories = [
  "All",
  "Birthday",
  "Anniversary",
  "Valentine's Day",
  "Friendship",
  "Apology",
  "Commitment",
  "Love",
  "Family",
  "Celebration",
  "Wedding",
  "Portfolio",
  "Photography",
  "Business",
  "E-commerce",
  "Fitness",
  "Restaurant",
  "Real Estate",
  "Education",
];

function TemplateScroller() {
  const scrollingTemplates = [...templates, ...templates];

  return (
    <div className="template-marquee">
      <div className="template-marquee-track">
        {scrollingTemplates.map((template, index) => (
          <div
            className="template-marquee-item"
            key={`${template.id}-${index}`}
          >
            <span className="template-marquee-icon">
              {template.icon}
            </span>

            <div>
              <h3>{template.name}</h3>
              <p>
                {template.category} · ₹{template.price}
              </p>
            </div>

            <span className="template-marquee-arrow">↗</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Templates() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory =
        activeCategory === "All" ||
        template.category === activeCategory;

      const matchesSearch =
        template.name.toLowerCase().includes(search.toLowerCase()) ||
        template.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <section className="templates-page">
      <div className="templates-page-container">

        {/* Heading */}
        <div className="templates-page-heading">
          <div>
            <span className="templates-page-eyebrow">
              <span /> THE CODEVEXA STORE
            </span>

            <h1>
              Find your perfect
              <br />
              <span>website template.</span>
            </h1>

            <p>
              Explore our collection of beautifully designed,
              ready-made website templates. Find the perfect
              design for your next idea.
            </p>
          </div>

          <div className="templates-page-count">
            <strong>
              {templates.length.toString().padStart(2, "0")}
            </strong>
            <span>Ready-made templates</span>
          </div>
        </div>

        {/* AUTO SCROLLER */}
        <div className="template-marquee-heading">
          <span>DISCOVER OUR COLLECTION</span>
          <p>Little surprises. Big memories.</p>
        </div>

        <TemplateScroller />

        {/* Toolbar */}
        <div className="templates-page-toolbar">
          <div className="templates-page-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="templates-page-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Results */}
        <div className="templates-page-results">
          <span>EXPLORE COLLECTION</span>
          <span>{filteredTemplates.length} templates found</span>
        </div>

        {/* Grid */}
        {filteredTemplates.length > 0 ? (
          <div className="templates-page-grid">
            {filteredTemplates.map((template, index) => (
              <article
                className="store-template-card"
                key={template.id}
                style={{ "--card-index": index }}
              >
                <div className={`store-template-preview ${template.style}`}>
                  <span className="store-preview-label">
                    CODEVEXA / TEMPLATE
                  </span>

                  <span className="store-template-tag">
                    {template.tag}
                  </span>

                  <div className="store-preview-art">
                    <span>{template.icon}</span>
                    <h2>{template.heading}</h2>
                    <p>{template.subtitle}</p>
                  </div>

                  <span className="store-preview-bottom">
                    MADE WITH LOVE — CODEVEXA
                  </span>
                </div>

                <div className="store-template-info">
                  <div className="store-template-meta">
                    <span>{template.category}</span>
                    <strong>₹{template.price}</strong>
                  </div>

                  <h3>{template.name}</h3>

                  <p>{template.description}</p>

                  <div className="store-template-actions">
                    {template.previewUrl ? (
                      <a
                        href={template.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="store-preview-btn"
                      >
                        Live Preview ↗
                      </a>
                    ) : (
                      <button
                        className="store-preview-btn store-preview-disabled"
                        disabled
                      >
                        Preview Soon
                      </button>
                    )}

                    <Link
                      to="/#contact"
                      className="store-buy-btn"
                    >
                      Buy Now <span>↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="templates-empty">
            <span>⌕</span>
            <h2>No templates found.</h2>
            <p>Try another search or category.</p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="templates-page-bottom">
          <div>
            <span>HAVE A UNIQUE IDEA?</span>
            <h2>Let's build something amazing.</h2>
            <p>Need a custom website? Let's create it together.</p>
          </div>

          <Link to="/contact">
            Start a Project ↗
          </Link>
        </div>

      </div>
    </section>
  );
}
