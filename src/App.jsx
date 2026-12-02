
function App() {
  const menu = [
    "Home",
    "About",
    "Services",
    "Blog",
    "Portfolio",
    "Machine & Technology",
    "Contact Us"
  ];

  return (
    <>
      <header>
        <div className="logo">
          DR. HEMLATA YADAV
          <small>SKIN & HAIR CLINIC</small>
        </div>

        <nav>
          {menu.map((item) => (
            <a
              key={item}
              href={
                item === "Home"
                  ? "#home"
                  : "#" + item.toLowerCase().replaceAll(" ", "-").replace("&", "and")
              }
            >
              {item}
            </a>
          ))}
        </nav>

        <a className="book-btn" href="#contact-us">
          Book Appointment
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div>
            <p className="tag">WELCOME TO DR. HEMLATA YADAV CLINIC</p>
            <h1>Healthy Skin.<br />Beautiful Confidence.</h1>
            <p>
              Personalised consultations for skin, hair and nail
              care at Ateli Mandi, Haryana.
            </p>
            <a className="book-btn" href="#contact-us">
              Book Your Consultation →
            </a>
          </div>

          <div className="hero-image">
            <span>DR.</span>
            <h2>Dr. Hemlata Yadav</h2>
            <p>Skin & Hair Doctor | BAMS, CADC</p>
          </div>
        </section>

        <section id="about">
          <p className="tag">ABOUT THE DOCTOR</p>
          <h2>Meet Dr. Hemlata Yadav</h2>
          <p>Personalised skin, hair and nail care consultations.</p>
        </section>

        <section id="services">
          <p className="tag">OUR SERVICES</p>
          <h2>Skin, Hair & Nail Care</h2>
          <div className="cards">
            <article>Acne Care</article>
            <article>Pigmentation Care</article>
            <article>Hair Fall Care</article>
            <article>Nail Care</article>
          </div>
        </section>

        <section id="blog">
          <p className="tag">OUR BLOG</p>
          <h2>Skin & Hair Care Insights</h2>
          <p>Helpful articles and educational information coming soon.</p>
        </section>

        <section id="portfolio">
          <p className="tag">OUR PORTFOLIO</p>
          <h2>Clinic Gallery</h2>
          <p>Clinic and treatment-related photographs coming soon.</p>
        </section>

        <section id="machine-and-technology">
          <p className="tag">MACHINE & TECHNOLOGY</p>
          <h2>Modern Clinic Technology</h2>
          <p>Explore the machines and equipment available at our clinic.</p>
        </section>

        <section id="contact-us">
          <p className="tag">CONTACT US</p>
          <h2>Visit Our Clinic</h2>
          <p>Dr. Hemlata Yadav Skin Clinic</p>
          <p>Ateli Mandi, Haryana – 123021</p>
          <p>Clinic timings: Please contact to confirm.</p>
          <a
            className="book-btn"
            href="https://www.instagram.com/dr._hemlata_yadav/"
            target="_blank"
            rel="noreferrer"
          >
            Contact Clinic →
          </a>
        </section>
      </main>

      <footer>
        © 2026 Dr. Hemlata Yadav Skin & Hair Clinic
      </footer>
    </>
  );
}

export default App;
