import ContactHub from "./components/ContactHub/ContactHub";
import FloatingContact from "./components/FloatingContact/FloatingContact";

import BusinessPage from "./pages/BusinessPage";
import { useEffect, useState } from "react";
import Loader from "./components/Loader/Loader";
import Contact from "./pages/Contact";
import BackToTop from "./components/BackToTop/BackToTop";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import IceCream from "./pages/IceCream";
import Shoes from "./pages/Shoes";
import Footer from "./components/Footer/Footer";
import NotFound from "./pages/NotFound";
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ScrollProgress />
      <BackToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/contact" element={<Contact />} />
        
        <Route path="/:slug" element={<BusinessPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ContactHub />

      <Footer />
    </>
  );
}

export default App;