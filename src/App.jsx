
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


export default function App() {
  const path = window.location.pathname;

  let Page = Home;

  if (path === "/about" || path === "/about/") {
    Page = About;
  }

  if (path === "/services" || path === "/services/") {
    Page = Services;
  }
  if (path === "/services/acne-care" || path === "/services/acne-care/") {
  Page = AcneCare;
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
      <Page />
    </>
  );
}
