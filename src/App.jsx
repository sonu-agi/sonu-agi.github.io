import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      <Hero />
      <About />
      <Resume />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
