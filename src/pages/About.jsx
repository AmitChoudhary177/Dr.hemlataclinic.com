
import React from "react";

export default function About() {
  const treatments = [
    ["✨", "Acne & Pimple Care", "Personalized care for acne, pimples and acne marks."],
    ["🌸", "Pigmentation Care", "Treatment options for dark spots and uneven skin tone."],
    ["💆‍♀️", "Hair Fall Treatment", "Consultation and care for hair fall concerns."],
    ["💎", "Laser Treatments", "Laser treatment options based on individual needs."],
    ["🧖‍♀️", "Chemical Peels", "Skin care options for texture and appearance."],
    ["🌿", "PRP Treatment", "Personalized consultation for suitable PRP options."],
    ["💅", "Nail Care", "Care and consultation for nail health concerns."],
    ["💖", "Anti-Aging Care", "Skin care options for fine lines and ageing concerns."]
  ];

  const features = [
    ["01", "Personalized Attention", "Care and consultation based on individual needs."],
    ["02", "Skin & Hair Focus", "A range of skin, hair and nail care services."],
    ["03", "Treatment Guidance", "Understand suitable options before starting treatment."]
  ];

  return (
    <>
      <style>{`
        .about-page {
          background: #fffdf9;
          color: #28221b;
          font-family: Arial, sans-serif;
          overflow: hidden;
        }

        .about-page * { box-sizing: border-box; }

        .about-wrap {
          max-width: 1160px;
          margin: auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        .about-hero {
          background: #211a14;
          color: white;
          padding: 65px 0;
          position: relative;
          overflow: hidden;
        }

        .about-hero:before {
          content: "";
          position: absolute;
          width: 380px;
          height: 380px;
          border: 1px solid rgba(218,180,120,.18);
          border-radius: 50%;
          right: -100px;
          top: -190px;
          box-shadow: 0 0 0 35px rgba(218,180,120,.035),
                      0 0 0 70px rgba(218,180,120,.025);
        }

        .about-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 55px;
          position: relative;
          z-index: 1;
        }

        .about-eyebrow {
          color: #d6b47d;
          font-size: 11px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .about-hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(38px, 5vw, 58px);
          line-height: 1.12;
          margin: 20px 0;
          font-weight: 500;
        }

        .about-hero h1 span { color: #d8b77f; }

        .about-hero p {
          color: #ddd1c2;
          line-height: 1.9;
          font-size: 14px;
          max-width: 490px;
        }

        .about-buttons {
          display: flex;
          gap: 13px;
          flex-wrap: wrap;
          margin-top: 27px;
        }

        .about-btn {
          padding: 13px 22px;
          background: #d5b27a;
          color: #211a14;
          text-decoration: none;
          border-radius: 4px;
          font-size: 13px;
          font-weight: bold;
          transition: .3s;
        }

        .about-btn:hover {
          background: white;
          transform: translateY(-4px);
        }

        .about-btn-outline {
          background: transparent;
          border: 1px solid #c9a66e;
          color: white;
        }

        .about-photo-frame {
          position: relative;
          max-width: 390px;
          margin: auto;
          padding: 12px;
          border: 1px solid rgba(215,180,125,.65);
          border-radius: 190px 190px 12px 12px;
          animation: aboutFloat 5s ease-in-out infinite;
        }

        .about-photo {
          width: 100%;
          height: 390px;
          display: block;
          object-fit: cover;
          object-position: center top;
          border-radius: 180px 180px 8px 8px;
          background: #514333;
        }

        .about-photo-label {
          position: absolute;
          bottom: 25px;
          left: -20px;
          background: #fffaf1;
          color: #32271c;
          padding: 14px 19px;
          border-left: 3px solid #c59d61;
          box-shadow: 0 8px 25px #0003;
          font-size: 12px;
          line-height: 1.6;
        }

        .about-photo-label strong {
          display: block;
          font-family: Georgia, serif;
          font-size: 15px;
        }

        .about-intro {
          padding-top: 75px;
          padding-bottom: 70px;
        }

        .about-section-title {
          text-align: center;
          margin-bottom: 38px;
        }

        .about-section-title span {
          color: #aa8149;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 3px;
        }

        .about-section-title h2 {
          font-family: Georgia, serif;
          font-size: clamp(27px, 4vw, 38px);
          font-weight: 500;
          margin: 12px 0;
        }

        .about-section-title p {
          color: #777067;
          font-size: 14px;
          line-height: 1.8;
          max-width: 650px;
          margin: auto;
        }

        .about-doctor-card {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 35px;
          align-items: center;
          background: #f7f1e8;
          padding: 35px;
          border-radius: 12px;
        }

        .about-doctor-mark {
          background: #30251c;
          color: #d8b77f;
          min-height: 210px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          border-radius: 8px;
          text-align: center;
        }

        .about-doctor-mark span { font-size: 45px; }

        .about-doctor-mark strong {
          font-family: Georgia, serif;
          font-size: 20px;
          margin-top: 12px;
        }

        .about-doctor-mark small {
          color: #e5d7c4;
          margin-top: 7px;
        }

        .about-doctor-info h3 {
          font-family: Georgia, serif;
          font-size: 27px;
          font-weight: 500;
          margin: 10px 0;
        }

        .about-doctor-info p {
          color: #70675d;
          font-size: 14px;
          line-height: 1.9;
        }

        .about-qualification {
          display: inline-block;
          margin: 7px 0 13px;
          padding: 8px 13px;
          background: white;
          color: #9a713b;
          border: 1px solid #e7d8c0;
          border-radius: 4px;
          font-size: 12px;
          font-weight: bold;
        }

        .about-clinic {
          background: #211a14;
          color: white;
          padding: 65px 0;
        }

        .about-clinic .about-section-title h2 { color: white; }
        .about-clinic .about-section-title p { color: #d0c2b0; }

        .about-features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .about-feature {
          padding: 25px;
          border: 1px solid #574431;
          border-radius: 9px;
          transition: .3s;
        }

        .about-feature:hover {
          transform: translateY(-7px);
          background: #30251c;
          border-color: #d4ae72;
        }

        .about-feature span {
          color: #d8b77f;
          font-family: Georgia, serif;
          font-size: 27px;
        }

        .about-feature h3 {
          font-size: 16px;
          margin: 15px 0 9px;
        }

        .about-feature p {
          color: #d0c2b0;
          font-size: 13px;
          line-height: 1.8;
        }

        .about-treatments {
          padding-top: 75px;
          padding-bottom: 75px;
        }

        .about-treatment-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 17px;
        }

        .about-treatment {
          background: white;
          border: 1px solid #eee4d6;
          padding: 23px 19px;
          border-radius: 9px;
          transition: .3s;
        }

        .about-treatment:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 28px #6b4b2418;
          border-color: #c6a16b;
        }

        .about-treatment-icon {
          font-size: 27px;
          margin-bottom: 15px;
        }

        .about-treatment h3 {
          font-size: 15px;
          margin-bottom: 9px;
        }

        .about-treatment p {
          font-size: 12px;
          color: #777067;
          line-height: 1.8;
        }

        .about-contact {
          padding: 55px 20px;
          background: #f3eadc;
          text-align: center;
        }

        .about-contact h2 {
          font-family: Georgia, serif;
          font-size: clamp(26px, 4vw, 37px);
          font-weight: 500;
          margin-bottom: 12px;
        }

        .about-contact p {
          color: #71675b;
          line-height: 1.8;
          font-size: 14px;
        }

        .about-contact-buttons {
          display: flex;
          justify-content: center;
          gap: 13px;
          flex-wrap: wrap;
          margin-top: 23px;
        }

        .about-reveal {
          animation: aboutReveal .9s ease both;
        }

        @keyframes aboutReveal {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes aboutFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @media(max-width: 850px) {
          .about-hero-grid { gap: 30px; }
          .about-photo { height: 320px; }
          .about-treatment-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media(max-width: 600px) {
          .about-wrap { padding-left: 18px; padding-right: 18px; }
          .about-hero { padding: 48px 0; }
          .about-hero-grid { grid-template-columns: 1fr; }
          .about-hero-copy { text-align: center; }
          .about-hero p { margin: auto; }
          .about-buttons { justify-content: center; }
          .about-photo-frame { max-width: 280px; margin-top: 15px; }
          .about-photo { height: 285px; }
          .about-photo-label { left: -10px; }
          .about-intro, .about-treatments { padding-top: 55px; padding-bottom: 55px; }
          .about-doctor-card { grid-template-columns: 1fr; padding: 20px; }
          .about-features { grid-template-columns: 1fr; }
          .about-treatment-grid { grid-template-columns: 1fr 1fr; gap: 11px; }
          .about-treatment { padding: 17px 13px; }
          .about-treatment h3 { font-size: 13px; }
          .about-treatment p { font-size: 11px; }
        }

        @media(prefers-reduced-motion: reduce) {
          .about-page *, .about-page *:before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <main className="about-page">
        <section className="about-hero">
          <div className="about-wrap about-hero-grid">
            <div className="about-hero-copy about-reveal">
              <span className="about-eyebrow">DR. HEMLATA YADAV SKIN & HAIR CLINIC</span>
              <h1>Healthy Skin.<br /><span>Beautiful You.</span></h1>
              <p>
                Skin, Hair & Nail Care ka Complete Solution Under One Roof.
                Personalized consultation and treatment options with attention
                to your individual needs.
              </p>
              <div className="about-buttons">
                <a className="about-btn" href="https://wa.me/919518018198">
                  Book Consultation
                </a>
                <a className="about-btn about-btn-outline" href="tel:+919518018198">
                  Call Clinic
                </a>
              </div>
            </div>

            <div className="about-photo-frame">
              <img
                className="about-photo"
                src="/doctor-photo.png"
                alt="Dr. Hemlata Yadav"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="about-photo-label">
                <strong>Dr. Hemlata Yadav</strong>
                Skin & Hair Care
              </div>
            </div>
          </div>
        </section>

        <section className="about-intro about-wrap">
          <div className="about-section-title">
            <span>MEET YOUR DOCTOR</span>
            <h2>About Dr. Hemlata Yadav</h2>
            <p>
              A welcoming clinic experience focused on understanding your
              skin, hair and nail care concerns.
            </p>
          </div>

          <div className="about-doctor-card about-reveal">
            <div className="about-doctor-mark">
              <span>✧</span>
              <strong>Dr. Hemlata Yadav</strong>
              <small>Skin & Hair Care Clinic</small>
            </div>
            <div className="about-doctor-info">
              <span className="about-eyebrow">YOUR CARE, OUR PRIORITY</span>
              <h3>Personalized Care With Attention</h3>
              <span className="about-qualification">BAMS • CADC</span>
              <p>
                Dr. Hemlata Yadav welcomes patients with skin, hair and nail
                care concerns. The clinic focuses on understanding individual
                concerns, discussing suitable treatment options and guiding
                patients through their consultation journey.
              </p>
              <p>
                Every person is different. A consultation helps identify
                appropriate care options according to individual needs.
              </p>
            </div>
          </div>
        </section>

        <section className="about-clinic">
          <div className="about-wrap">
            <div className="about-section-title">
              <span>OUR CLINIC</span>
              <h2>Care Under One Roof</h2>
              <p>
                Dr. Hemlata Skin Clinic offers a range of skin, hair and nail
                care consultation and treatment options.
              </p>
            </div>

            <div className="about-features">
              {features.map((item) => (
                <div className="about-feature" key={item[0]}>
                  <span>{item[0]}</span>
                  <h3>{item[1]}</h3>
                  <p>{item[2]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-treatments about-wrap">
          <div className="about-section-title">
            <span>OUR TREATMENT OPTIONS</span>
            <h2>Skin, Hair & Nail Care</h2>
            <p>
              Explore the services available at the clinic. Suitable options
              can be discussed during consultation.
            </p>
          </div>

          <div className="about-treatment-grid">
            {treatments.map((item) => (
              <div className="about-treatment" key={item[1]}>
                <div className="about-treatment-icon">{item[0]}</div>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-contact">
          <div className="about-wrap">
            <span className="about-eyebrow">WE ARE HERE TO HELP</span>
            <h2>Healthy Skin, Happy You!</h2>
            <p>
              Have a skin or hair care concern? Contact the clinic to enquire
              about a consultation.
            </p>
            <div className="about-contact-buttons">
              <a className="about-btn" href="tel:+919518018198">
                Call: +91 95180 18198
              </a>
              <a className="about-btn" href="https://wa.me/919518018198">
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
