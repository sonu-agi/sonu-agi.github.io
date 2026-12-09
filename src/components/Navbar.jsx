import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Terminal } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onOpenResume, onOpenTerminal, currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Projects', href: '#projects', id: 'projects', isPage: false },
    { name: 'Experience', href: '#experience', id: 'experience', isPage: false },
    { name: 'Achievements', href: '#achievements', id: 'achievements', isPage: false },
    { name: 'About', href: '#about', id: 'about', isPage: false },
    { name: 'Highlights', href: '#gallery', id: 'gallery', isPage: true },
    { name: 'Contact', href: '#contact', id: 'contact', isPage: false },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (currentPage !== 'home') return;
      const scrollPos = window.scrollY + 140;
      const sectionIds = ['home', 'projects', 'experience', 'achievements', 'about', 'contact'];
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleNavClick = (e, link) => {
    e.preventDefault();
    if (link.isPage) {
      onNavigate('gallery');
      setIsMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentPage !== 'home') {
      onNavigate('home');
      setIsMobileMenuOpen(false);
      setTimeout(() => {
        const element = document.querySelector(link.href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      setIsMobileMenuOpen(false);
      const element = document.querySelector(link.href);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (currentPage !== 'home') {
      onNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isLinkActive = (link) => {
    if (link.isPage) return currentPage === 'gallery';
    return currentPage === 'home' && activeSection === link.id;
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={handleLogoClick}>
          Sonal Agnes S
        </a>

        <div className="navbar-links">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`navbar-link ${isLinkActive(link) ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, link)}
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={onOpenTerminal}
            className="navbar-terminal-btn"
            title="Open interactive terminal (Ctrl+K)"
            aria-label="Open interactive terminal"
          >
            <Terminal size={14} />
            <span>sonal.exe</span>
          </button>
          <button
            onClick={onOpenResume}
            className="navbar-resume-btn"
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-links">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`mobile-link ${isLinkActive(link) ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, link)}
            >
              {link.name}
            </a>
          ))}
        </div>
        <button
          className="mobile-terminal-btn"
          onClick={() => {
            setIsMobileMenuOpen(false);
            onOpenTerminal();
          }}
        >
          <Terminal size={16} />
          <span>Launch sonal.exe</span>
        </button>
        <button
          className="mobile-resume-btn"
          onClick={() => {
            setIsMobileMenuOpen(false);
            onOpenResume();
          }}
        >
          <FileText size={16} />
          <span>View Full Resume</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
