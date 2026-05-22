import { Routes, Route } from "react-router-dom";


import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ServicePage from "./pages/ServicePage";
import AboutPage from "./pages/AboutPage";
import ScrollToTop from "./Layout/ScrollToTop";
import PricingPage from "./pages/PricingPage";
import ContactPage from "./pages/ContactPage";


const App = () => {
  return (
    <>
       <Navbar />
       <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage/>} />
        <Route path="/contact" element={<ContactPage />} />

      
      </Routes>
      <Footer/>
    </>
  );
};

export default App;
