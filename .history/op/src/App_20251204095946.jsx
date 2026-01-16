// App.js (Alternative - Route-based splitting)
import React, { Suspense } from 'react';
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Static imports (छोटे components जो हमेशा चाहिए)
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy imports for routes
const HomePage = lazy(() => import('./pages/HomePage'));
const ServiceList = lazy(() => import('./pages/ServiceList'));
const SubservicePage = lazy(() => import('./pages/SubservicePage'));
const SubserviceDetail = lazy(() => import('./pages/SubserviceDetail'));
const Term = lazy(() => import('./pages/Term'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Cancel = lazy(() => import('./pages/Cancel'));
const Contact = lazy(() => import('./pages/Contact'));

// Loading component with better UI
const PageLoader = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-gray-50 z-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

function App() {
  useEffect(() => {
    // Your existing security code...
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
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