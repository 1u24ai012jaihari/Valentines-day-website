import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { LoveProvider } from './context/LoveContext';
import LandingPage from './pages/LandingPage';
import FortuneTeller from './pages/FortuneTeller';
import CompatibilityMatch from './pages/CompatibilityMatch';
import ScrollToMeet from './pages/ScrollToMeet';
import LoveLetter from './pages/LoveLetter';
import GrandReveal from './pages/GrandReveal';

function App() {
  return (
    <LoveProvider>
      <Router>
        <div className="App font-sans text-gray-900">
          <Routes>
            <Route path="/" element={<FortuneTeller />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/compatibility-match" element={<CompatibilityMatch />} />
            <Route path="/scroll-to-meet" element={<ScrollToMeet />} />
            <Route path="/love-letter" element={<LoveLetter />} />
            <Route path="/reveal" element={<GrandReveal />} />
          </Routes>
        </div>
        <Analytics />
      </Router>
    </LoveProvider>
  );
}

export default App;
