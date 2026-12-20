import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { EffectsProvider } from './context/EffectsContext';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EffectsPill } from './components/EffectsPill';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';

export const App: React.FC = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <EffectsProvider>
      <BrowserRouter>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070A0F]"
        >
          Skip to main content
        </a>

        {/* Subtle film-grain overlay */}
        <div aria-hidden="true" className="noise-overlay" />

        {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

        <CustomCursor />

        <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <Footer />
        </div>

        <EffectsPill />
      </BrowserRouter>
    </EffectsProvider>
  );
};

export default App;
