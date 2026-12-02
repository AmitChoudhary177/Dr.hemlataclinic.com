import React from "react";
import "./App.css";
function App() {
  const menu = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Blog", id: "blog" },
    { name: "Portfolio", id: "portfolio" },
    { name: "Machine & Technology", id: "machine-and-technology" },
    { name: "Contact Us", id: "contact-us" }
  ];

  const services = [
    "Acne Care",
    "Pigmentation Care",
    "Hair Fall Care",
    "Nail Care"
  ];

  return (
    <>
      <header className="site-header">
        <a href="#home" className="brand">
          <img
            src="/download%20(1).jpg"
            alt="Dr. Hemlata Yadav Clinic Logo"
          />
          <span>
            <strong>DR. HEMLATA YADAV</strong>
            <small>SKIN & HAIR CLINIC</small>
          </span>
        </a>

        <nav className="main-nav">
          {menu.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.name}
            </a>
          ))}
        </nav>

        <a href="#contact-us" className="gold-btn">
          Book Appointment
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <p className="gold-label">WELCOME TO OUR CLINIC</p>
            <h1>
              Your Skin.
              <br />
              Your Beauty.
              <br />
              Your Confidence.
            </h1>
            <p>
              Personalised consultations for skin, hair and nail
              care at Ateli Mandi, Haryana.
            </p>
            <a href="#contact-us" className="gold-btn">
              Book Your Consultation →
            </a>
          </div>

          <div className="hero-logo">
            <img
              src="/download%20(1).jpg"
              alt="Dr. Hemlata Yadav Skin and Hair Clinic"
            />
          </div>
        </section>

        <section className="content-section" id="about">
          <p className="gold-label">ABOUT THE DOCTOR</p>
          <h2>Meet Dr. Hemlata Yadav</h2>
          <div className="gold-line"></div>
          <p>
            Dr. Hemlata Yadav | BAMS, CADC
          </p>
          <p>
            Personalised consultations for skin, hair and nail care.
          </p>
        </section>

        <section className="content-section dark-section" id="services">
          <p className="gold-label">WHAT WE OFFER</p>
          <h2>Skin, Hair & Nail Care</h2>
          <div className="gold-line"></div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service}>
                <span>✦</span>
                <h3>{service}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="blog">
          <p className="gold-label">KNOW MORE</p>
          <h2>Skin & Hair Care Blog</h2>
          <div className="gold-line"></div>
          <p>
            Educational articles and helpful skin and hair care
            information coming soon.
          </p>
        </section>

        <section className="content-section dark-section" id="portfolio">
          <p className="gold-label">OUR PORTFOLIO</p>
          <h2>Clinic Gallery</h2>
          <div className="gold-line"></div>
          <p>
            Clinic photographs and portfolio updates coming soon.
          </p>
        </section>

        <section
          className="content-section"
          id="machine-and-technology"
        >
          <p className="gold-label">MACHINE & TECHNOLOGY</p>
          <h2>Our Clinic Technology</h2>
          <div className="gold-line"></div>
          <p>
            Information about clinic machines and equipment
            will be added here.
          </p>
        </section>

        <section className="contact-section" id="contact-us">
          <p className="gold-label">GET IN TOUCH</p>
          <h2>Visit Our Clinic</h2>
          <div className="gold-line"></div>
          <p>Dr. Hemlata Yadav Skin & Hair Clinic</p>
          <p>Ateli Mandi, Haryana – 123021</p>
          <p>Clinic timings: Please contact to confirm.</p>

          <a
            className="gold-btn"
            href="https://www.instagram.com/dr._hemlata_yadav/"
            target="_blank"
            rel="noreferrer"
          >
            Contact Clinic →
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <img src="/download%20(1).jpg" alt="Clinic Logo" />
        <p>DR. HEMLATA YADAV | SKIN & HAIR CLINIC</p>
        <small>© 2026 All Rights Reserved.</small>
      </footer>
    </>
  );
}

export default App;
