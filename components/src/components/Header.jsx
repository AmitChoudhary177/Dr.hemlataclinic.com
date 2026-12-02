
import React, { useState } from "react";

function Header() {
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
    ["Skin & Hair Consultation", "/services/consultation"]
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

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown("");
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .clinic-header {
          width: 100%;
          min-height: 210px;
          padding: 10px 4%;
          background: #080808;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-bottom: 1px solid rgba(214,164,73,.4);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .clinic-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .clinic-brand img {
          width: 200px;
          height: 190px;
          object-fit: contain;
          display: block;
        }

        .clinic-brand-text {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .clinic-brand-text strong {
          color: #f4d58a;
          font-size: 15px;
          letter-spacing: 1px;
        }

        .clinic-brand-text small {
          color: white;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .clinic-nav {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .clinic-nav > a,
        .clinic-dropdown-button {
          color: #eee;
          text-decoration: none;
          font-size: 12px;
          white-space: nowrap;
          background: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
        }

        .clinic-nav > a:hover,
        .clinic-dropdown-button:hover {
          color: #d6a449;
        }

        .clinic-dropdown {
          position: relative;
          padding: 12px 0;
        }

        .clinic-dropdown-button span {
          color: #d6a449;
          margin-left: 4px;
        }

        .clinic-dropdown-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          min-width: 250px;
          max-height: 420px;
          overflow-y: auto;
          background: #111;
          border: 1px solid rgba(214,164,73,.5);
          box-shadow: 0 12px 30px rgba(0,0,0,.5);
          padding: 8px 0;
        }

        .clinic-dropdown:hover .clinic-dropdown-menu,
        .clinic-dropdown:focus-within .clinic-dropdown-menu,
        .clinic-dropdown.open .clinic-dropdown-menu {
          display: block;
        }

        .clinic-dropdown-menu a {
          display: block;
          padding: 11px 16px;
          color: #ddd;
          text-decoration: none;
          font-size: 12px;
        }

        .clinic-dropdown-menu a:hover {
          background: #292016;
          color: #f4d58a;
        }

        .clinic-book-button {
          display: inline-block;
          background: linear-gradient(135deg,#f4d58a,#b77b24);
          color: #111;
          padding: 14px 19px;
          border-radius: 3px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .clinic-menu-toggle {
          display: none;
          background: transparent;
          border: 1px solid #d6a449;
          color: #f4d58a;
          font-size: 24px;
          padding: 5px 12px;
          cursor: pointer;
        }

        @media(max-width: 1100px) {
          .clinic-header {
            flex-wrap: wrap;
            justify-content: center;
          }

          .clinic-brand img {
            width: 120px;
            height: 115px;
          }

          .clinic-nav {
            flex-wrap: wrap;
            justify-content: center;
          }
        }

        @media(max-width: 750px) {
          .clinic-header {
            min-height: auto;
            padding: 10px 15px;
            justify-content: space-between;
          }

          .clinic-brand img {
            width: 85px;
            height: 80px;
          }

          .clinic-brand-text strong {
            font-size: 12px;
          }

          .clinic-menu-toggle {
            display: block;
          }

          .clinic-nav {
            display: none;
            width: 100%;
            flex-direction: column;
            align-items: stretch;
            gap: 5px;
          }

          .clinic-nav.mobile-open {
            display: flex;
          }

          .clinic-nav > a,
          .clinic-dropdown-button {
            display: block;
            text-align: left;
            width: 100%;
            padding: 12px 5px;
            font-size: 14px;
          }

          .clinic-dropdown {
            padding: 0;
          }

          .clinic-dropdown-menu {
            position: static;
            display: none;
            max-height: 200px;
            overflow-y: auto;
            width: 100%;
            border: 0;
            border-left: 2px solid #d6a449;
            box-shadow: none;
            background: #151515;
          }

          .clinic-dropdown.open .clinic-dropdown-menu {
            display: block;
          }

          .clinic-book-button {
            display: none;
          }
        }
      `}</style>

      <header className="clinic-header">

        <a href="/" className="clinic-brand">
          <img
            src="https://kommodo.ai/i/4PK5Cc8S0rQV65ZU3u45"
            alt="Dr. Hemlata Yadav Clinic Logo"
          />
          <span className="clinic-brand-text">
            <strong>DR. HEMLATA YADAV</strong>
            <small>SKIN & HAIR CLINIC</small>
          </span>
        </a>

        <button
          className="clinic-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`clinic-nav ${menuOpen ? "mobile-open" : ""}`}>

          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/about" onClick={closeMenu}>About</a>

          <div className={`clinic-dropdown ${openDropdown === "services" ? "open" : ""}`}>
            <button
              className="clinic-dropdown-button"
              onClick={() => setOpenDropdown(
                openDropdown === "services" ? "" : "services"
              )}
            >
              Services <span>⌄</span>
            </button>
            <div className="clinic-dropdown-menu">
              {services.map(([name, link]) => (
                <a href={link} key={link} onClick={closeMenu}>{name}</a>
              ))}
            </div>
          </div>

          <a href="/blog" onClick={closeMenu}>Blog</a>
          <a href="/portfolio" onClick={closeMenu}>Portfolio</a>

          <div className={`clinic-dropdown ${openDropdown === "machines" ? "open" : ""}`}>
            <button
              className="clinic-dropdown-button"
              onClick={() => setOpenDropdown(
                openDropdown === "machines" ? "" : "machines"
              )}
            >
              Machine & Technology <span>⌄</span>
            </button>
            <div className="clinic-dropdown-menu">
              {machines.map(([name, link]) => (
                <a href={link} key={link} onClick={closeMenu}>{name}</a>
              ))}
            </div>
          </div>

          <a href="/contact" onClick={closeMenu}>Contact Us</a>
        </nav>

        <a href="/contact" className="clinic-book-button">
          Book Appointment
        </a>

      </header>
    </>
  );
}

export default Header;
