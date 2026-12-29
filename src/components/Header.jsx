
import React, { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState("");

  const services = [
    ["Acne & Pimple Care", "/services/acne-care"],
    ["Acne Scar Care", "/services/acne-scars"],
    ["Pigmentation Care", "/services/pigmentation"],
    ["Skin Allergy & Eczema", "/services/skin-allergy"],
    ["Psoriasis Care", "/services/psoriasis"],
    ["Hair Fall Care", "/services/hair-fall"],
    ["Dandruff & Scalp Care", "/services/scalp-care"],
    ["Nail Care", "/services/nail-care"],
    ["Warts & Mole Evaluation", "/services/warts-moles"],
    ["Skin Infection Care", "/services/skin-infections"],
    ["Anti-Ageing", "/services/anti-ageing"],
    ["Chemical Peels", "/services/chemical-peels"],
    ["Laser Treatments", "/services/laser-treatments"],
    ["Consultation", "/services/consultation"]
  ];

  const machines = [
    ["Skin Analyzer", "/machine-technology/skin-analyzer"],
    ["Dermatoscope", "/machine-technology/dermatoscope"],
    ["Trichoscope", "/machine-technology/trichoscope"],
    ["Wood's Lamp", "/machine-technology/woods-lamp"],
    ["Hydra Facial Machine", "/machine-technology/hydra-facial"],
    ["Diode Laser", "/machine-technology/diode-laser"],
    ["Q-Switched Laser", "/machine-technology/q-switched-laser"],
    ["CO2 Fractional Laser", "/machine-technology/co2-laser"],
    ["IPL Machine", "/machine-technology/ipl"],
    ["RF Microneedling", "/machine-technology/rf-microneedling"],
    ["LED Phototherapy", "/machine-technology/led-therapy"],
    ["Electrocautery Unit", "/machine-technology/electrocautery"],
    ["Cryotherapy Equipment", "/machine-technology/cryotherapy"]
  ];

  const socials = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/dr._hemlata_yadav/",
      icon: <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/></svg>
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/",
      icon: <svg viewBox="0 0 24 24"><path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5C17.3 1.3 16.2 1.2 15 1.2c-3.3 0-5 2-5 5.3V9H7v4h3v8z" fill="currentColor" stroke="none"/></svg>
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/",
      icon: <svg viewBox="0 0 24 24"><path d="M5 9v11M5 4.5v.1M10 20v-6.5c0-2 1.2-3.5 3.3-3.5s3.2 1.5 3.2 3.5V20"/><circle cx="5" cy="4.5" r="1" fill="currentColor" stroke="none"/></svg>
    },
    {
      name: "Telegram",
      url: "https://t.me/YourTelegramUsername",
      icon: <svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-8-8-4z"/><path d="M22 2 11 14"/></svg>
    }
  ];

  const closeMenu = () => {
    setMenuOpen(false);
    setDropdown("");
  };

  const navLink = (label, href) => (
    <a href={href} onClick={closeMenu} className="nav-link">
      {label}
    </a>
  );

  const dropdownMenu = (label, items) => (
    <div className={`nav-dropdown ${dropdown === label ? "active" : ""}`}>
      <button
        className="nav-drop-btn"
        onClick={() => setDropdown(dropdown === label ? "" : label)}
        aria-expanded={dropdown === label}
      >
        {label} <span>⌄</span>
      </button>

      <div className="dropdown-panel">
        {items.map(([name, link]) => (
          <a href={link} key={name} onClick={closeMenu}>
            {name}
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        .clinic-header,
        .clinic-header * {
          box-sizing: border-box;
        }

        .clinic-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(8,8,8,.98);
          color: #fff;
          font-family: Arial, sans-serif;
          border-bottom: 1px solid rgba(214,164,73,.45);
          backdrop-filter: blur(12px);
        }

        /* TOP SOCIAL BAR */

        .header-top {
          background: #111;
          border-bottom: 1px solid #302719;
        }

        .header-top-inner {
          max-width: 1400px;
          margin: auto;
          padding: 8px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .header-top-text {
          color: #aaa;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .header-socials {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .header-socials a {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          color: #d6a449;
          border: 1px solid #65502c;
          border-radius: 50%;
          transition: .3s;
        }

        .header-socials a:hover {
          background: #d6a449;
          color: #090909;
          transform: translateY(-3px);
        }

        .header-socials svg {
          width: 14px;
          height: 14px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        /* MAIN HEADER */

        .header-inner {
          max-width: 1400px;
          min-height: 88px;
          margin: auto;
          padding: 12px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .clinic-brand {
          display: flex;
          align-items: center;
          gap: 13px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .clinic-brand img {
          width: 90px;
          height: 65px;
          object-fit: contain;
          display: block;
        }

        .brand-name {
          color: #e5c16e;
          font-family: 'Cormorant Garamond', serif;
          font-size: 23px;
          font-weight: 700;
          white-space: nowrap;
        }

        .brand-sub {
          color: #bbb;
          font-size: 9px;
          letter-spacing: 2px;
          margin-top: 5px;
        }

        .clinic-nav {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 19px;
        }

        .nav-link,
        .nav-drop-btn {
          color: #eee;
          font-size: 12px;
          text-decoration: none;
          background: none;
          border: 0;
          cursor: pointer;
          white-space: nowrap;
          font-weight: 600;
          transition: .25s;
          padding: 14px 0;
          font-family: inherit;
        }

        .nav-link:hover,
        .nav-drop-btn:hover {
          color: #e5c16e;
        }

        .nav-dropdown {
          position: relative;
        }

        .nav-drop-btn span {
          color: #d6a449;
          margin-left: 5px;
        }

        .dropdown-panel {
          display: none;
          position: absolute;
          top: 100%;
          left: -12px;
          width: 255px;
          max-height: 420px;
          overflow-y: auto;
          background: #141414;
          padding: 10px;
          border: 1px solid #9f8045;
          border-radius: 5px;
          box-shadow: 0 15px 35px #0009;
        }

        .nav-dropdown:hover .dropdown-panel,
        .nav-dropdown.active .dropdown-panel {
          display: block;
        }

        .dropdown-panel a {
          display: block;
          color: #ddd;
          text-decoration: none;
          padding: 11px 12px;
          font-size: 12px;
          border-bottom: 1px solid #29241b;
          transition: .2s;
        }

        .dropdown-panel a:hover {
          background: #d6a449;
          color: #111;
          padding-left: 18px;
        }

        .appointment-btn {
          text-decoration: none;
          color: #111;
          background: linear-gradient(120deg,#f4d58a,#b58b43);
          border-radius: 3px;
          padding: 14px 17px;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
          transition: .3s;
        }

        .appointment-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 7px 20px #c5a15b55;
        }

        .mobile-toggle {
          display: none;
          color: #e5c16e;
          background: none;
          border: 1px solid #9f8045;
          border-radius: 5px;
          font-size: 25px;
          padding: 4px 12px;
          cursor: pointer;
        }

        /* RESPONSIVE */

        @media(max-width: 1200px) {
          .header-inner {
            flex-wrap: wrap;
          }

          .mobile-toggle {
            display: block;
          }

          .clinic-nav {
            display: none;
            width: 100%;
            flex-direction: column;
            align-items: stretch;
            gap: 2px;
            padding: 12px 0;
          }

          .clinic-nav.mobile-visible {
            display: flex;
          }

          .nav-link,
          .nav-drop-btn {
            display: block;
            width: 100%;
            text-align: left;
            padding: 13px;
          }

          .nav-dropdown {
            width: 100%;
          }

          .dropdown-panel {
            position: static;
            width: 100%;
            max-height: 300px;
            box-shadow: none;
            margin-bottom: 8px;
          }

          .nav-dropdown:hover .dropdown-panel {
            display: none;
          }

          .nav-dropdown.active .dropdown-panel {
            display: block;
          }

          .appointment-btn {
            text-align: center;
            margin-top: 10px;
          }
        }

        @media(max-width: 550px) {
          .header-top-inner {
            padding: 7px 15px;
          }

          .header-top-text {
            font-size: 9px;
            letter-spacing: .3px;
          }

          .header-inner {
            padding: 10px 15px;
            min-height: 75px;
          }

          .clinic-brand {
            gap: 8px;
          }

          .clinic-brand img {
            width: 65px;
            height: 52px;
          }

          .brand-name {
            font-size: 17px;
          }

          .brand-sub {
            font-size: 7px;
            letter-spacing: 1px;
          }

          .mobile-toggle {
            font-size: 22px;
          }
        }
      `}</style>

      <header className="clinic-header">

        {/* SOCIAL TOP BAR */}
        <div className="header-top">
          <div className="header-top-inner">
            <div className="header-top-text">
              SKIN • HAIR • NAIL CARE | ATELI MANDI, HARYANA
            </div>

            <div className="header-socials">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  title={social.name}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* MAIN NAVIGATION */}
        <div className="header-inner">

          <a href="/" className="clinic-brand" onClick={closeMenu}>
            <img
              src="/clinic-logo.webp"
              alt="Dr. Hemlata Skin and Hair Clinic Logo"
            />

            <div>
              <div className="brand-name">
                Dr. Hemlata
              </div>
              <div className="brand-sub">
                SKIN • HAIR • NAIL CARE
              </div>
            </div>
          </a>

          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <nav className={`clinic-nav ${menuOpen ? "mobile-visible" : ""}`}>
            {navLink("Home", "/")}
            {navLink("About", "/about")}
            {dropdownMenu("Services", services)}
            {navLink("Blog", "/blog")}
            {navLink("Portfolio", "/portfolio")}
            {dropdownMenu("Machine & Technology", machines)}
            {navLink("Contact Us", "/contact")}

            <a
              href="tel:+919518018198"
              className="appointment-btn"
              onClick={closeMenu}
            >
              CALL / APPOINTMENT
            </a>
          </nav>

        </div>
      </header>
    </>
  );
}
