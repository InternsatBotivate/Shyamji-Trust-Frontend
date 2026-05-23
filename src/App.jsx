import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home/Home';
import ArjiForm from './pages/ArjiForm/ArjiForm';
import ScanPage from './pages/Scan/ScanPage';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Home />} />

        {/* Donation / Arji Form */}
        <Route path="/arji" element={<ArjiForm />} />

        {/* Gate entry QR scan verification */}
        <Route path="/scan/:orderId" element={<ScanPage />} />

        {/* Catch-all → home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;