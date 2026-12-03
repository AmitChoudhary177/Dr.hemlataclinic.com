
import React, { useState } from "react";

export default function AcneCare() {
  const [position, setPosition] = useState(50);

  const acneStages = [
    {
      number: "01",
      icon: "◉",
      title: "Pore Blockage",
      desc: "Dead skin cells and oil can block a hair follicle opening."
    },
    {
      number: "02",
      icon: "●",
      title: "Oil Build-up",
      desc: "Sebum collects inside the blocked follicle and a comedone may form."
    },
    {
      number: "03",
      icon: "✹",
      title: "Inflammation",
      desc: "Some acne lesions become inflamed, causing red or tender pimples."
    },
    {
      number: "04",
      icon: "✧",
      title: "Healing & Recovery",
      desc: "With suitable care, the inflammation may settle. Marks can take longer to fade."
    }
  ];

  const acneTypes = [
    ["01", "Whiteheads", "Small closed bumps that form when a pore becomes blocked."],
    ["02", "Blackheads", "Open clogged pores that appear dark at the surface."],
    ["03", "Papules", "Small red or inflamed bumps on the skin."],
    ["04", "Pustules", "Inflamed bumps that contain visible pus."],
    ["05", "Nodules", "Deeper, often painful lumps under the skin."],
    ["06", "Cysts", "Deep inflammatory acne lesions that may need medical assessment."]
  ];

  const careSteps = [
    ["01", "Consultation", "Discuss your skin concerns, history and current routine."],
    ["02", "Skin Assessment", "Understand acne type, severity and possible contributing factors."],
    ["03", "Care Plan", "Discuss suitable treatment and skin-care options."],
    ["04", "Follow-up", "Review progress and adjust the plan when needed."]
  ];

  return (
    <>
      <style>{`
        .acne-page {
          background: #fffdf9;
          color: #29231d;
          font-family: Arial, sans-serif;
          overflow: hidden;
        }
        .acne-page * { box-sizing: border-box; }

        .acne-wrap {
          max-width: 1160px;
          padding: 0 24px;
          margin: auto;
        }

        .acne-hero {
          background: linear-gradient(120deg, #201812, #453323);
          color: white;
          padding: 75px 0;
          position: relative;
          isolation: isolate;
        }

        .acne-hero:after {
          content: "";
          position: absolute;
          width: 380px;
          height: 380px;
          border: 1px solid #d8b77f30;
          border-radius: 50%;
          right: -100px;
          top: -180px;
          box-shadow: 0 0 0 35px #d8b77f0b,
                      0 0 0 70px #d8b77f08;
          z-index: -1;
        }

        .acne-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: center;
          gap: 45px;
        }

        .acne-eyebrow {
          color: #d8b77f;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 3px;
        }

        .acne-hero h1 {
          font-family: Georgia, serif;
          font-weight: 500;
          font-size: clamp(38px, 5vw, 57px);
          line-height: 1.12;
          margin: 20px 0;
        }

        .acne-hero h1 span { color: #d8b77f; }

        .acne-hero p {
          color: #e0d5c8;
          max-width: 540px;
          line-height: 1.9;
          font-size: 14px;
        }

        .acne-actions {
          display: flex;
          gap: 13px;
          flex-wrap: wrap;
          margin-top: 28px;
        }

        .acne-btn {
          display: inline-block;
          padding: 14px 22px;
          border-radius: 4px;
          text-decoration: none;
          background: #d8b77f;
          color: #241b13;
          font-size: 13px;
          font-weight: bold;
          transition: .3s;
        }

        .acne-btn:hover {
          transform: translateY(-4px);
          background: white;
        }

        .acne-btn-outline {
          color: white;
          background: transparent;
          border: 1px solid #d8b77f;
        }

        .acne-hero-visual {
          min-height: 290px;
          display: grid;
          place-items: center;
          position: relative;
        }

        .acne-orbit {
          width: 245px;
          height: 245px;
          border: 1px solid #d8b77f65;
          border-radius: 50%;
          display: grid;
          place-items: center;
          animation: acneRotate 18s linear infinite;
          position: relative;
        }

        .acne-orbit:before, .acne-orbit:after {
          content: "";
          position: absolute;
          width: 13px;
          height: 13px;
          background: #d8b77f;
          border-radius: 50%;
          top: 30px;
          left: 28px;
          box-shadow: 0 0 20px #d8b77f;
        }

        .acne-orbit:after {
          top: auto;
          left: auto;
          right: 25px;
          bottom: 35px;
          width: 9px;
          height: 9px;
        }

        .acne-orbit-inner {
          width: 175px;
          height: 175px;
          border-radius: 50%;
          background: radial-gradient(circle, #765638, #302218);
          display: grid;
          place-items: center;
          font-size: 75px;
          box-shadow: 0 0 50px #d8b77f24;
          animation: acnePulse 3s ease-in-out infinite;
        }

        .acne-orbit-inner span {
          animation: acneRotate 18s linear infinite reverse;
        }

        .acne-section {
          padding: 75px 0;
        }

        .acne-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 42px;
        }

        .acne-heading span {
          color: #a77d45;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 3px;
        }

        .acne-heading h2 {
          font-family: Georgia, serif;
          font-weight: 500;
          font-size: clamp(28px, 4vw, 39px);
          margin: 13px 0;
        }

        .acne-heading p {
          color: #777067;
          font-size: 14px;
          line-height: 1.8;
        }

        .acne-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 35px;
          align-items: center;
        }

        .acne-intro-card {
          background: #f5eee4;
          border-radius: 12px;
          padding: 32px;
        }

        .acne-intro-card h3 {
          font-family: Georgia, serif;
          font-size: 25px;
          font-weight: 500;
          margin-bottom: 15px;
        }

        .acne-intro-card p {
          color: #71675d;
          line-height: 1.9;
          font-size: 14px;
        }

        .acne-fact {
          display: flex;
          gap: 13px;
          align-items: flex-start;
          margin-top: 18px;
        }

        .acne-fact b {
          color: #a77d45;
          font-size: 19px;
        }

        .acne-fact span {
          color: #665c51;
          font-size: 13px;
          line-height: 1.7;
        }

        .acne-cycle {
          background: #211a14;
          color: white;
          padding: 75px 0;
        }

        .acne-cycle .acne-heading h2 { color: white; }
        .acne-cycle .acne-heading p { color: #d1c4b4; }

        .acne-cycle-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          position: relative;
        }

        .acne-stage {
          padding: 25px 20px;
          border: 1px solid #675039;
          border-radius: 10px;
          background: #2b2119;
          text-align: center;
          position: relative;
          animation: acneStage 4s ease-in-out infinite;
        }

        .acne-stage:nth-child(2) { animation-delay: .5s; }
        .acne-stage:nth-child(3) { animation-delay: 1s; }
        .acne-stage:nth-child(4) { animation-delay: 1.5s; }

        .acne-stage-icon {
          height: 75px;
          width: 75px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          margin: 0 auto 17px;
          background: #4a3827;
          color: #e0bd83;
          font-size: 32px;
          border: 1px solid #c5a16a70;
        }

        .acne-stage small {
          color: #d8b77f;
          letter-spacing: 2px;
        }

        .acne-stage h3 {
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: 500;
          margin: 12px 0;
        }

        .acne-stage p {
          color: #d0c2b0;
          font-size: 12px;
          line-height: 1.8;
        }

        .acne-note {
          text-align: center;
          color: #d0c2b0;
          font-size: 12px;
          line-height: 1.8;
          margin-top: 28px;
        }

        .acne-types-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .acne-type {
          padding: 24px;
          background: white;
          border: 1px solid #eee4d6;
          border-radius: 9px;
          transition: .3s;
        }

        .acne-type:hover {
          transform: translateY(-7px);
          border-color: #c7a36e;
          box-shadow: 0 12px 30px #6b4b2415;
        }

        .acne-type small {
          color: #b28b53;
          letter-spacing: 2px;
        }

        .acne-type h3 {
          font-family: Georgia, serif;
          font-size: 20px;
          font-weight: 500;
          margin: 12px 0;
        }

        .acne-type p {
          color: #777067;
          font-size: 13px;
          line-height: 1.8;
        }

        .acne-care {
          background: #f5eee4;
        }

        .acne-care-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .acne-care-step {
          padding: 24px;
          background: #fffdf9;
          border-radius: 9px;
          border-top: 3px solid #c6a16b;
        }

        .acne-care-step b {
          font-family: Georgia, serif;
          font-size: 28px;
          color: #b28b53;
        }

        .acne-care-step h3 {
          font-size: 15px;
          margin: 13px 0 9px;
        }

        .acne-care-step p {
          color: #777067;
          font-size: 12px;
          line-height: 1.8;
        }

        .acne-before-after {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .acne-photo-card {
          border: 1px solid #eadfce;
          border-radius: 10px;
          overflow: hidden;
          background: white;
        }

        .acne-photo-card img {
          width: 100%;
          height: 280px;
          object-fit: cover;
          display: block;
          background: #eee4d6;
        }

        .acne-photo-card h3 {
          padding: 16px;
          font-size: 14px;
        }

        .acne-photo-card span {
          color: #a77d45;
          font-size: 11px;
          letter-spacing: 2px;
          margin-right: 8px;
        }

        .acne-photo-note {
          color: #777067;
          font-size: 12px;
          text-align: center;
          line-height: 1.8;
          margin-top: 20px;
        }

        .acne-review-section {
          background: #211a14;
          color: white;
        }

        .acne-review-section .acne-heading h2 { color: white; }
        .acne-review-section .acne-heading p { color: #d0c2b0; }

        .acne-review-card {
          max-width: 700px;
          margin: auto;
          text-align: center;
          padding: 32px;
          border: 1px solid #675039;
          border-radius: 10px;
          background: #2b2119;
        }

        .acne-review-card .review-stars {
          color: #d8b77f;
          letter-spacing: 5px;
          font-size: 22px;
        }

        .acne-review-card h3 {
          font-family: Georgia, serif;
          font-size: 23px;
          font-weight: 500;
          margin: 15px 0;
        }

        .acne-review-card p {
          color: #d0c2b0;
          font-size: 13px;
          line-height: 1.8;
        }

        .acne-cta {
          padding: 65px 20px;
          text-align: center;
          background: #f2e9dc;
        }

        .acne-cta h2 {
          font-family: Georgia, serif;
          font-size: clamp(27px, 4vw, 38px);
          font-weight: 500;
          margin: 12px 0;
        }

        .acne-cta p {
          color: #71675d;
          line-height: 1.8;
          font-size: 14px;
        }

        .acne-cta .acne-actions { justify-content: center; }

        @keyframes acneRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes acnePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }

        @keyframes acneStage {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @media(max-width: 850px) {
          .acne-cycle-grid, .acne-care-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .acne-types-grid { grid-template-columns: repeat(2, 1fr); }
          .acne-hero-grid { gap: 20px; }
        }

        @media(max-width: 600px) {
          .acne-wrap { padding: 0 18px; }
          .acne-hero { padding: 50px 0; }
          .acne-hero-grid, .acne-intro { grid-template-columns: 1fr; }
          .acne-hero-copy { text-align: center; }
          .acne-hero p { margin: auto; }
          .acne-actions { justify-content: center; }
          .acne-hero-visual { min-height: 230px; }
          .acne-orbit { width: 200px; height: 200px; }
          .acne-orbit-inner { width: 145px; height: 145px; }
          .acne-section, .acne-cycle { padding: 55px 0; }
          .acne-cycle-grid, .acne-care-grid, .acne-types-grid {
            grid-template-columns: 1fr 1fr;
            gap: 11px;
          }
          .acne-stage { padding: 19px 12px; }
          .acne-stage p { font-size: 11px; }
          .acne-before-after { grid-template-columns: 1fr; }
          .acne-photo-card img { height: 250px; }
        }

        @media(prefers-reduced-motion: reduce) {
          .acne-page *, .acne-page *:before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <main className="acne-page">

        <section className="acne-hero">
          <div className="acne-wrap acne-hero-grid">
            <div className="acne-hero-copy">
              <span className="acne-eyebrow">DR. HEMLATA YADAV SKIN & HAIR CLINIC</span>
              <h1>Clearer-Looking Skin.<br /><span>Confident You.</span></h1>
              <p>
                Acne and pimples can affect people in different ways.
                Understand your skin concerns and explore personalized
                care options with a clinic consultation.
              </p>
              <div className="acne-actions">
                <a className="acne-btn" href="https://wa.me/919518018198">
                  Book Consultation
                </a>
                <a className="acne-btn acne-btn-outline" href="tel:+919518018198">
                  Call Clinic
                </a>
              </div>
            </div>

            <div className="acne-hero-visual">
              <div className="acne-orbit">
                <div className="acne-orbit-inner"><span>✧</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="acne-section">
          <div className="acne-wrap">
            <div className="acne-heading">
              <span>UNDERSTANDING ACNE</span>
              <h2>What Is Acne?</h2>
              <p>
                Acne is a common skin condition that develops when hair
                follicles become clogged with oil and dead skin cells.
                It can appear as blackheads, whiteheads, pimples or deeper
                inflamed bumps.
              </p>
            </div>

            <div className="acne-intro">
              <div className="acne-intro-card">
                <h3>Why Can Acne Happen?</h3>
                <p>
                  Acne can be influenced by several factors. These may
                  include excess oil production, blocked follicles,
                  inflammation, hormones and genetics.
                </p>
                <div className="acne-fact">
                  <b>✦</b><span>Hormonal changes can influence oil production.</span>
                </div>
                <div className="acne-fact">
                  <b>✦</b><span>Some skin and hair products may contribute to clogged pores.</span>
                </div>
                <div className="acne-fact">
                  <b>✦</b><span>Stress may worsen acne for some people.</span>
                </div>
              </div>

              <div className="acne-intro-card">
                <h3>Acne Is Treatable</h3>
                <p>
                  The right approach depends on the type and severity of
                  acne, skin sensitivity and medical history. A consultation
                  can help identify suitable treatment options.
                </p>
                <div className="acne-fact">
                  <b>✦</b><span>Avoid squeezing or picking pimples.</span>
                </div>
                <div className="acne-fact">
                  <b>✦</b><span>Use gentle skin care and sun protection.</span>
                </div>
                <div className="acne-fact">
                  <b>✦</b><span>Seek professional advice for painful or scarring acne.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="acne-cycle">
          <div className="acne-wrap">
            <div className="acne-heading">
              <span>EDUCATIONAL ANIMATION</span>
              <h2>Understand The Acne Cycle</h2>
              <p>
                See how a clogged follicle can develop into an inflamed
                acne lesion. This is a simplified explanation, not a
                sequence that every pimple follows.
              </p>
            </div>

            <div className="acne-cycle-grid">
              {acneStages.map((stage) => (
                <div className="acne-stage" key={stage.number}>
                  <div className="acne-stage-icon">{stage.icon}</div>
                  <small>STAGE {stage.number}</small>
                  <h3>{stage.title}</h3>
                  <p>{stage.desc}</p>
                </div>
              ))}
            </div>

            <p className="acne-note">
              Acne lesions can develop differently. Deep, painful or
              scarring acne should be assessed by a qualified clinician.
            </p>
          </div>
        </section>

        <section className="acne-section">
          <div className="acne-wrap">
            <div className="acne-heading">
              <span>KNOW YOUR SKIN</span>
              <h2>Different Types of Acne</h2>
              <p>
                Identifying the type of acne can help guide a suitable
                care plan.
              </p>
            </div>

            <div className="acne-types-grid">
              {acneTypes.map((type) => (
                <div className="acne-type" key={type[0]}>
                  <small>TYPE {type[0]}</small>
                  <h3>{type[1]}</h3>
                  <p>{type[2]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="acne-section acne-care">
          <div className="acne-wrap">
            <div className="acne-heading">
              <span>YOUR CARE JOURNEY</span>
              <h2>How We Approach Acne Care</h2>
              <p>
                A thoughtful consultation process helps understand your
                concerns and discuss appropriate options.
              </p>
            </div>

            <div className="acne-care-grid">
              {careSteps.map((step) => (
                <div className="acne-care-step" key={step[0]}>
                  <b>{step[0]}</b>
                  <h3>{step[1]}</h3>
                  <p>{step[2]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="acne-section">
          <div className="acne-wrap">
            <div className="acne-heading">
              <span>REAL PATIENT JOURNEY</span>
              <h2>Before & After</h2>
              <p>
                Patient progress can vary. Results depend on the individual,
                acne type, treatment plan and follow-up care.
              </p>
            </div>

            <div className="acne-before-after">
              <div className="acne-photo-card">
                <img
                  src="/acne-before.jpg"
                  alt="Patient acne condition before treatment"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <h3><span>BEFORE</span> Patient photograph</h3>
              </div>

              <div className="acne-photo-card">
                <img
                  src="/acne-after.jpg"
                  alt="Patient skin after acne care"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <h3><span>AFTER</span> Patient photograph</h3>
              </div>
            </div>

            <p className="acne-photo-note">
              Add genuine before-and-after photos only with written patient
              consent. Use comparable lighting and angles. Do not promise
              that every patient will achieve the same result.
            </p>
          </div>
        </section>

        <section className="acne-section acne-review-section">
          <div className="acne-wrap">
            <div className="acne-heading">
              <span>PATIENT EXPERIENCES</span>
              <h2>Patient Reviews</h2>
              <p>
                We value every patient's experience and feedback.
              </p>
            </div>

            <div className="acne-review-card">
              <div className="review-stars">★★★★★</div>
              <h3>Your Experience Matters</h3>
              <p>
                This section is ready for genuine patient feedback.
                Add verified reviews shared with permission, along with
                the reviewer's approved display name.
              </p>
              <p style={{ marginTop: 15, color: "#d8b77f" }}>
                Verified patient reviews coming soon
              </p>
            </div>
          </div>
        </section>

        <section className="acne-cta">
          <div className="acne-wrap">
            <span className="acne-eyebrow">DR. HEMLATA YADAV SKIN & HAIR CLINIC</span>
            <h2>Ready to Discuss Your Skin Concerns?</h2>
            <p>
              Contact the clinic to enquire about an acne care consultation.
            </p>
            <div className="acne-actions">
              <a className="acne-btn" href="https://wa.me/919518018198">
                WhatsApp: Book Consultation
              </a>
              <a className="acne-btn" href="tel:+919518018198">
                Call +91 95180 18198
              </a>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
