
import React from "react";

export default function About() {
  const treatments = [
    {
      icon: "✦",
      title: "Acne & Pimple Care",
      desc: "Personalized care for acne, pimples and related skin concerns."
    },
    {
      icon: "◇",
      title: "Pigmentation Care",
      desc: "Care options for pigmentation, uneven skin tone and dark spots."
    },
    {
      icon: "♡",
      title: "Hair Fall Treatment",
      desc: "Consultation and care for hair fall and scalp-related concerns."
    },
    {
      icon: "✧",
      title: "Laser Treatments",
      desc: "Advanced laser-based aesthetic treatment options."
    },
    {
      icon: "❋",
      title: "Chemical Peels",
      desc: "Skin care treatments designed around individual skin needs."
    },
    {
      icon: "❀",
      title: "PRP & Anti-Aging",
      desc: "Aesthetic care options including PRP and anti-aging treatments."
    },
    {
      icon: "◈",
      title: "Nail Care",
      desc: "Consultation for nail health and related concerns."
    },
    {
      icon: "◎",
      title: "Skin Consultation",
      desc: "Guidance for understanding your skin and choosing suitable care."
    }
  ];

  const features = [
    ["01", "Personalized Care", "Care guidance based on individual skin and hair concerns."],
    ["02", "Skin & Hair Focus", "A dedicated focus on skin, hair and nail care."],
    ["03", "Modern Treatment Options", "Advanced aesthetic and treatment options under one roof."]
  ];

  return (
    <>
      <style>{`
        .about-page {
          font-family: Arial, sans-serif;
          color: #29251f;
          background: #fff;
          overflow: hidden;
        }

        .about-page * { box-sizing: border-box; }

        .about-hero {
          position: relative;
          min-height: 470px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 85px 20px;
          background:
            radial-gradient(circle at 15% 20%, rgba(199,160,94,.16), transparent 30%),
            radial-gradient(circle at 85% 80%, rgba(199,160,94,.13), transparent 30%),
            linear-gradient(125deg,#090909,#211d17,#090909);
          color: white;
        }

        .about-hero::before,
        .about-hero::after {
          content: "";
          position: absolute;
          width: 230px;
          height: 230px;
          border: 1px solid rgba(219,184,119,.25);
          border-radius: 50%;
          animation: aboutOrbit 12s linear infinite;
        }

        .about-hero::before { top: -110px; left: -70px; }
        .about-hero::after {
          bottom: -120px;
          right: -70px;
          animation-direction: reverse;
        }

        @keyframes aboutOrbit {
          to { transform: rotate(360deg); }
        }

        @keyframes aboutFade {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes aboutFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .about-hero-inner {
          position: relative;
          z-index: 2;
          max-width: 850px;
          animation: aboutFade 1s ease both;
        }

        .about-tag {
          display: inline-block;
          border: 1px solid #b9975b;
          color: #e5c98e;
          border-radius: 30px;
          padding: 9px 19px;
          font-size: 12px;
          letter-spacing: 3px;
          margin-bottom: 22px;
        }

        .about-hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(38px,6vw,67px);
          font-weight: 500;
          line-height: 1.15;
          margin: 0 0 20px;
          color: #fff;
        }

        .about-hero h1 span { color: #d9b878; }

        .about-hero p {
          color: #dedbd4;
          font-size: 17px;
          line-height: 1.9;
          max-width: 690px;
          margin: auto;
        }

        .about-hero-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 32px;
        }

        .about-btn {
          display: inline-block;
          padding: 15px 27px;
          border-radius: 4px;
          text-decoration: none;
          font-size: 14px;
          font-weight: bold;
          transition: .3s ease;
        }

        .about-btn-gold {
          background: linear-gradient(120deg,#b58a45,#ead09a);
          color: #17130d;
        }

        .about-btn-outline {
          color: white;
          border: 1px solid #c8a568;
        }

        .about-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(202,164,94,.22);
        }

        .about-container {
          max-width: 1160px;
          padding: 85px 25px;
          margin: auto;
        }

        .about-doctor-grid {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 65px;
          align-items: center;
        }

        .about-doctor-visual {
          min-height: 430px;
          position: relative;
          background: linear-gradient(145deg,#e9dfce,#f8f5ef);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          animation: aboutFloat 6s ease-in-out infinite;
        }

        .about-doctor-visual::before {
          content: "";
          position: absolute;
          width: 290px;
          height: 290px;
          border: 1px solid rgba(157,119,58,.4);
          border-radius: 50%;
        }

        .about-doctor-visual::after {
          content: "";
          position: absolute;
          width: 240px;
          height: 240px;
          border: 1px solid rgba(157,119,58,.25);
          border-radius: 50%;
        }

        .about-doctor-placeholder {
          position: relative;
          z-index: 2;
          text-align: center;
          color: #8f6b36;
          padding: 25px;
        }

        .about-doctor-placeholder strong {
          display: block;
          font-family: Georgia, serif;
          font-size: 30px;
          font-weight: 500;
          margin-bottom: 10px;
        }

        .about-doctor-placeholder span {
          font-size: 12px;
          letter-spacing: 3px;
        }

        .about-section-label {
          color: #a47c3b;
          font-size: 12px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .about-doctor-content h2 {
          font-family: Georgia, serif;
          font-size: clamp(32px,4vw,44px);
          font-weight: 500;
          margin: 15px 0 10px;
          color: #242019;
        }

        .about-doctor-content h3 {
          font-size: 15px;
          color: #a47c3b;
          letter-spacing: 1px;
          margin-bottom: 24px;
        }

        .about-doctor-content p {
          color: #69645c;
          line-height: 1.95;
          font-size: 15px;
          margin-bottom: 15px;
        }

        .about-doctor-line {
          width: 65px;
          height: 3px;
          background: #c19a5b;
          margin: 22px 0;
        }

        .about-clinic {
          background: #f8f6f1;
        }

        .about-clinic-inner {
          max-width: 1000px;
          margin: auto;
          text-align: center;
          padding: 75px 25px;
        }

        .about-clinic h2,
        .about-treatments h2,
        .about-features h2 {
          font-family: Georgia, serif;
          font-size: clamp(30px,4vw,43px);
          font-weight: 500;
          margin: 15px 0 20px;
          color: #26221c;
        }

        .about-clinic p {
          color: #686259;
          font-size: 16px;
          line-height: 1.95;
          max-width: 820px;
          margin: auto;
        }

        .about-clinic-highlight {
          color: #a47c3b;
          font-family: Georgia, serif;
          font-size: 25px;
          margin-top: 25px;
        }

        .about-treatments {
          max-width: 1160px;
          margin: auto;
          padding: 85px 25px;
          text-align: center;
        }

        .about-treatment-intro {
          max-width: 650px;
          margin: 0 auto 40px;
          color: #716b62;
          line-height: 1.8;
        }

        .about-treatment-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 19px;
          text-align: left;
        }

        .about-treatment-card {
          background: white;
          border: 1px solid #eee6d8;
          padding: 28px 21px;
          border-radius: 7px;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .about-treatment-card::before {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: #bd985b;
          transition: .35s ease;
        }

        .about-treatment-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 14px 35px rgba(0,0,0,.08);
          border-color: #d5bb8d;
        }

        .about-treatment-card:hover::before { width: 100%; }

        .about-treatment-icon {
          font-size: 28px;
          color: #b38b4d;
          display: block;
          margin-bottom: 18px;
        }

        .about-treatment-card h3 {
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: 500;
          margin: 0 0 12px;
          color: #29251f;
        }

        .about-treatment-card p {
          color: #777168;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .about-features {
          background: #11100e;
          color: white;
          padding: 80px 25px;
          text-align: center;
        }

        .about-features h2 { color: white; }

        .about-feature-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 35px;
          max-width: 1100px;
          margin: 45px auto 0;
          text-align: left;
        }

        .about-feature {
          border-top: 1px solid #8e713e;
          padding-top: 24px;
        }

        .about-feature-number {
          color: #d4b477;
          font-size: 14px;
          letter-spacing: 2px;
        }

        .about-feature h3 {
          color: #e1c58c;
          font-family: Georgia, serif;
          font-size: 22px;
          font-weight: 500;
          margin: 18px 0 12px;
        }

        .about-feature p {
          color: #bcb7ad;
          line-height: 1.8;
          font-size: 14px;
        }

        .about-contact {
          padding: 85px 20px;
          text-align: center;
          background: linear-gradient(120deg,#f8f5ed,#fff);
        }

        .about-contact h2 {
          font-family: Georgia, serif;
          font-size: clamp(30px,4vw,42px);
          font-weight: 500;
          color: #28231b;
          margin: 15px 0;
        }

        .about-contact p {
          color: #6f695f;
          line-height: 1.8;
        }

        .about-phone {
          display: block;
          margin: 22px 0;
          font-size: 23px;
          color: #9a743c;
          font-weight: bold;
          text-decoration: none;
        }

        @media(max-width:900px) {
          .about-treatment-grid { grid-template-columns: repeat(2,1fr); }
          .about-doctor-grid { gap: 35px; }
        }

        @media(max-width:700px) {
          .about-hero { min-height: 420px; padding: 70px 20px; }
          .about-hero p { font-size: 15px; }
          .about-container { padding: 60px 22px; }
          .about-doctor-grid { grid-template-columns: 1fr; }
          .about-doctor-visual { min-height: 300px; }
          .about-treatment-grid { grid-template-columns: 1fr; }
          .about-feature-grid { grid-template-columns: 1fr; gap: 25px; }
          .about-clinic-inner { padding: 60px 22px; }
          .about-treatments { padding: 60px 20px; }
          .about-features { padding: 60px 22px; }
          .about-contact { padding: 60px 20px; }
        }

        @media(prefers-reduced-motion:reduce) {
          .about-page *, .about-page *::before, .about-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <main className="about-page">

        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-inner">
            <span className="about-tag">WELCOME TO OUR CLINIC</span>

            <h1>
              Healthy Skin,<br />
              <span>Beautiful You!</span>
            </h1>

            <p>
              Dr. Hemlata Skin Clinic
              <br />
              Skin • Hair • Nail Care ka Complete Solution Under One Roof.
              Advanced Treatments with Personalized Care.
            </p>

            <div className="about-hero-buttons">
              <a href="/contact" className="about-btn about-btn-gold">
                Book Appointment →
              </a>
              <a href="#about-doctor" className="about-btn about-btn-outline">
                Know Our Doctor
              </a>
            </div>
          </div>
        </section>

        {/* DOCTOR INTRODUCTION */}
        <section className="about-container" id="about-doctor">
          <div className="about-doctor-grid">

            <div className="about-doctor-visual">
              <div className="about-doctor-placeholder">
                <strong>Dr. Hemlata Yadav</strong>
                <span>SKIN • HAIR • NAIL CARE</span>
              </div>
            </div>

            <div className="about-doctor-content">
              <span className="about-section-label">
                MEET YOUR DOCTOR
              </span>

              <h2>Dr. Hemlata Yadav</h2>
              <h3>BAMS • CADC</h3>

              <div className="about-doctor-line"></div>

              <p>
                Welcome to Dr. Hemlata Skin Clinic, where skin,
                hair and nail care are approached with individual
                attention and personalized guidance.
              </p>

              <p>
                Dr. Hemlata Yadav focuses on understanding each
                patient's concerns and discussing suitable care
                options according to their needs.
              </p>

              <p>
                From everyday skin concerns to aesthetic treatment
                options, our aim is to help you make informed
                decisions about your skin and hair care journey.
              </p>

              <a href="/contact" className="about-btn about-btn-gold">
                Connect With Us →
              </a>
            </div>

          </div>
        </section>

        {/* ABOUT CLINIC */}
        <section className="about-clinic">
          <div className="about-clinic-inner">
            <span className="about-section-label">
              ABOUT OUR CLINIC
            </span>

            <h2>Care, Confidence & Healthy Skin</h2>

            <p>
              Dr. Hemlata Skin Clinic is dedicated to skin, hair
              and nail care. We bring different consultation and
              aesthetic treatment options together under one roof.
              Our approach focuses on understanding your concerns,
              providing personalized guidance and helping you
              explore suitable treatment options.
            </p>

            <div className="about-clinic-highlight">
              Healthy Skin, Happy You! 💖
            </div>
          </div>
        </section>

        {/* TREATMENTS */}
        <section className="about-treatments">
          <span className="about-section-label">
            OUR SERVICES
          </span>

          <h2>Complete Skin, Hair & Nail Care</h2>

          <p className="about-treatment-intro">
            Explore our range of skin and hair care consultations
            and aesthetic treatment options.
          </p>

          <div className="about-treatment-grid">
            {treatments.map((item, index) => (
              <div className="about-treatment-card" key={item.title}>
                <span className="about-treatment-icon">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WHY OUR CLINIC */}
        <section className="about-features">
          <span className="about-section-label">
            THE CLINIC EXPERIENCE
          </span>

          <h2>Your Care, Our Focus</h2>

          <div className="about-feature-grid">
            {features.map((item) => (
              <div className="about-feature" key={item[0]}>
                <span className="about-feature-number">{item[0]}</span>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="about-contact">
          <span className="about-section-label">
            YOUR SKIN CARE JOURNEY STARTS HERE
          </span>

          <h2>Healthy Skin, Happy You!</h2>

          <p>
            Connect with Dr. Hemlata Skin Clinic for
            skin, hair and nail care consultation.
          </p>

          <a className="about-phone" href="tel:+919518018198">
            +91 95180 18198
          </a>

          <a
            href="https://wa.me/919518018198"
            target="_blank"
            rel="noreferrer"
            className="about-btn about-btn-gold"
          >
            WhatsApp Us →
          </a>
        </section>

      </main>
    </>
  );
}
