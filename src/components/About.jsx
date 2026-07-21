import React from 'react';
import { Lightbulb, Code, Network, Leaf } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import profileImg from '../assets/Sonal_Profile.png';
import './About.css';

const About = () => {
  const revealRef = useScrollReveal({ threshold: 0.2 });

  const skills = ['Python', 'C++', 'JavaScript', 'SQL', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'TensorFlow', 'PyTorch', 'OpenCV', 'ESP32', 'Arduino', 'IoT', 'Edge AI'];

  return (
    <section className="section about-section" id="about" ref={revealRef}>
      <div className="container about-grid">
        
        <div className="about-image-wrapper animate-reveal">
          <div className="about-image-bg"></div>
          <div className="about-image-container glass">
            <img 
              src={profileImg}
              alt="Sonal Agnes S" 
              className="about-image"
            />
          </div>
        </div>

        <div className="about-content animate-reveal delay-200">
          <h2 className="text-h2">About Me</h2>
          
          <div className="about-text">
            <p className="text-muted">
              I am a passionate innovator and the Co-Founder of AIVON, where I lead the development of AI-powered wearable safety systems. My journey in tech spans embedded systems, frontend development, and artificial intelligence.
            </p>
            <p className="text-muted mt-4">
              I am driven by a desire to build solutions that have a real-world impact, whether it's enhancing rider safety, analyzing sports analytics, or leading a global network of IEEE ambassadors. I am constantly learning and pushing the boundaries of what's possible with AIoT.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-h3 mb-4" style={{fontSize: '1.2rem', marginBottom: '1rem'}}>Tech Stack & Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {skills.map((skill) => (
                <span key={skill} className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
