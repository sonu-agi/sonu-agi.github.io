import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import About from './components/About';
import Resume from './components/Resume';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="app-container">
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      {currentPage === 'home' ? (
        <main>
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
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
    </div>
  );
}

export default App;
