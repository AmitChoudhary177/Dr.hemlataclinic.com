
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

  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Blog", "/blog"],
    ["Portfolio", "/portfolio"],
    ["Machine & Technology", "/machine-technology"],
    ["Contact Us", "/contact"],
  ];

  const dropdownLinks = (items) =>
    items.map(([name, url]) => (
      <a href={url} key={url}>{name}</a>
    ));

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }

        .clinic-header {
          width: 100%;
          background: #080808;
          color: #fff;
          border-bottom: 1px solid #b99750;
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
        }

        .clinic-logo-text h2 {
          margin: 0;
          font-size: 21px;
          letter-spacing: 1px;
          color: #d7b56d;
        }

        .clinic-logo-text p {
          margin: 6px 0 0;
          color: #eee;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .clinic-book {
          background: #c6a15a;
          color: #080808;
          padding: 13px 24px;
          border-radius: 3px;
          text-decoration: none;
          font-weight: bold;
          transition: .3s;
        }

        .clinic-book:hover {
          background: #fff;
        }

        .clinic-nav {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 28px;
          padding: 16px 20px;
          border-top: 1px solid #282828;
        }

        .clinic-nav a,
        .clinic-drop-btn {
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          background: none;
          border: none;
          cursor: pointer;
          font-weight: 500;
          transition: .3s;
        }

        .clinic-nav a:hover,
        .clinic-drop-btn:hover {
          color: #d7b56d;
        }

        .clinic-dropdown {
          position: relative;
        }

        .clinic-dropdown-menu {
          display: none;
          position: absolute;
          top: 28px;
          left: 0;
          width: 260px;
          max-height: 370px;
          overflow-y: auto;
          background: #111;
          border: 1px solid #b99750;
          box-shadow: 0 10px 25px #0008;
          padding: 8px 0;
        }

        .clinic-dropdown:hover .clinic-dropdown-menu {
          display: block;
        }

        .clinic-dropdown-menu a {
          display: block;
          padding: 11px 16px;
          border-bottom: 1px solid #292929;
          font-size: 13px;
        }

        .clinic-dropdown-menu a:hover {
          background: #242018;
        }

        .clinic-mobile-btn {
          display: none;
          background: none;
          color: #d7b56d;
          border: 1px solid #b99750;
          font-size: 25px;
          padding: 5px 12px;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .clinic-top { padding: 12px 4%; }
          .clinic-nav { gap: 15px; }
          .clinic-nav a,
          .clinic-drop-btn { font-size: 12px; }
        }

        @media (max-width: 700px) {
          .clinic-top { min-height: 80px; }
          .clinic-logo img {
            width: 55px;
            height: 55px;
          }
          .clinic-logo-text h2 { font-size: 15px; }
          .clinic-logo-text p {
            font-size: 9px;
            letter-spacing: 1px;
          }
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
            position: static;
            width: 100%;
            max-height: 220px;
            box-shadow: none;
            border: none;
            border-left: 2px solid #b99750;
            padding-left: 10px;
          }

          .clinic-dropdown.mobile-open .clinic-dropdown-menu {
            display: block;
          }
        }
      `}</style>

      <header className="clinic-header">
        <div className="clinic-top">
          <a href="/" className="clinic-logo">
            <img
              src="https://kommodo.ai/i/4PK5Cc8S0rQV65ZU3u45"
              alt="Clinic Logo"
            />
            <div className="clinic-logo-text">
              <h2>DR. HEMLATA YADAV</h2>
              <p>SKIN & HAIR CLINIC</p>
            </div>
          </a>

          <a href="/contact" className="clinic-book">
            Book Appointment
          </a>

          <button
            className="clinic-mobile-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        <nav className={`clinic-nav ${menuOpen ? "open" : ""}`}>
          <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="/about" onClick={() => setMenuOpen(false)}>About</a>

          <div className={`clinic-dropdown ${openDropdown === "services" ? "mobile-open" : ""}`}>
            <button
              className="clinic-drop-btn"
              onClick={() => setOpenDropdown(openDropdown === "services" ? "" : "services")}
            >
              Services ▾
            </button>
            <div className="clinic-dropdown-menu">
              {dropdownLinks(services)}
            </div>
          </div>

          <a href="/blog" onClick={() => setMenuOpen(false)}>Blog</a>
          <a href="/portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>

          <div className={`clinic-dropdown ${openDropdown === "machines" ? "mobile-open" : ""}`}>
            <button
              className="clinic-drop-btn"
              onClick={() => setOpenDropdown(openDropdown === "machines" ? "" : "machines")}
            >
              Machine & Technology ▾
            </button>
            <div className="clinic-dropdown-menu">
              {dropdownLinks(machines)}
            </div>
          </div>

          <a href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
        </nav>
      </header>
    </>
  );
}

