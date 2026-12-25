import React, { useEffect } from "react";
import Navbar from "./components/common/Navbar"
import Footer from "./components/common/Footer";
import { Routes, Route,useLocation } from "react-router";
//import {House} from 'lucide-react'
import NotFound from "./pages/NotFound";
import HomePage from "./pages/HomePage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
}

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100">
      <ScrollToTop/>
      <Navbar />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;
