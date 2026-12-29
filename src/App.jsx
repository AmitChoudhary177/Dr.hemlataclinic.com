
import React from "react";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import AcneCare from "./pages/services/AcneCare.jsx";
import ServiceDetails from "./pages/services/ServiceDetails.jsx";
import Blog from "./pages/Blog.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import MachineDetails from "./pages/MachineDetails.jsx";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  let Page = Home;

  // Main Pages
  if (path === "/about") {
    Page = About;
  }

  else if (path === "/services") {
    Page = Services;
  }

  else if (path === "/blog") {
    Page = Blog;
  }

  else if (path === "/portfolio") {
    Page = Portfolio;
  }

  // Acne Care - Existing Separate Component
  else if (path === "/services/acne-care") {
    Page = AcneCare;
  }

  // All Other Service Pages
  else if (
    [
      "/services/acne-scars",
      "/services/pigmentation",
      "/services/skin-allergy",
      "/services/psoriasis",
      "/services/hair-fall",
      "/services/scalp-care",
      "/services/nail-care",
      "/services/warts-moles",
      "/services/skin-infections",
      "/services/anti-ageing",
      "/services/chemical-peels",
      "/services/laser-treatments",
      "/services/consultation"
    ].includes(path)
  ) {
    Page = ServiceDetails;
  }

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: Arial, sans-serif;
          background: #fffdf9;
        }

        img {
          max-width: 100%;
        }

        a {
          -webkit-tap-highlight-color: transparent;
        }

        button {
          font-family: inherit;
        }
      `}</style>

      <Header />

      <main>
        <Page />
      </main>

      <Footer />
    </>
  );
}

/* MACHINE & TECHNOLOGY PAGES */

.machine-page {
  background: #090909;
  color: #fff;
  overflow: hidden;
  min-height: 100vh;
}

.machine-hero {
  min-height: 570px;
  padding: 90px 8%;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  align-items: center;
  gap: 45px;
  background:
    radial-gradient(ellipse at 80% 40%, rgba(214,164,73,.15), transparent 42%),
    linear-gradient(120deg, #090909, #17130d, #090909);
}

.machine-hero-content {
  animation: machineFadeUp .9s ease both;
}

.machine-label {
  display: inline-block;
  color: #d6a449;
  letter-spacing: 3px;
  font-size: 11px;
  font-weight: 700;
}

.machine-hero h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(45px, 6vw, 76px);
  line-height: 1.05;
  margin: 22px 0;
  color: #fff;
}

.machine-hero-content > p {
  color: #c3bdb2;
  font-size: 18px;
  line-height: 1.8;
  max-width: 560px;
  margin-bottom: 25px;
}

.machine-button {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: #d6a449;
  color: #090909;
  padding: 15px 25px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  transition: .3s ease;
}

.machine-button:hover {
  background: #f4d58a;
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(214,164,73,.2);
}

.machine-hero-art {
  min-height: 370px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.machine-orbit {
  position: absolute;
  width: 300px;
  height: 300px;
  border: 1px solid rgba(214,164,73,.35);
  border-radius: 50%;
}

.orbit-one {
  animation: machineRotate 18s linear infinite;
}

.orbit-two {
  width: 230px;
  height: 230px;
  border-style: dashed;
  animation: machineRotate 24s linear infinite reverse;
}

.machine-art-inner {
  width: 205px;
  height: 205px;
  border-radius: 50%;
  background: radial-gradient(circle, #3b2b12, #15100a 70%);
  border: 1px solid #d6a449;
  box-shadow: 0 0 65px rgba(214,164,73,.16);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 20px;
  animation: machineFloat 4s ease-in-out infinite;
}

.machine-art-inner span {
  color: #d6a449;
  font-size: 9px;
  letter-spacing: 2px;
}

.machine-art-inner strong {
  font-family: 'Cormorant Garamond', serif;
  font-size: 23px;
  margin: 12px 0;
}

.machine-art-inner small {
  color: #b9b9b9;
  font-size: 8px;
  letter-spacing: 1px;
}

.machine-intro {
  max-width: 900px;
  margin: auto;
  padding: 90px 25px 65px;
  text-align: center;
}

.machine-intro h2,
.machine-safety h2,
.machine-faq h2,
.machine-cta h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(32px, 4vw, 46px);
  margin: 18px 0;
}

.machine-intro h2 span {
  color: #d6a449;
}

.machine-intro > p {
  color: #b9b9b9;
  font-size: 16px;
  line-height: 2;
}

.machine-info {
  max-width: 1180px;
  margin: 0 auto;
  padding: 20px 25px 90px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.machine-info-card {
  padding: 32px 26px;
  background: linear-gradient(145deg, #171717, #100e0a);
  border: 1px solid rgba(214,164,73,.25);
  transition: .35s ease;
}

.machine-info-card:hover {
  transform: translateY(-8px);
  border-color: #d6a449;
  box-shadow: 0 15px 40px rgba(0,0,0,.35);
}

.machine-info-card h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 29px;
  margin: 20px 0;
  color: #f4d58a;
}

.machine-info-card ul {
  padding-left: 18px;
}

.machine-info-card li {
  color: #c4c4c4;
  font-size: 14px;
  line-height: 1.9;
  margin-bottom: 10px;
}

.machine-safety {
  max-width: 1120px;
  margin: 0 auto 85px;
  padding: 45px;
  border: 1px solid rgba(214,164,73,.3);
  background: #15120c;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}

.machine-safety > div {
  max-width: 700px;
}

.machine-safety p {
  color: #b9b9b9;
  line-height: 1.9;
  font-size: 14px;
}

.machine-faq {
  max-width: 850px;
  margin: 0 auto;
  padding: 20px 25px 85px;
}

.machine-faq h2 {
  margin-bottom: 30px;
}

.machine-faq-item {
  border-bottom: 1px solid rgba(214,164,73,.3);
  padding: 20px 0;
}

.machine-faq-item summary {
  color: #f4d58a;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
}

.machine-faq-item p {
  color: #b9b9b9;
  line-height: 1.8;
  font-size: 14px;
  padding-top: 15px;
}

.machine-cta {
  margin: 0 25px;
  padding: 65px 25px;
  text-align: center;
  background: linear-gradient(120deg, #1b160d, #111);
  border: 1px solid rgba(214,164,73,.3);
}

.machine-cta p {
  color: #b9b9b9;
  line-height: 1.8;
  margin-bottom: 15px;
}

.machine-disclaimer {
  max-width: 1000px;
  margin: 30px auto;
  padding: 0 20px;
  text-align: center;
  color: #888;
  font-size: 11px;
  line-height: 1.8;
}

.machine-not-found {
  min-height: 450px;
  padding: 100px 20px;
  background: #090909;
  color: white;
  text-align: center;
}

.machine-not-found a {
  color: #d6a449;
}

@keyframes machineFadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes machineFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

@keyframes machineRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@media (max-width: 850px) {
  .machine-hero {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 75px 22px 45px;
  }

  .machine-hero-content > p {
    margin-left: auto;
    margin-right: auto;
  }

  .machine-info {
    grid-template-columns: 1fr 1fr;
  }

  .machine-safety {
    margin-left: 20px;
    margin-right: 20px;
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 550px) {
  .machine-info {
    grid-template-columns: 1fr;
  }

  .machine-hero-art {
    min-height: 290px;
  }

  .machine-orbit {
    width: 250px;
    height: 250px;
  }

  .orbit-two {
    width: 195px;
    height: 195px;
  }

  .machine-art-inner {
    width: 170px;
    height: 170px;
  }

  .machine-safety {
    padding: 28px 22px;
  }

  .machine-cta {
    padding: 45px 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .machine-page *,
  .machine-page *::before,
  .machine-page *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}

