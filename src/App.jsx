import React, { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="app-container">
      <Hero onOpenResume={() => setIsResumeOpen(true)} />
      <Projects />
      <Experience />
      <About />
      <Contact />
      <Resume isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}

export default App;
