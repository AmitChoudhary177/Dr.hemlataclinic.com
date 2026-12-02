
import React, { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState("");

  const services = [
    ["Acne & Pimple Care", "/services/acne-care"],
    ["Acne Scar Care", "/services/acne-scars"],
    ["Pigmentation & Melasma", "/services/pigmentation"],
    ["Skin Allergy & Eczema", "/services/skin-allergy"],
    ["Psoriasis Care", "/services/psoriasis"],
    ["Hair Fall & Hair Loss", "/services/hair-fall"],
    ["Dandruff & Scalp Care", "/services/scalp-care"],
    ["Nail Care", "/services/nail-care"],
    ["Warts & Mole Evaluation", "/services/warts-moles"],
    ["Skin Infection Evaluation", "/services/skin-infections"],
    ["Anti-Ageing Consultation", "/services/anti-ageing"],
    ["Chemical Peels", "/services/chemical-peels"],
    ["Laser Treatments", "/services/laser-treatments"],
    ["Skin & Hair Consultation", "/services/consultation"],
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
    ["Cryotherapy Equipment", "/machine-technology/cryotherapy"],
  ];

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown("");
  };

  const renderDropdown = (items) =>
    items.map(([name, url]) => (
      <a href={url} key={url} onClick={closeMenu}>
        <span>{name}</span>
        <span className="clinic-arrow">→</span>
      </a>
    ));

  return (
    <>
      <style>{`
        .clinic-header, .clinic-header * {
          box-sizing: border-box;
        }

        .clinic-header {
          width: 100%;
          background: #080808;
          color: white;
          border-bottom: 1px solid rgba(201,165,91,.5);
          position: relative;
          z-index: 1000;
          font-family: Arial, sans-serif;
        }

        .clinic-top {
          min-height: 100px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 5%;
          gap: 20px;
        }

        .clinic-logo {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          color: #d7b56d;
        }

        .clinic-logo img {
          width: 76px;
          height: 76px;
          object-fit: contain;
          transition: transform .4s ease, filter .4s ease;
        }

        .clinic-logo:hover img {
          transform: scale(1.08) rotate(-2deg);
          filter: drop-shadow(0 0 9px rgba(215,181,109,.65));
        }

        .clinic-logo-text h2 {
          margin: 0;
          font-size: 21px;
          letter-spacing: 1px;
          color: #d7b56d;
          transition: letter-spacing .3s ease;
        }

        .clinic-logo:hover h2 {
          letter-spacing: 1.7px;
        }

        .clinic-logo-text p {
          margin: 6px 0 0;
          color: #eee;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .clinic-book {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(110deg,#b58a43,#e7cb86,#b58a43);
          background-size: 200% 100%;
          color: #090909;
          padding: 14px 23px;
          border: 1px solid #e5c77d;
          border-radius: 4px;
          text-decoration: none;
          font-size: 14px;
          font-weight: bold;
          transition: all .35s ease;
          box-shadow: 0 3px 12px rgba(201,165,91,.12);
        }

        .clinic-book span {
          display: inline-block;
          transition: transform .3s ease;
        }

        .clinic-book:hover {
          background-position: right center;
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(215,181,109,.35);
        }

        .clinic-book:hover span {
          transform: translateX(5px);
        }

        .clinic-nav {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 28px;
          padding: 16px 20px;
          border-top: 1px solid #282828;
        }

        .clinic-nav > a,
        .clinic-drop-btn {
          position: relative;
          color: #f5f5f5;
          text-decoration: none;
          font-size: 14px;
          background: none;
          border: none;
          cursor: pointer;
          font-weight: 500;
          padding: 8px 0;
          transition: color .3s ease;
        }

        .clinic-nav > a::after,
        .clinic-drop-btn::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 2px;
          background: #d7b56d;
          transition: width .3s ease;
        }

        .clinic-nav > a:hover,
        .clinic-drop-btn:hover {
          color: #d7b56d;
        }

        .clinic-nav > a:hover::after,
        .clinic-drop-btn:hover::after {
          width: 100%;
        }

        .clinic-dropdown {
          position: relative;
        }

        .clinic-dropdown-menu {
          display: block;
          visibility: hidden;
          opacity: 0;
          transform: translateY(12px);
          pointer-events: none;
          position: absolute;
          top: 100%;
          left: 0;
          width: 275px;
          max-height: 370px;
          overflow-y: auto;
          background: #111;
          border: 1px solid rgba(215,181,109,.65);
          box-shadow: 0 12px 30px rgba(0,0,0,.5);
          padding: 8px 0;
          transition: opacity .25s ease, transform .25s ease, visibility .25s;
        }

        .clinic-dropdown:hover .clinic-dropdown-menu,
        .clinic-dropdown:focus-within .clinic-dropdown-menu {
          visibility: visible;
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .clinic-dropdown-menu a {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          color: #eee;
          text-decoration: none;
          border-bottom: 1px solid #242424;
          font-size: 13px;
          transition: background .25s ease, color .25s ease, padding .25s ease;
        }

        .clinic-dropdown-menu a:hover {
          background: #292319;
          color: #e4c47c;
          padding-left: 23px;
        }

        .clinic-arrow {
          color: #d7b56d;
          opacity: 0;
          transform: translateX(-5px);
          transition: all .25s ease;
        }

        .clinic-dropdown-menu a:hover .clinic-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .clinic-mobile-btn {
          display: none;
          background: transparent;
          color: #d7b56d;
          border: 1px solid #b99750;
          font-size: 24px;
          padding: 5px 12px;
          cursor: pointer;
          border-radius: 3px;
        }

        @media (max-width: 900px) {
          .clinic-nav { gap: 15px; }
          .clinic-nav > a,
          .clinic-drop-btn { font-size: 12px; }
        }

        @media (max-width: 700px) {
          .clinic-top { min-height: 80px; padding: 10px 4%; }
          .clinic-logo img { width: 55px; height: 55px; }
          .clinic-logo-text h2 { font-size: 15px; }
          .clinic-logo-text p { font-size: 9px; letter-spacing: 1px; }
          .clinic-book { display: none; }
          .clinic-mobile-btn { display: block; }

          .clinic-nav {
            display: none;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            padding: 8px 5%;
          }

          .clinic-nav.open { display: flex; }

          .clinic-nav > a,
          .clinic-drop-btn {
            display: block;
            width: 100%;
            text-align: left;
            padding: 14px 5px;
            border-bottom: 1px solid #292929;
            font-size: 14px;
          }

          .clinic-dropdown-menu {
            display: none;
            visibility: visible;
            opacity: 1;
            pointer-events: auto;
            position: static;
            width: 100%;
            max-height: 0;
            transform: none;
            overflow: hidden;
            border: none;
            box-shadow: none;
            padding: 0;
            transition: max-height .35s ease;
          }

          .clinic-dropdown.mobile-open .clinic-dropdown-menu {
            display: block;
            max-height: 300px;
            overflow-y: auto;
            border-left: 2px solid #b99750;
            padding-left: 10px;
          }

          .clinic-dropdown-menu a { font-size: 12px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .clinic-header *, .clinic-header *::before, .clinic-header *::after {
            transition: none !important;
          }
        }
      `}</style>

      <header className="clinic-header">
        <div className="clinic-top">
          <a href="/" className="clinic-logo">
            <img
              src="https://kommodo.ai/i/4PK5Cc8S0rQV65ZU3u45"
              alt="Dr. Hemlata Yadav Clinic Logo"
            />
            <div className="clinic-logo-text">
              <h2>DR. HEMLATA YADAV</h2>
              <p>SKIN & HAIR CLINIC</p>
            </div>
          </a>

          <a href="/contact" className="clinic-book">
            Book Appointment <span>→</span>
          </a>

          <button
            className="clinic-mobile-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        <nav className={`clinic-nav ${menuOpen ? "open" : ""}`}>
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/about" onClick={closeMenu}>About</a>

          <div className={`clinic-dropdown ${openDropdown === "services" ? "mobile-open" : ""}`}>
            <button
              className="clinic-drop-btn"
              onClick={() => setOpenDropdown(openDropdown === "services" ? "" : "services")}
              aria-expanded={openDropdown === "services"}
            >
              Services ▾
            </button>
            <div className="clinic-dropdown-menu">
              {renderDropdown(services)}
            </div>
          </div>

          <a href="/blog" onClick={closeMenu}>Blog</a>
          <a href="/portfolio" onClick={closeMenu}>Portfolio</a>

          <div className={`clinic-dropdown ${openDropdown === "machines" ? "mobile-open" : ""}`}>
            <button
              className="clinic-drop-btn"
              onClick={() => setOpenDropdown(openDropdown === "machines" ? "" : "machines")}
              aria-expanded={openDropdown === "machines"}
            >
              Machine & Technology ▾
            </button>
            <div className="clinic-dropdown-menu">
              {renderDropdown(machines)}
            </div>
          </div>

          <a href="/contact" onClick={closeMenu}>Contact Us</a>
        </nav>
      </header>
    </>
  );
}
