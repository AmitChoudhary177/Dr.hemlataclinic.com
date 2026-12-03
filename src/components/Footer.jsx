
import React from "react";

export default function Footer() {
  const services = [
    ["Acne & Pimple Care", "/services/acne-care"],
    ["Pigmentation Care", "/services/pigmentation-care"],
    ["Hair Fall Treatment", "/services/hair-fall"],
    ["Laser Treatments", "/services/laser-treatments"],
    ["Chemical Peels", "/services/chemical-peels"],
    ["PRP & Anti-Aging", "/services/prp-anti-aging"]
  ];

  const links = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Our Services", "/services"],
    ["Blog", "/blog"],
    ["Portfolio", "/portfolio"],
    ["Machine & Technology", "/machine-technology"],
    ["Contact Us", "/contact"]
  ];

  return (
    <>
      <style>{`
        .clinic-footer, .clinic-footer * { box-sizing: border-box; }
        .clinic-footer {
          background: #111; color: #ddd;
          font-family: Arial,sans-serif;
          border-top: 2px solid #b99550;
        }
        .footer-main {
          max-width: 1250px; margin: auto; padding: 65px 25px 45px;
          display: grid; grid-template-columns: 1.35fr 1fr 1fr 1.25fr;
          gap: 38px;
        }
        .footer-logo {
          width: 72px; height: 72px; object-fit: contain;
          background: white; border-radius: 50%; padding: 4px;
          border: 1px solid #c9a45c; margin-bottom: 15px;
        }
        .footer-heading {
          color: #d8b66e; font-size: 17px; margin-bottom: 20px;
          position: relative; padding-bottom: 12px;
        }
        .footer-heading:after {
          content: ""; position: absolute; bottom: 0; left: 0;
          width: 42px; height: 2px; background: #c5a15b;
        }
        .footer-description { color: #aaa; line-height: 1.8; font-size: 13px; }
        .footer-list { list-style: none; padding: 0; margin: 0; }
        .footer-list li { margin: 0 0 12px; }
        .footer-list a {
          color: #bbb; text-decoration: none; font-size: 13px;
          transition: .25s; display: inline-block;
        }
        .footer-list a:hover { color: #d8b66e; transform: translateX(5px); }
        .footer-contact { color: #bbb; font-size: 13px; line-height: 2; }
        .footer-contact a { color: #d8b66e; text-decoration: none; }
        .newsletter-form { display: flex; margin-top: 16px; }
        .newsletter-form input {
          width: 100%; min-width: 0; padding: 13px;
          background: #202020; color: white; border: 1px solid #494033;
          border-radius: 6px 0 0 6px; outline: none;
        }
        .newsletter-form button {
          border: 0; background: #c5a15b; color: #111;
          font-weight: 700; padding: 0 14px; cursor: pointer;
          border-radius: 0 6px 6px 0;
        }
        .newsletter-form button:hover { background: #e5c783; }
        .footer-socials { display: flex; gap: 10px; margin-top: 22px; }
        .footer-socials a {
          width: 37px; height: 37px; display: grid; place-items: center;
          border: 1px solid #806b43; border-radius: 50%;
          color: #d8b66e; text-decoration: none; font-weight: bold;
          font-size: 13px; transition: .3s;
        }
        .footer-socials a:hover {
          background: #c5a15b; color: #111; transform: translateY(-5px);
        }
        .footer-bottom {
          border-top: 1px solid #393126; padding: 20px 25px;
          text-align: center; color: #888; font-size: 12px;
        }
        .footer-bottom span { color: #d8b66e; }
        @media(max-width: 900px) {
          .footer-main { grid-template-columns: 1fr 1fr; }
        }
        @media(max-width: 550px) {
          .footer-main { grid-template-columns: 1fr; padding: 45px 22px; gap: 30px; }
        }
      `}</style>

      <footer className="clinic-footer">
        <div className="footer-main">

          <div>
            <img
              src="/download%20(1).jpg"
              alt="Dr. Hemlata Skin Clinic Logo"
              className="footer-logo"
            />
            <h3 className="footer-heading">Dr. Hemlata Skin Clinic</h3>
            <p className="footer-description">
              Your care matters. Explore skin, hair and nail care services
              with a focus on personalised consultation and treatment plans.
              Healthy Skin, Happy You!
            </p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/dr._hemlata_yadav/"
                 target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
              <a href="https://www.facebook.com/"
                 target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
              <a href="https://www.youtube.com/"
                 target="_blank" rel="noreferrer" aria-label="YouTube">▶</a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-list">
              {links.map(([name, url]) => (
                <li key={name}><a href={url}>{name}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Our Services</h3>
            <ul className="footer-list">
              {services.map(([name, url]) => (
                <li key={name}><a href={url}>{name}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Newsletter</h3>
            <p className="footer-description">
              Get clinic updates, skincare tips and news in your inbox.
            </p>
            <form className="newsletter-form" onSubmit={(e) => {
              e.preventDefault();
              alert("Newsletter form abhi email service se connect nahi hai.");
            }}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Join</button>
            </form>

            <h3 className="footer-heading" style={{marginTop: 28}}>
              Contact Us
            </h3>
            <div className="footer-contact">
              <div>Ateli Mandi, Haryana 123021</div>
              <div><a href="tel:+919518018198">+91 95180 18198</a></div>
              <div><a href="https://wa.me/919518018198"
                target="_blank" rel="noreferrer">WhatsApp Us</a></div>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} <span>Dr. Hemlata Skin Clinic</span>.
          All Rights Reserved.
        </div>
      </footer>
    </>
  );
}
