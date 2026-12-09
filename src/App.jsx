import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import About from './components/About';
import Resume from './components/Resume';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import ChaosTerminal from './components/ChaosTerminal';

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="app-container">
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      {currentPage === 'home' ? (
        <main>
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenTerminal={() => setIsTerminalOpen(true)}
          />
          <Projects />
          <Experience />
          <Achievements />
          <About />
          <Contact />
        </main>
      ) : (
        <main>
          <Gallery onBackHome={() => setCurrentPage('home')} />
        </main>
      )}

      <Resume isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <ChaosTerminal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
    </div>
  );
}

export default App;
