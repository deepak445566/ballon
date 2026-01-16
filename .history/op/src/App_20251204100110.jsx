// App.js
import React, { Suspense, lazy } from 'react';
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Static imports (छोटे components जो हमेशा चाहिए)
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy load सभी बड़े components
const Gallery = lazy(() => import('./components/Gallery'));
const ServiceList = lazy(() => import('./pages/ServiceList'));
const SubservicePage = lazy(() => import('./pages/SubservicePage'));
const SubserviceDetail = lazy(() => import('./pages/SubserviceDetail'));
const Mainservice = lazy(() => import('./components/Mainservice'));
const HeroSection = lazy(() => import('./components/HeroSection'));
const Review = lazy(() => import('./components/Review'));
const BirthdayDecoration = lazy(() => import('./components/BirthdayDecoration'));
const BabyShowerDecoration = lazy(() => import('./components/BabyShowerDecoration'));
const Anni = lazy(() => import('./components/Anni'));
const Term = lazy(() => import('./pages/Term'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Cancel = lazy(() => import('./pages/Cancel'));
const Contact = lazy(() => import('./pages/Contact'));

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-900">
    <div className="relative">
      <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white font-semibold">Loading...</span>
      </div>
    </div>
  </div>
);

// Home Component (lazy load के लिए)
const Home = lazy(() => Promise.resolve({
  default: () => (
    <>
      <HeroSection />
      <Gallery />
      <Mainservice />
      <BirthdayDecoration />
      <BabyShowerDecoration />
      <Anni />
      <Review />
    </>
  )
}));

function App() {
  useEffect(() => {
    // Dark mode class add करें
    document.documentElement.classList.add('dark');
    document.body.classList.add('bg-gray-900', 'text-white');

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
        document.body.innerHTML = `
          <div class="min-h-screen bg-gray-900 flex items-center justify-center">
            <div class="text-center p-8 border border-red-500 rounded-lg bg-gray-800">
              <h1 class="text-3xl font-bold text-red-500 mb-4">⚠️ Inspect Tool Disabled</h1>
              <p class="text-gray-300">Developer tools are not allowed on this site.</p>
            </div>
          </div>
        `;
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
      {/* Dark mode container */}
      <div className="min-h-screen bg-gray-900 text-white transition-colors duration-300">
        <Navbar />
        
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route 
              path="/" 
              element={
                <Suspense fallback={<LoadingSpinner />}>
                  <Home />
                </Suspense>
              } 
            />
            <Route path="/service" element={<ServiceList />} />
            <Route path="/service/:serviceId" element={<SubservicePage />} />
            <Route 
              path="/service/:serviceId/subservice/:subserviceId" 
              element={<SubserviceDetail />} 
            />
            <Route path='/term' element={<Term />} />
            <Route path='/privacy' element={<Privacy />} />
            <Route path='/cancel' element={<Cancel />} />
            <Route path='/contact' element={<Contact />} />
          </Routes>
        </Suspense>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;