// App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Gallery from './components/Gallery';


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
      
        <Routes>
          <Route path="/" element={<>
          <Gallery/>
         
          
          </>}/>
          <Route path="/service" element={<ServiceList />} />
          <Route path="/service/:serviceId" element={<SubservicePage />} />
            <Route path="/service/:serviceId/subservice/:subserviceId" element={<SubserviceDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;