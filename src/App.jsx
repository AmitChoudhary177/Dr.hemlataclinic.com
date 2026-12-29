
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
import Contact from "./pages/Contact.jsx";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  let Page = Home;

  if (path === "/about") {
    Page = About;
  } else if (path === "/services") {
    Page = Services;
  } else if (path === "/blog") {
    Page = Blog;
  } else if (path === "/portfolio") {
    Page = Portfolio;
  } else if (path === "/services/acne-care") {
    Page = AcneCare;
  } else if (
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
  } else if (path.startsWith("/machine-technology/")) {
    Page = MachineDetails;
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
