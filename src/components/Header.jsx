
import React, { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState("");

  const services = [
    ["Acne & Pimple Care", "/services/acne-care"],
    ["Pigmentation Care", "/services/pigmentation-care"],
    ["Hair Fall Treatment", "/services/hair-fall"],
    ["Laser Treatments", "/services/laser-treatments"],
    ["Chemical Peels", "/services/chemical-peels"],
    ["PRP & Anti-Aging", "/services/prp-anti-aging"],
    ["Nail Care", "/services/nail-care"]
  ];

  const machines = [
    ["Laser Technology", "/machine-technology/laser"],
    ["Skin Analysis", "/machine-technology/skin-analysis"],
    ["Advanced Equipment", "/machine-technology/equipment"]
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
    <div className="nav-dropdown">
      <button
        className="nav-drop-btn"
        onClick={() => setDropdown(dropdown === label ? "" : label)}
      >
        {label} <span>{dropdown === label ? "−" : "⌄"}</span>
      </button>
      <div className={`dropdown-panel ${dropdown === label ? "show" : ""}`}>
        {items.map(([name, link]) => (
          <a href={link} key={name} onClick={closeMenu}>{name}</a>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        .clinic-header, .clinic-header * { box-sizing: border-box; }
        .clinic-header {
          position: sticky; top: 0; z-index: 1000;
          background: rgba(15,15,15,.97);
          border-bottom: 1px solid rgba(205,169,91,.35);
          color: #fff; font-family: Arial,sans-serif;
          animation: headerEnter .7s ease both;
          backdrop-filter: blur(12px);
        }
        @keyframes headerEnter {
          from { opacity: 0; transform: translateY(-18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .header-inner {
          max-width: 1320px; margin: auto; min-height: 88px;
          padding: 12px 25px; display: flex; align-items: center;
          justify-content: space-between; gap: 22px;
        }
        .clinic-brand {
          display: flex; align-items: center; gap: 12px;
          text-decoration: none; min-width: 210px;
        }
        .clinic-brand img {
          width: 58px; height: 58px; object-fit: contain;
          border-radius: 50%; background: white; padding: 3px;
          border: 1px solid #c9a45c;
        }
        .brand-name { color: #d8b66e; font-size: 19px; font-weight: 700; }
        .brand-sub { color: #ddd; font-size: 10px; letter-spacing: 2px; margin-top: 5px; }
        .clinic-nav { display: flex; align-items: center; gap: 19px; }
        .nav-link, .nav-drop-btn {
          color: #f4f0e8; font-size: 13px; text-decoration: none;
          background: none; border: 0; cursor: pointer; white-space: nowrap;
          font-weight: 600; transition: .25s; padding: 12px 0;
        }
        .nav-link:hover, .nav-drop-btn:hover { color: #d8b66e; }
        .nav-dropdown { position: relative; }
        .nav-drop-btn span { color: #d8b66e; margin-left: 4px; }
        .dropdown-panel {
          display: none; position: absolute; top: 42px; left: -15px;
          min-width: 225px; background: #171717; padding: 9px;
          border: 1px solid #9f8045; border-radius: 10px;
          box-shadow: 0 15px 35px #0008;
        }
        .nav-dropdown:hover .dropdown-panel { display: block; }
        .dropdown-panel.show { display: block; }
        .dropdown-panel a {
          display: block; color: #eee; text-decoration: none;
          padding: 11px 12px; font-size: 13px; border-radius: 6px;
          transition: .2s;
        }
        .dropdown-panel a:hover { background: #c5a15b; color: #111; padding-left: 17px; }
        .appointment-btn {
          text-decoration: none; color: #111; background: linear-gradient(120deg,#e7cc8a,#b58b43);
          border-radius: 30px; padding: 13px 18px; font-size: 12px;
          font-weight: 800; white-space: nowrap; transition: .3s;
        }
        .appointment-btn:hover { transform: translateY(-3px); box-shadow: 0 7px 20px #c5a15b55; }
        .mobile-toggle {
          display: none; color: #d8b66e; background: none;
          border: 1px solid #9f8045; border-radius: 8px;
          font-size: 25px; padding: 4px 11px; cursor: pointer;
        }
        @media(max-width: 1100px) {
          .header-inner { flex-wrap: wrap; }
          .mobile-toggle { display: block; }
          .clinic-nav {
            display: none; width: 100%; flex-direction: column;
            align-items: stretch; gap: 2px; padding: 12px 0;
          }
          .clinic-nav.mobile-visible { display: flex; }
          .nav-link, .nav-drop-btn { display: block; width: 100%; text-align: left; padding: 13px; }
          .nav-dropdown { width: 100%; }
          .dropdown-panel { position: static; width: 100%; box-shadow: none; margin: 0 0 8px; }
          .nav-dropdown:hover .dropdown-panel { display: none; }
          .nav-dropdown:hover .dropdown-panel.show { display: block; }
          .appointment-btn { text-align: center; }
        }
        @media(max-width: 480px) {
          .header-inner { padding: 10px 15px; min-height: 75px; }
          .clinic-brand { min-width: 0; }
          .clinic-brand img { width: 48px; height: 48px; }
          .brand-name { font-size: 15px; }
          .brand-sub { font-size: 8px; }
        }
      `}</style>

      <header className="clinic-header">
        <div className="header-inner">
          <a href="/" className="clinic-brand" onClick={closeMenu}>
            <img src="/download%20(1).jpg" alt="Dr. Hemlata Skin Clinic Logo" />
            <div>
              <div className="brand-name">Dr. Hemlata Skin Clinic</div>
              <div className="brand-sub">SKIN • HAIR • NAIL CARE</div>
            </div>
          </a>

          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>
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
            <a href="/contact" className="appointment-btn" onClick={closeMenu}>
              BOOK APPOINTMENT
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
