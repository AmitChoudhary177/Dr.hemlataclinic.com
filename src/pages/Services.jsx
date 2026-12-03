
import React from "react";

export default function Services() {
  const services = [
    {
      icon: "✨",
      title: "Acne & Pimple Care",
      desc: "Personalized care and treatment options for acne, pimples and acne marks."
    },
    {
      icon: "🌸",
      title: "Pigmentation Treatment",
      desc: "Care options for uneven skin tone, dark spots and pigmentation concerns."
    },
    {
      icon: "💆‍♀️",
      title: "Hair Fall Treatment",
      desc: "Consultation and personalized care for hair fall and hair health."
    },
    {
      icon: "💎",
      title: "Laser Treatments",
      desc: "Explore suitable laser treatment options after professional consultation."
    },
    {
      icon: "🧖‍♀️",
      title: "Chemical Peel",
      desc: "Skin care treatment options to improve skin texture and appearance."
    },
    {
      icon: "🌿",
      title: "PRP Treatment",
      desc: "Personalized consultation for suitable PRP treatment options."
    },
    {
      icon: "💅",
      title: "Nail Care",
      desc: "Care and consultation for common nail health concerns."
    },
    {
      icon: "💖",
      title: "Anti-Aging Care",
      desc: "Personalized skin care options for fine lines and ageing concerns."
    }
  ];

  return (
    <>
      <style>{`
        .services-page {
          font-family: Arial, sans-serif;
          color: #29231d;
          background: #fffdf9;
        }

        .services-hero {
          text-align: center;
          padding: 95px 20px;
          background: linear-gradient(135deg, #17130f, #3b2c1d);
          color: white;
        }

        .services-hero span {
          color: #d6ad68;
          letter-spacing: 4px;
          font-size: 12px;
          font-weight: bold;
        }

        .services-hero h1 {
          font-size: clamp(34px, 5vw, 55px);
          margin: 18px 0;
        }

        .services-hero h1 strong {
          color: #dfb875;
        }

        .services-hero p {
          color: #e4d9c9;
          line-height: 1.8;
          max-width: 650px;
          margin: auto;
        }

        .services-container {
          max-width: 1150px;
          margin: auto;
          padding: 75px 22px;
        }

        .services-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .services-heading span {
          color: #ad8548;
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 3px;
        }

        .services-heading h2 {
          font-size: 34px;
          margin: 12px 0;
        }

        .services-heading p {
          color: #777;
          line-height: 1.7;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .service-card {
          background: white;
          padding: 30px 22px;
          border: 1px solid #eee5d8;
          border-radius: 15px;
          transition: .35s ease;
          box-shadow: 0 5px 20px rgba(0,0,0,.035);
          animation: serviceFade .7s ease both;
        }

        .service-card:hover {
          transform: translateY(-9px);
          border-color: #c6a16b;
          box-shadow: 0 15px 35px rgba(120,90,45,.13);
        }

        .service-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          background: #f8f0e4;
          border-radius: 50%;
          font-size: 27px;
          margin-bottom: 22px;
        }

        .service-card h3 {
          font-size: 18px;
          margin-bottom: 12px;
        }

        .service-card p {
          color: #777;
          font-size: 14px;
          line-height: 1.8;
          min-height: 75px;
        }

        .service-card a {
          display: inline-block;
          color: #a47a3e;
          text-decoration: none;
          font-size: 13px;
          font-weight: bold;
          margin-top: 12px;
        }

        .service-card a:hover {
          color: #29231d;
        }

        .service-cta {
          background: #f5eee3;
          text-align: center;
          padding: 65px 20px;
        }

        .service-cta h2 {
          font-size: 32px;
          margin-bottom: 12px;
        }

        .service-cta p {
          color: #6e6255;
          margin-bottom: 25px;
          line-height: 1.7;
        }

        .service-cta a {
          display: inline-block;
          padding: 15px 30px;
          background: #30251b;
          color: white;
          text-decoration: none;
          border-radius: 5px;
          transition: .3s;
        }

        .service-cta a:hover {
          background: #b38a50;
          transform: translateY(-3px);
        }

        @keyframes serviceFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media(max-width: 900px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media(max-width: 550px) {
          .services-grid { grid-template-columns: 1fr; }
          .services-container { padding: 55px 18px; }
          .services-heading h2 { font-size: 27px; }
        }
      `}</style>

      <main className="services-page">
        <section className="services-hero">
          <span>DR. HEMLATA YADAV SKIN & HAIR CLINIC</span>
          <h1>Our <strong>Services</strong></h1>
          <p>
            Skin, Hair & Nail Care – personalized consultation
            and treatment options under one roof.
          </p>
        </section>

        <section className="services-container">
          <div className="services-heading">
            <span>WHAT WE OFFER</span>
            <h2>Care Designed Around You</h2>
            <p>
              Explore our skin, hair and nail care services.
              Every treatment is considered according to individual needs.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="tel:+919518018198">Enquire Now →</a>
              </div>
            ))}
          </div>
        </section>

        <section className="service-cta">
          <h2>Take the First Step Towards Better Care</h2>
          <p>
            Connect with our clinic for a consultation and
            learn about suitable treatment options.
          </p>
          <a href="https://wa.me/919518018198">
            Book Your Consultation →
          </a>
        </section>
      </main>
    </>
  );
}
