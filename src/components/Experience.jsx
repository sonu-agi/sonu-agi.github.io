import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Briefcase } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  const revealRef = useScrollReveal({ threshold: 0.1 });

  const experiences = [
    {
      role: 'Co-Founder | AI, Product Development',
      company: 'AIVON',
      date: 'Jan. 2026 – Present',
      location: 'Chennai, Tamil Nadu, India',
      description: 'Co-founded a Udyam-registered AIoT startup developing intelligent wearable safety systems for two-wheeler riders. Leading AI model development, backend integration, and technical documentation.'
    },
    {
      role: 'Ambassador Co-Lead',
      company: 'IEEE YESIST12',
      date: 'Jan. 2025 – Present',
      location: 'Remote',
      description: 'Co-lead engagement initiatives for a global network of 250+ ambassadors across 40+ countries. Coordinate outreach and represent IEEE YESIST12 at innovation events.'
    },
    {
      role: 'Frontend Web Developer',
      company: 'Jeppiaar Institute of Technology',
      date: 'Jan. 2025 – Present',
      location: 'Chennai, Tamil Nadu, India',
      description: 'Designed and developed responsive front-end interfaces supporting institutional digital platforms including the Transportation Portal and Research Laboratories.'
    },
    {
      role: 'Web Development Intern',
      company: 'Universiti Sains Islam Malaysia (USIM)',
      date: 'Jul. 2025 – Oct. 2025',
      location: 'Negeri Sembilan, Malaysia',
      description: 'Contributed to the Smart Trolley Tracker for Airport Baggage Trolleys at Kuala Lumpur International Airport Terminal 1 through front-end development.'
    }
  ];

  return (
    <section className="section experience-section" id="experience" ref={revealRef}>
      <div className="container relative z-10 animate-reveal reveal-child">
        
        <div className="experience-header text-center mb-12">
          <h2 className="text-h2">Work Experience</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            My professional journey and leadership roles in AI, Web Development, and Community Building.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item animate-reveal reveal-child">
              <div className="timeline-dot">
                <Briefcase size={20} className="timeline-icon" />
              </div>
              <div className="timeline-content glass glass-hover">
                <div className="timeline-date">{exp.date}</div>
                <h3 className="timeline-role">{exp.role}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <p className="timeline-location text-muted">{exp.location}</p>
                <p className="timeline-description mt-4">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
