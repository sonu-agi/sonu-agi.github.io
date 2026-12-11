import React from 'react';
import { Cpu, Wind, Sparkles, Github, Linkedin, ArrowRight, Terminal } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Hero.css';

const Hero = ({ onOpenResume, onOpenTerminal }) => {
  const revealRef = useScrollReveal();

  const highlights = [
    { label: 'B.E. CSE CGPA', value: '8.32 / 10' },
    { label: 'Current Lab', value: 'TANCAM × AIVON' },
    { label: 'Innovation Awards', value: "TNWISE '26 & SCIMIT '25" },
    { label: 'Earned Credentials', value: '35+ Verified Certs' },
  ];

  return (
    <section className="hero-section" id="home" ref={revealRef}>
      <div className="hero-bg-accent hero-bg-1"></div>
      <div className="hero-bg-accent hero-bg-2"></div>
      <div className="hero-bg-accent hero-bg-3"></div>

      <Sparkles size={44} className="floating-icon icon-1" />
      <Wind size={58} className="floating-icon icon-2" />
      <Cpu size={74} className="floating-icon icon-3" />

      <div className="container hero-content animate-reveal">
        <div className="hero-badges-row">
          <div className="hero-badge glass animate-float delay-100">
            <Cpu size={16} />
            <span>AI/ML • CV • AIoT (powered by 1 AM curiosity)</span>
          </div>
          <div className="hero-status-pill glass">
            <span className="status-dot"></span>
            <span>Student Intern @ TANCAM (AIVON × TANCAM)</span>
          </div>
        </div>

        <h1 className="text-h1 hero-title">
          Hi, I am <span className="hero-highlight">Sonal Agnes S</span>
        </h1>

        <p className="hero-desc text-body">
          Third-year B.E. CSE student (<strong>8.32/10 CGPA</strong>) turning slightly chaotic
          &ldquo;wait, what if we built this?&rdquo; ideas into working{' '}
          <strong>Computer Vision</strong>, <strong>AIoT software &amp; integration</strong>, and{' '}
          <strong>full-stack web</strong> systems — currently System Integrations Lead at{' '}
          <strong>AIVON SOLUTIONS</strong> and Vice-Chair of <strong>JIT IEEE SB &amp; SSIT</strong>.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            <span>Explore My Work</span>
            <ArrowRight size={18} />
          </a>
          <button onClick={onOpenResume} className="btn-secondary glass glass-hover">
            <span>View Full Resume</span>
          </button>
          <button
            onClick={onOpenTerminal}
            className="btn-terminal glass glass-hover"
            title="Shortcut: Ctrl + K"
          >
            <Terminal size={16} />
            <span>sonal.exe</span>
          </button>
          <div className="hero-social-pills">
            <a
              href="https://github.com/sonu-agi"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill glass glass-hover"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/sonal-agnes"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill glass glass-hover"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="hero-stats-grid">
          {highlights.map((item) => (
            <div key={item.label} className="hero-stat-card glass">
              <div className="hero-stat-value">{item.value}</div>
              <div className="hero-stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
