
import React from "react";

export default function Footer() {
  const quickLinks = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Our Services", "/services"],
    ["Blog", "/blog"],
    ["Portfolio", "/portfolio"],
    ["Machine & Technology", "/machine-technology"],
    ["Contact Us", "/contact"]
  ];

  const services = [
    ["Acne & Pimple Care", "/services/acne-care"],
    ["Pigmentation Care", "/services/pigmentation"],
    ["Hair Fall Care", "/services/hair-fall"],
    ["Chemical Peels", "/services/chemical-peels"],
    ["Laser Treatments", "/services/laser-treatments"],
    ["Nail Care", "/services/nail-care"]
  ];

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/dr._hemlata_yadav/",
      className: "instagram",
      icon: <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/></svg>
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/",
      className: "facebook",
      icon: <svg viewBox="0 0 24 24"><path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5C17.3 1.3 16.2 1.2 15 1.2c-3.3 0-5 2-5 5.3V9H7v4h3v8z" fill="currentColor" stroke="none"/></svg>
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/",
      className: "linkedin",
      icon: <svg viewBox="0 0 24 24"><path d="M5 9v11M5 4.5v.1M10 20v-6.5c0-2 1.2-3.5 3.3-3.5s3.2 1.5 3.2 3.5V20"/><circle cx="5" cy="4.5" r="1" fill="currentColor" stroke="none"/></svg>
    },
    {
      name: "Telegram",
      url: "https://t.me/YourTelegramUsername",
      className: "telegram",
      icon: <svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-8-8-4z"/><path d="M22 2 11 14"/></svg>
    }
  ];

  const handleNewsletter = (e) => {
    e.preventDefault();
    alert("Newsletter signup abhi email service se connect nahi hai.");
  };

  return (
    <>
      <style>{`
        .clinic-footer,
        .clinic-footer * {
          box-sizing: border-box;
        }

        .clinic-footer {
          background: #090909;
          color: #ddd;
          font-family: Arial, sans-serif;
          border-top: 2px solid #c49a4a;
        }

        .footer-main {
          max-width: 1400px;
          margin: auto;
          padding: 75px 35px 55px;
          display: grid;
          grid-template-columns: 1.35fr 1fr 1fr 1.25fr;
          gap: 45px;
        }

        .footer-logo {
          width: 115px;
          height: 85px;
          object-fit: contain;
          display: block;
          margin-bottom: 18px;
        }

        .footer-brand-name {
          color: #e5c16e;
          font-family: 'Cormorant Garamond', serif;
          font-size: 27px;
          margin-bottom: 12px;
        }

        .footer-heading {
          color: #e5c16e;
          font-family: 'Cormorant Garamond', serif;
          font-size: 23px;
          margin-bottom: 25px;
          position: relative;
          padding-bottom: 12px;
        }

        .footer-heading:after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 45px;
          height: 2px;
          background: #c49a4a;
        }

        .footer-description {
          color: #aaa;
          line-height: 1.9;
          font-size: 13px;
          margin-bottom: 20px;
        }

        .footer-contact {
          color: #aaa;
          font-size: 13px;
          line-height: 2.2;
        }

        .footer-contact a {
          color: #d6b66f;
          text-decoration: none;
        }

        .footer-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-list li {
          margin-bottom: 15px;
        }

        .footer-list a {
          color: #aaa;
          text-decoration: none;
          font-size: 13px;
          transition: .3s;
          display: inline-block;
        }

        .footer-list a:hover {
          color: #e5c16e;
          transform: translateX(5px);
        }

        /* SOCIAL LINKS */

        .footer-social-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
        }

        .footer-social-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 10px;
          background: #151515;
          border: 1px solid #302719;
          border-radius: 6px;
          color: #ddd;
          text-decoration: none;
          font-size: 12px;
          transition: .3s;
        }

        .footer-social-link svg {
          width: 20px;
          height: 20px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
          flex-shrink: 0;
        }

        .footer-social-link.instagram svg {
          color: #e4408d;
        }

        .footer-social-link.facebook svg {
          color: #1877f2;
        }

        .footer-social-link.linkedin svg {
          color: #0a9eea;
        }

        .footer-social-link.telegram svg {
          color: #27a9e0;
        }

        .footer-social-link:hover {
          transform: translateY(-4px);
          border-color: #c49a4a;
          background: #201b12;
        }

        /* NEWSLETTER */

        .newsletter-box {
          background: linear-gradient(145deg, #19150e, #111);
          border: 1px solid rgba(214,164,73,.35);
          padding: 23px;
          border-radius: 7px;
        }

        .newsletter-box h4 {
          color: #e5c16e;
          font-family: 'Cormorant Garamond', serif;
          font-size: 23px;
          margin-bottom: 10px;
        }

        .newsletter-box p {
          color: #aaa;
          font-size: 12px;
          line-height: 1.8;
          margin-bottom: 18px;
        }

        .newsletter-form {
          display: flex;
          width: 100%;
        }

        .newsletter-form input {
          width: 100%;
          min-width: 0;
          padding: 13px 10px;
          background: #222;
          color: white;
          border: 1px solid #51432c;
          border-right: 0;
          outline: none;
          border-radius: 4px 0 0 4px;
          font-size: 12px;
        }

        .newsletter-form button {
          border: 0;
          background: #d6b66f;
          color: #111;
          font-weight: 700;
          padding: 0 15px;
          cursor: pointer;
          border-radius: 0 4px 4px 0;
          transition: .3s;
        }

        .newsletter-form button:hover {
          background: #f4d58a;
        }

        .footer-bottom {
          border-top: 1px solid #302719;
          padding: 22px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          max-width: 1400px;
          margin: auto;
        }

        .footer-bottom p {
          color: #888;
          font-size: 11px;
        }

        .footer-bottom span {
          color: #d6b66f;
        }

        .footer-bottom a {
          color: #d6b66f;
          text-decoration: none;
        }

        @media(max-width: 1050px) {
          .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
        }

        @media(max-width: 600px) {
          .footer-main {
            grid-template-columns: 1fr;
            padding: 50px 22px;
            gap: 35px;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <footer className="clinic-footer">

        <div className="footer-main">

          {/* COLUMN 1 - BRAND */}

          <div>
            <img
              src="/clinic-logo.webp"
              alt="Dr. Hemlata Skin Clinic"
              className="footer-logo"
            />

            <h3 className="footer-brand-name">
              Dr. Hemlata Skin Clinic
            </h3>

            <p className="footer-description">
              Your trusted destination for skin, hair and nail care.
              We focus on personalised consultations and suitable
              treatment plans for your individual needs.
            </p>

            <div className="footer-contact">
              <div>📍 Ateli Mandi, Haryana 123021</div>
              <div>
                ☎ <a href="tel:+919518018198">+91 95180 18198</a>
              </div>
              <div>
                ✉ <a href="mailto:yourclinic@email.com">
                  Contact the Clinic
                </a>
              </div>
              <div>
                <a href="https://drhemlatacliniccom.netlify.app/">
                  Visit Our Website
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 2 - QUICK LINKS */}

          <div>
            <h3 className="footer-heading">Quick Links</h3>

            <ul className="footer-list">
              {quickLinks.map(([name, url]) => (
                <li key={name}>
                  <a href={url}>{name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3 - SOCIAL + SERVICES */}

          <div>
            <h3 className="footer-heading">Connect With Us</h3>

            <div className="footer-social-grid">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className={`footer-social-link ${social.className}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.icon}
                  {social.name}
                </a>
              ))}
            </div>

            <h3 className="footer-heading" style={{marginTop: 30}}>
              Popular Services
            </h3>

            <ul className="footer-list">
              {services.map(([name, url]) => (
                <li key={name}>
                  <a href={url}>{name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4 - NEWSLETTER */}

          <div>
            <h3 className="footer-heading">Stay Connected</h3>

            <div className="newsletter-box">
              <h4>Join Our Newsletter</h4>

              <p>
                Subscribe for skincare tips, clinic updates,
                latest information and helpful articles.
              </p>

              <form
                className="newsletter-form"
                onSubmit={handleNewsletter}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Your email address"
                  required
                />

                <button type="submit">
                  Join
                </button>
              </form>
            </div>

            <p className="footer-description" style={{marginTop: 20}}>
              For appointments and enquiries, contact our clinic directly.
            </p>

            <a
              href="https://wa.me/919518018198"
              target="_blank"
              rel="noreferrer"
              className="footer-social-link"
              style={{display: "inline-flex"}}
            >
              Chat on WhatsApp
            </a>
          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} <span>Dr. Hemlata Skin Clinic</span>.
            All Rights Reserved.
          </p>

          <p>
            Designed with care | <a href="/">Dr. Hemlata Clinic</a>
          </p>
        </div>

      </footer>
    </>
  );
}
