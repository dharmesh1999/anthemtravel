import React from "react";
import Header from "./components/Header";
import "./App.css";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/about/About";
import ContactUs from "./pages/contactUS/ContactUs";
import WhatsappButton from "./components/WhatsappButton";

import Mice from "./pages/services/Mice";
import Business from "./pages/services/Business";
import TradeFair from "./pages/services/TradeFair";
import CorporateService from "./pages/services/CorporateService";
import StudentsGroupTravel from "./pages/services/StudentsGroupTravel/StudentsGroupTravel";
import Holiday from "./pages/services/Holiday";
import Visa from "./pages/services/Visa";
import CorporateMiscServices from "./pages/services/CorporateMiscServices/CorporateMiscServices";
import "./App.css";
import CaseStudy from "./pages/services/CaseStudy";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route
            path="/services/corporate-service"
            element={<CorporateService />}
          />
          <Route path="/services/mice-tours" element={<Mice />} />
          <Route path="/services/business-tours" element={<Business />} />
          <Route path="/services/trade-fair" element={<TradeFair />} />
          <Route
            path="/services/study-tours"
            element={<StudentsGroupTravel />}
          />
          <Route path="/services/case-study" element={<CaseStudy />} />
          <Route path="/services/holiday-packages" element={<Holiday />} />
          <Route path="/services/visa-tours" element={<Visa />} />
          <Route
            path="/services/corporate-misc-services"
            element={<CorporateMiscServices />}
          />
        </Routes>
        <Footer />
        <WhatsappButton />
      </BrowserRouter>
    </div>
  );
}

export default App;
