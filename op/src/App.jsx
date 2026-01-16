// App.js
import React, { useState } from 'react';
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Gallery from './components/Gallery';
import ServiceList from './pages/ServiceList';
import SubservicePage from './pages/SubservicePage';
import SubserviceDetail from './pages/SubserviceDetail';
import Mainservice from './components/Mainservice';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Review from './components/Review';
import BirthdayDecoration from './components/BirthdayDecoration';
import BabyShowerDecoration from './components/BabyShowerDecoration';
import Anni from './components/Anni';
import Footer from './components/Footer';
import Term from './pages/Term';
import Privacy from './pages/Privacy';
import Cancel from './pages/Cancel';
import Contact from './pages/Contact';


function App() {
   useEffect(() => {
    // Disable Right-Click
    const disableRightClick = (e) => e.preventDefault();
    document.addEventListener("contextmenu", disableRightClick);

    // Disable F12 / Ctrl+Shift+I / Ctrl+Shift+J / Ctrl+U
    const disableKey = (e) => {
      if (
        e.keyCode === 123 || // F12
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.shiftKey && e.key === "J") ||
        (e.ctrlKey && e.key === "U")
      ) {
        e.preventDefault();
        return false;
      }
    };
    document.addEventListener("keydown", disableKey);

    // DevTools Detection
    const detectDevTools = setInterval(() => {
      const threshold = 160;
      if (
        window.outerHeight - window.innerHeight > threshold ||
        window.outerWidth - window.innerWidth > threshold
      ) {
        document.body.innerHTML =
          "<h1 style='text-align:center;margin-top:20%;color:red;'>⚠️ Inspect Disabled</h1>";
      }
    }, 1000);

    return () => {
      document.removeEventListener("contextmenu", disableRightClick);
      document.removeEventListener("keydown", disableKey);
      clearInterval(detectDevTools);
    };
  }, []);
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
      <Navbar/>
        <Routes>
          <Route path="/" element={<>
          <HeroSection/>
          <Gallery/>
         <Mainservice/>
       
         <BirthdayDecoration/>
          <BabyShowerDecoration/>
          <Anni/>
            <Review/>
          </>}/>
          <Route path="/service" element={<ServiceList />} />
          <Route path="/service/:serviceId" element={<SubservicePage />} />
            <Route path="/service/:serviceId/subservice/:subserviceId" element={<SubserviceDetail />} />
            <Route path='/term' element={<Term/>}/>
            <Route path='/privacy' element={<Privacy/>}/>
            <Route path='/cancel' element={<Cancel/>}/>
            <Route path='/contact' element={<Contact/>}/>
        </Routes>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;