import React from 'react';
import { Cpu, Wind, Sparkles, Navigation } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Hero.css';

const Hero = ({ onOpenResume }) => {
  const revealRef = useScrollReveal();

  return (
    <section className="hero-section" id="home" ref={revealRef}>
      {/* Soft glowing ambient backgrounds */}
      <div className="hero-bg-accent hero-bg-1"></div>
      <div className="hero-bg-accent hero-bg-2"></div>
      <div className="hero-bg-accent hero-bg-3"></div>

      {/* Floating decorative icons */}
      <Sparkles size={48} className="floating-icon icon-1" />
      <Wind size={64} className="floating-icon icon-2" />
      <Cpu size={80} className="floating-icon icon-3" />

      <div className="container hero-content animate-reveal">
        <div className="hero-badge glass glass-hover animate-float delay-100">
          <Cpu size={18} />
          <span>AIoT Engineer</span>
        </div>
        
        <h1 className="text-h1 hero-title">
          Hi, I am <span className="hero-highlight">Sonal Agnes S</span>
        </h1>
        
        <p className="hero-desc text-body">
          Crafting intelligent, connected systems with a gentle touch. 
          I bridge the gap between rigorous engineering and human-centric design, 
          bringing a soft, breathable, and magical essence to the <br/>Artificial Intelligence of Things.
        </p>
        
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            Explore My Work
          </a>
          <button onClick={onOpenResume} className="btn-secondary glass glass-hover">
            View Full Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
