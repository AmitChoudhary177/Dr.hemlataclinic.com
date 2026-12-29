
import React from "react";

const portfolioItems = [
  {
    category: "CLINIC GALLERY",
    title: "Our Clinic Environment",
    description: "A welcoming and comfortable environment for skin and hair care consultations.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85"
  },
  {
    category: "SKIN CARE",
    title: "Advanced Skin Care",
    description: "Explore our skin care services and personalised treatment approach.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85"
  },
  {
    category: "HAIR CARE",
    title: "Hair Care Solutions",
    description: "Discover our hair care consultation and wellness services.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85"
  },
  {
    category: "SKIN TREATMENTS",
    title: "Skin Treatment Services",
    description: "Learn about the different skin care treatments available at our clinic.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85"
  },
  {
    category: "MACHINES & TECHNOLOGY",
    title: "Clinic Technology",
    description: "Get familiar with the equipment and technology used at our clinic.",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85"
  },
  {
    category: "PATIENT CARE",
    title: "Our Care Approach",
    description: "We focus on understanding individual skin and hair care concerns.",
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=900&q=85"
  }
];

export default function Portfolio() {
  return (
    <section className="portfolio-page" id="portfolio">

      <div className="portfolio-hero">
        <span className="portfolio-label">OUR PORTFOLIO</span>

        <h1>
          Explore Our <span>Clinic & Work</span>
        </h1>

        <p>
          Take a look at our clinic environment, skin care services,
          hair care solutions and technology.
        </p>
      </div>

      <div className="portfolio-container">

        <div className="portfolio-heading">
          <span className="portfolio-label">OUR GALLERY</span>
          <h2>Care, Services & <span>Experience</span></h2>
          <p>
            Discover more about Dr. Hemlata Skin & Hair Clinic.
          </p>
        </div>

        <div className="portfolio-grid">
          {portfolioItems.map((item, index) => (
            <article className="portfolio-card" key={index}>

              <div className="portfolio-image">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
                <span className="portfolio-number">
                  0{index + 1}
                </span>
              </div>

              <div className="portfolio-content">
                <span className="portfolio-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>

            </article>
          ))}
        </div>

        <div className="portfolio-cta">
          <span className="portfolio-label">DR. HEMLATA SKIN & HAIR CLINIC</span>

          <h2>Your Skin & Hair Care Journey Starts Here</h2>

          <p>
            Get in touch with our clinic to learn about available
            services and consultation.
          </p>

          <a href="#contact" className="portfolio-btn">
            Contact Our Clinic →
          </a>
        </div>

      </div>
    </section>
  );
}
