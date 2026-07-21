import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import './Resume.css';

const Resume = ({ isOpen, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="resume-modal-close" onClick={onClose} aria-label="Close resume">
          <X size={24} />
        </button>
        
        <div className="resume-container">
          
          <div className="resume-header">
            <h2 className="resume-name">Sonal Agnes S</h2>
            <div className="resume-contact-info">
              sonalagnes.s@gmail.com | +91 96774 13220 | LinkedIn: /in/sonal-agnes | GitHub: /sonu-agi
            </div>
          </div>

          <h3 className="resume-section-title">Work Experience</h3>
          
          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">AIVON</span>
              <span className="resume-location">Chennai, Tamil Nadu, India</span>
            </div>
            <div className="resume-item-header">
              <span className="resume-role">Co-Founder | AI, Product Development & Technical Documentation</span>
              <span className="resume-date">Jan. 2026 – Present</span>
            </div>
            <ul className="resume-list">
              <li>Co-founded a Udyam-registered AIoT startup developing intelligent wearable safety systems for two-wheeler riders using embedded systems, AI, and IoT technologies.</li>
              <li>Lead AI model development, backend integration, and technical documentation while collaborating on product strategy, commercialization, and business planning.</li>
              <li>Developing AI-powered accident detection and cloud communication systems for an intelligent smart helmet platform.</li>
              <li>Author research papers, patent drafts, technical proposals, and startup documentation supporting innovation programs and funding opportunities.</li>
              <li>Represent AIVON in 10+ startup pitch sessions and contribute to participation in 15+ innovation competitions.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">IEEE YESIST12</span>
              <span className="resume-location">Remote</span>
            </div>
            <div className="resume-item-header">
              <span className="resume-role">Ambassador Co-Lead</span>
              <span className="resume-date">Jan. 2025 – Present</span>
            </div>
            <ul className="resume-list">
              <li>Co-lead engagement initiatives for a global network of 250+ ambassadors across 40+ countries.</li>
              <li>Coordinate ambassador outreach, collaboration, and student engagement activities.</li>
              <li>Represent IEEE YESIST12 at innovation events, conferences, and academic institutions.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Jeppiaar Institute of Technology</span>
              <span className="resume-location">Chennai, Tamil Nadu, India</span>
            </div>
            <div className="resume-item-header">
              <span className="resume-role">Frontend Web Developer</span>
              <span className="resume-date">Jan. 2025 – Present</span>
            </div>
            <ul className="resume-list">
              <li>Designed and developed responsive front-end interfaces supporting institutional digital platforms including Transportation Portal and Research Laboratories.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Universiti Sains Islam Malaysia (USIM)</span>
              <span className="resume-location">Negeri Sembilan, Malaysia</span>
            </div>
            <div className="resume-item-header">
              <span className="resume-role">Web Development Intern</span>
              <span className="resume-date">Jul. 2025 – Oct. 2025</span>
            </div>
            <ul className="resume-list">
              <li>Contributed to the Smart Trolley Tracker for Airport Baggage Trolleys at Kuala Lumpur International Airport Terminal 1 through front-end development.</li>
            </ul>
          </div>

          <h3 className="resume-section-title">Education</h3>
          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Jeppiaar Institute of Technology</span>
              <span className="resume-location">Sriperumbudur, Tamil Nadu, India</span>
            </div>
            <div className="resume-item-header">
              <span className="resume-role">Bachelor of Engineering (B.E.), Computer Science & Engineering | GPA: 8.3/10</span>
              <span className="resume-date">Expected May 2028</span>
            </div>
            <ul className="resume-list">
              <li>Vice Chair, IEEE Student Branch & IEEE SSIT Student Chapter</li>
              <li>Student Coordinator, Intel Unnati Data-Centric Laboratory</li>
            </ul>
          </div>

          <h3 className="resume-section-title">Skills & Certifications</h3>
          <div className="resume-skills">
            <strong>Programming:</strong> Python • C++ • JavaScript • SQL<br />
            <strong>Artificial Intelligence:</strong> Machine Learning • Deep Learning • Computer Vision • TensorFlow • PyTorch • OpenCV • NumPy<br />
            <strong>Embedded & IoT:</strong> ESP32 • Arduino • Microcontrollers • Sensors • Edge AI<br />
            <strong>Certifications:</strong> AWS Cloud Practitioner Essentials, Intel Unnati Industrial Training, Machine Learning (Internshala), Fundamentals of Generative AI (GUVI)
          </div>

          <h3 className="resume-section-title">Achievements & Extracurriculars</h3>
          <ul className="resume-list">
            <li><strong>Achievements:</strong> Winner – TNWISE 2026 (₹10,000 Innovation Award), Selected for International Technical Bootcamp at USIM.</li>
            <li><strong>Activities:</strong> Bharatanatyam, Event Hosting & Public Speaking, Technical Writing, Startup Pitching, Origami.</li>
          </ul>

        </div>
      </div>
    </div>
  );
};

export default Resume;
