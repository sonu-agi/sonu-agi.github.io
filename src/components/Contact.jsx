import React from 'react';
import { Mail, MapPin, Linkedin, Github } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const Contact = () => {
  const revealRef = useScrollReveal({ threshold: 0.2 });
  return (
    <section className="section contact-section" id="contact" ref={revealRef}>
      <div className="container relative z-10">
        <div className="contact-card glass animate-reveal">
          <div className="contact-bg-glow"></div>
          
          <div className="contact-grid">
            <div className="contact-info">
              <h2 className="text-h2">Let's Connect</h2>
              <p className="text-body mb-8">
                Whether you're looking to collaborate on an intelligent system, 
                discuss the future of AIoT, or just say hello — my inbox is always open.
              </p>
              
              <div className="contact-links">
                <a href="mailto:sonalagnes.s@gmail.com" className="contact-link-item group">
                  <div className="contact-icon-wrapper">
                    <Mail size={20} />
                  </div>
                  <span>sonalagnes.s@gmail.com</span>
                </a>
                
                <div className="contact-link-item">
                  <div className="contact-icon-wrapper">
                    <MapPin size={20} />
                  </div>
                  <span>Chennai, Tamil Nadu, India</span>
                </div>
              </div>
              
              <div className="social-links mt-8">
                <a href="www.linkedin.com/in/sonal-agnes" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                  <Linkedin size={22} />
                </a>
                <a href="https://github.com/sonu-agi" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                  <Github size={22} />
                </a>
              </div>
            </div>
            
            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input type="text" id="name" className="form-input" placeholder="Your name" />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" id="email" className="form-input" placeholder="Your email" />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea id="message" rows="4" className="form-input form-textarea" placeholder="How can we build something magical together?"></textarea>
                </div>
                
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <footer className="footer pt-12 text-center text-[var(--color-text-muted)] text-sm mt-12 border-t border-[rgba(0,0,0,0.05)]">
          <p>Designed and built with a gentle touch.</p>
          <p className="mt-2">© {new Date().getFullYear()} Sonal Agnes S.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
