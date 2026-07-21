import React from 'react';
import { Lightbulb, Code, Network, Leaf } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import profileImg from '../assets/Sonal_Profile.png';
import './About.css';

const About = () => {
  const revealRef = useScrollReveal({ threshold: 0.2 });
  const skills = [
    { name: 'Programming: Python, C++, JS, SQL', icon: <Code size={16} /> },
    { name: 'AI: Machine Learning, CV', icon: <Lightbulb size={16} /> },
    { name: 'Embedded & IoT: ESP32, Sensors', icon: <Network size={16} /> },
    { name: 'Web Dev & Backend: Node.js, HTML/CSS', icon: <Code size={16} /> },
  ];

  return (
    <section className="section about-section" id="about" ref={revealRef}>
      <div className="container about-grid">
        
        <div className="about-image-wrapper animate-reveal">
          <div className="about-image-bg"></div>
          {/* Using a placeholder for the portfolio image, styled softly */}
          <div className="about-image-container glass">
            <img 
              src={profileImg}
              alt="Sonal Agnes S" 
              className="about-image"
            />
          </div>
        </div>

        <div className="about-content animate-reveal delay-200">
          <h2 className="text-h2">The Engineer Behind the Magic</h2>
          
          <div className="about-text">
            <p>
              I believe that technology shouldn't feel rigid or artificial. Instead, it should flow naturally into our lives like a soft breeze. As an AIoT Engineer, my passion lies in creating systems that are deeply technical yet inherently human and organic.
            </p>
            <p>
              My journey bridges the worlds of hardware, software, and artificial intelligence. I focus not just on building robust embedded systems, but on infusing them with warmth, empathy, and a touch of magic that makes them feel truly "alive."
            </p>
          </div>

          <div className="about-skills">
            {skills.map((skill, index) => (
              <div key={index} className="skill-tag">
                {skill.icon}
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
