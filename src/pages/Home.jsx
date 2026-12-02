
import React from "react";

export default function Home() {
  const services = [
    {
      icon: "✦",
      title: "Acne & Pimple Care",
      desc: "Consultation for acne, pimples and related skin concerns.",
      link: "/services/acne-care",
    },
    {
      icon: "◇",
      title: "Pigmentation Care",
      desc: "Assessment of pigmentation, dark spots and uneven skin tone.",
      link: "/services/pigmentation",
    },
    {
      icon: "❋",
      title: "Hair Fall Care",
      desc: "Consultation to understand hair fall and scalp-related concerns.",
      link: "/services/hair-fall",
    },
    {
      icon: "✧",
      title: "Nail Care",
      desc: "Evaluation of common nail-related concerns and changes.",
      link: "/services/nail-care",
    },
  ];

  const faqs = [
    {
      q: "How can I book an appointment?",
      a: "Visit the Contact Us page to find the available clinic contact and appointment details.",
    },
    {
      q: "Which skin concerns can I discuss during consultation?",
      a: "You can discuss concerns such as acne, pimples, pigmentation, dark spots and other skin-related issues.",
    },
    {
      q: "Can I consult for hair fall?",
      a: "Yes. You can discuss hair fall and scalp-related concerns for an appropriate assessment.",
    },
    {
      q: "Where is the clinic located?",
      a: "The clinic is located in Ateli Mandi, Haryana – 123021. Please confirm the exact address before visiting.",
    },
  ];

  return (
    <>
      <style>{`
        .home-page {
          color: #29251f;
          background: #fffdf9;
          font-family: Arial, sans-serif;
          overflow: hidden;
        }

        .home-page * {
          box-sizing: border-box;
        }

        .home-container {
          width: min(1160px, 90%);
          margin: auto;
        }

        .home-eyebrow {
          color: #a17b3e;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .home-heading {
          font-family: Georgia, serif;
          font-size: clamp(32px, 4vw, 47px);
          line-height: 1.2;
          font-weight: 500;
          color: #28241f;
          margin: 0 0 18px;
        }

        .home-description {
          color: #77716a;
          font-size: 15px;
          line-height: 1.9;
        }

        .home-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 15px 25px;
          background: #aa854a;
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          border: 1px solid #aa854a;
          transition: .3s ease;
        }

        .home-primary-btn:hover {
          background: #29251f;
          border-color: #29251f;
          transform: translateY(-4px);
          box-shadow: 0 10px 25px #0002;
        }

        .home-outline-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 15px 25px;
          border: 1px solid #b99a69;
          color: #80602e;
          text-decoration: none;
          font-size: 14px;
          transition: .3s ease;
        }

        .home-outline-btn:hover {
          background: #aa854a;
          color: white;
          transform: translateY(-3px);
        }

        /* HERO */

        .home-hero {
          position: relative;
          background: linear-gradient(110deg,#f5f0e8,#fffdf9 58%,#eee5d7);
          padding: 65px 0 75px;
        }

        .home-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 55px;
        }

        .home-hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(38px,5vw,62px);
          line-height: 1.12;
          font-weight: 500;
          color: #29251f;
          margin: 0 0 22px;
        }

        .home-hero h1 span {
          color: #a17b3e;
          font-style: italic;
        }

        .home-hero-text {
          color: #706a62;
          font-size: 16px;
          line-height: 1.9;
          max-width: 530px;
          margin-bottom: 30px;
        }

        .home-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .home-hero-photo {
          position: relative;
          padding: 0 15px 15px 0;
        }

        .home-hero-photo::before {
          content: "";
          position: absolute;
          right: 0;
          bottom: 0;
          width: 75%;
          height: 75%;
          border: 2px solid #b99964;
        }

        .home-hero-photo img {
          position: relative;
          display: block;
          width: 100%;
          height: 520px;
          object-fit: cover;
          object-position: center 25%;
          box-shadow: 0 15px 45px #4b38231c;
        }

        .home-photo-caption {
          position: absolute;
          bottom: 35px;
          left: -20px;
          background: #fffdf9;
          padding: 17px 22px;
          box-shadow: 0 8px 30px #00000012;
          border-left: 3px solid #b99964;
        }

        .home-photo-caption strong {
          display: block;
          font-family: Georgia, serif;
          font-size: 17px;
          color: #29251f;
        }

        .home-photo-caption span {
          display: block;
          color: #8b8174;
          font-size: 11px;
          margin-top: 5px;
          letter-spacing: 1px;
        }

        /* INTRO STRIP */

        .home-intro-strip {
          background: #29251f;
          color: white;
          padding: 27px 0;
        }

        .home-strip-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 25px;
          text-align: center;
        }

        .home-strip-item {
          padding: 8px;
          border-right: 1px solid #ffffff30;
        }

        .home-strip-item:last-child {
          border-right: 0;
        }

        .home-strip-item strong {
          display: block;
          color: #e0c18a;
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: 500;
        }

        .home-strip-item span {
          display: block;
          color: #ddd5ca;
          font-size: 12px;
          margin-top: 7px;
        }

        /* ABOUT */

        .home-about {
          padding: 95px 0;
        }

        .home-about-grid {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 70px;
          align-items: center;
        }

        .home-about-box {
          background: #f2ece2;
          padding: 45px 35px;
          border: 1px solid #e4d7c4;
          text-align: center;
        }

        .home-about-icon {
          width: 75px;
          height: 75px;
          border: 1px solid #b99964;
          border-radius: 50%;
          display: grid;
          place-items: center;
          margin: 0 auto 22px;
          font-size: 30px;
          color: #a17b3e;
        }

        .home-about-box h3 {
          font-family: Georgia, serif;
          font-size: 25px;
          font-weight: 500;
          margin: 0 0 12px;
        }

        .home-about-box p {
          color: #756e64;
          font-size: 14px;
          line-height: 1.8;
        }

        .home-qualification {
          display: inline-block;
          margin-top: 12px;
          padding: 9px 18px;
          border: 1px solid #b99964;
          color: #866532;
          font-size: 13px;
          letter-spacing: 1px;
        }

        /* SERVICES */

        .home-services {
          padding: 90px 0;
          background: #f5f1ea;
          text-align: center;
        }

        .home-services-intro {
          max-width: 650px;
          margin: 0 auto 40px;
        }

        .home-service-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 20px;
          text-align: left;
        }

        .home-service-card {
          background: white;
          padding: 30px 23px;
          border: 1px solid #eee5d8;
          transition: .35s ease;
        }

        .home-service-card:hover {
          transform: translateY(-9px);
          border-color: #b99964;
          box-shadow: 0 14px 35px #4b38231a;
        }

        .home-service-icon {
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          background: #f3ecdf;
          color: #a17b3e;
          font-size: 25px;
          margin-bottom: 22px;
        }

        .home-service-card h3 {
          font-family: Georgia, serif;
          font-size: 20px;
          font-weight: 500;
          margin: 0 0 12px;
        }

        .home-service-card p {
          color: #77716a;
          font-size: 13px;
          line-height: 1.8;
          min-height: 70px;
        }

        .home-service-card a {
          color: #96713b;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
        }

        .home-service-card a:hover {
          color: #29251f;
        }

        .home-services-bottom {
          margin-top: 38px;
        }

        /* APPROACH */

        .home-approach {
          padding: 90px 0;
          text-align: center;
        }

        .home-approach-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 30px;
          margin-top: 42px;
        }

        .home-approach-card {
          padding: 30px 25px;
          border: 1px solid #e9dfd0;
          background: #fff;
          transition: .3s;
        }

        .home-approach-card:hover {
          border-color: #b99964;
          transform: translateY(-5px);
        }

        .home-step-number {
          color: #b18c50;
          font-family: Georgia, serif;
          font-size: 36px;
          margin-bottom: 14px;
        }

        .home-approach-card h3 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 500;
        }

        .home-approach-card p {
          color: #77716a;
          font-size: 14px;
          line-height: 1.8;
        }

        /* LOCATION CTA */

        .home-location {
          padding: 75px 0;
          background: #29251f;
          color: white;
        }

        .home-location-grid {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .home-location h2 {
          font-family: Georgia, serif;
          font-size: clamp(27px,4vw,39px);
          font-weight: 500;
          margin: 0 0 12px;
        }

        .home-location p {
          color: #ddd5ca;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .home-location .home-primary-btn {
          flex-shrink: 0;
        }

        /* FAQ */

        .home-faq {
          padding: 90px 0;
        }

        .home-faq-inner {
          max-width: 850px;
          margin: auto;
        }

        .home-faq details {
          border-bottom: 1px solid #e6ddcf;
          padding: 19px 5px;
        }

        .home-faq summary {
          cursor: pointer;
          list-style: none;
          font-family: Georgia, serif;
          font-size: 19px;
          color: #302a22;
          display: flex;
          justify-content: space-between;
          gap: 15px;
        }

        .home-faq summary::-webkit-details-marker {
          display: none;
        }

        .home-faq summary::after {
          content: "+";
          color: #a17b3e;
          font-family: Arial, sans-serif;
          font-size: 23px;
        }

        .home-faq details[open] summary::after {
          content: "−";
        }

        .home-faq details p {
          color: #77716a;
          font-size: 14px;
          line-height: 1.8;
          margin: 14px 25px 0 0;
        }

        .home-bottom-cta {
          text-align: center;
          padding: 65px 20px;
          background: #f4eee4;
        }

        .home-bottom-cta h2 {
          font-family: Georgia, serif;
          font-size: clamp(28px,4vw,40px);
          font-weight: 500;
          margin: 0 0 15px;
        }

        .home-bottom-cta p {
          color: #77716a;
          margin: 0 auto 25px;
          line-height: 1.8;
        }

        @media(max-width:900px) {
          .home-hero-grid { gap: 30px; }
          .home-hero-photo img { height: 440px; }
          .home-service-grid { grid-template-columns: repeat(2,1fr); }
          .home-about-grid { gap: 35px; }
        }

        @media(max-width:650px) {
          .home-hero { padding: 48px 0 55px; }
          .home-hero-grid,
          .home-about-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .home-hero h1 { font-size: 41px; }
          .home-hero-photo { margin: 0 8px; }
          .home-hero-photo img { height: 420px; }
          .home-photo-caption { left: -8px; }
          .home-strip-grid { grid-template-columns: 1fr; gap: 10px; }
          .home-strip-item {
            border-right: 0;
            border-bottom: 1px solid #ffffff30;
            padding: 13px;
          }
          .home-strip-item:last-child { border-bottom: 0; }
          .home-about, .home-services,
          .home-approach, .home-faq { padding: 65px 0; }
          .home-service-grid { grid-template-columns: 1fr; }
          .home-service-card p { min-height: auto; }
          .home-approach-grid { grid-template-columns: 1fr; gap: 15px; }
          .home-location-grid {
            flex-direction: column;
            align-items: flex-start;
          }
          .home-location { padding: 60px 0; }
        }
      `}</style>

      <main className="home-page">

        {/* HERO SECTION */}
        <section className="home-hero">
          <div className="home-container home-hero-grid">
            <div>
              <div className="home-eyebrow">
                Skin & Hair Care Consultation
              </div>

              <h1>
                Healthy Skin.<br />
                Stronger Hair.<br />
                <span>Better Confidence.</span>
              </h1>

              <p className="home-hero-text">
                Take the first step towards understanding your skin and hair
                concerns. Consult Dr. Hemlata Yadav for guidance and an
                individual assessment based on your needs.
              </p>

              <div className="home-hero-actions">
                <a href="/contact" className="home-primary-btn">
                  Book Appointment <span>→</span>
                </a>

                <a href="/about" className="home-outline-btn">
                  Know Your Doctor
                </a>
              </div>
            </div>

            <div className="home-hero-photo">
              <img
                src="/doctor-photo.png"
                alt="Dr. Hemlata Yadav at her clinic"
              />

              <div className="home-photo-caption">
                <strong>Dr. Hemlata Yadav</strong>
                <span>BAMS · CADC</span>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK INFORMATION */}
        <section className="home-intro-strip">
          <div className="home-container home-strip-grid">
            <div className="home-strip-item">
              <strong>Personal Attention</strong>
              <span>Consultation focused on individual concerns</span>
            </div>

            <div className="home-strip-item">
              <strong>Skin & Hair Care</strong>
              <span>Discuss your skin, hair and nail concerns</span>
            </div>

            <div className="home-strip-item">
              <strong>Ateli Mandi, Haryana</strong>
              <span>Clinic location · PIN 123021</span>
            </div>
          </div>
        </section>

        {/* ABOUT DOCTOR */}
        <section className="home-about">
          <div className="home-container home-about-grid">
            <div className="home-about-box">
              <div className="home-about-icon">✧</div>
              <h3>Meet Your Doctor</h3>
              <p>
                Dr. Hemlata Yadav
              </p>
              <div className="home-qualification">
                BAMS · CADC
              </div>
            </div>

            <div>
              <div className="home-eyebrow">About the Doctor</div>
              <h2 className="home-heading">
                A Personal Approach to Skin & Hair Care
              </h2>

              <p className="home-description">
                Every skin and hair concern is different. Dr. Hemlata Yadav
                welcomes patients to discuss their concerns and understand
                suitable next steps through consultation.
              </p>

              <p className="home-description">
                Whether you are concerned about acne, pigmentation, hair fall
                or nail-related changes, the first step is understanding your
                individual needs.
              </p>

              <a href="/about" className="home-outline-btn">
                Read More About Doctor →
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="home-services">
          <div className="home-container">
            <div className="home-services-intro">
              <div className="home-eyebrow">Our Areas of Consultation</div>
              <h2 className="home-heading">Skin & Hair Care Services</h2>
              <p className="home-description">
                Explore common concerns you can discuss during a consultation.
                The appropriate care depends on individual assessment.
              </p>
            </div>

            <div className="home-service-grid">
              {services.map((service) => (
                <div className="home-service-card" key={service.title}>
                  <div className="home-service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href={service.link}>Explore More →</a>
                </div>
              ))}
            </div>

            <div className="home-services-bottom">
              <a href="/services" className="home-primary-btn">
                View All Services →
              </a>
            </div>
          </div>
        </section>

        {/* CONSULTATION APPROACH */}
        <section className="home-approach">
          <div className="home-container">
            <div className="home-eyebrow">Your Consultation Journey</div>
            <h2 className="home-heading">A Clear & Simple Approach</h2>
            <p className="home-description">
              Understanding your concern is an important first step.
            </p>

            <div className="home-approach-grid">
              <div className="home-approach-card">
                <div className="home-step-number">01</div>
                <h3>Discuss Your Concern</h3>
                <p>
                  Share your skin, hair or nail concern and relevant history
                  during consultation.
                </p>
              </div>

              <div className="home-approach-card">
                <div className="home-step-number">02</div>
                <h3>Understand the Concern</h3>
                <p>
                  Your concern can be assessed to understand possible causes
                  and suitable next steps.
                </p>
              </div>

              <div className="home-approach-card">
                <div className="home-step-number">03</div>
                <h3>Discuss Next Steps</h3>
                <p>
                  Discuss appropriate care options and follow-up guidance
                  based on your individual needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LOCATION */}
        <section className="home-location">
          <div className="home-container home-location-grid">
            <div>
              <div className="home-eyebrow">Visit Our Clinic</div>
              <h2>Skin & Hair Care Consultation in Ateli Mandi</h2>
              <p>
                Dr. Hemlata Yadav Skin & Hair Clinic<br />
                Ateli Mandi, Haryana – 123021
              </p>
            </div>

            <a href="/contact" className="home-primary-btn">
              Contact the Clinic →
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="home-faq">
          <div className="home-container home-faq-inner">
            <div className="home-eyebrow">Frequently Asked Questions</div>
            <h2 className="home-heading">Things You May Want to Know</h2>

            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="home-bottom-cta">
          <div className="home-container">
            <h2>Let's Understand Your Skin & Hair Concerns</h2>
            <p>
              Get in touch with the clinic to enquire about consultation
              and appointment availability.
            </p>
            <a href="/contact" className="home-primary-btn">
              Book an Appointment →
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
