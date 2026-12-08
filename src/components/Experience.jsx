import React from 'react';
import { Briefcase, Activity, GraduationCap, Monitor, MapPin, Code, Cpu, FlaskConical } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Experience.css';

const Experience = () => {
  const revealRef = useScrollReveal({ threshold: 0.08 });

  const experiences = [
    {
      role: 'Student Intern',
      company: 'Tamil Nadu Centre of Excellence for Advanced Manufacturing (TANCAM)',
      location: 'Chennai, Tamil Nadu',
      date: 'Sep 2026 – Present',
      description:
        'Supporting the AIVON × TANCAM initiative in the 3DEXPERIENCE Lab across POC validation, thermal simulation, and technical review. Contributing to DFM and pilot trials by refining digital twin telemetry, batch tooling tolerances, and predictive AI modules.',
      icon: <FlaskConical size={18} />,
      current: true,
    },
    {
      role: 'Co-Founder',
      company: 'AIVON',
      location: 'Chennai, India',
      date: 'Jan 2026 – Present',
      description:
        'Co-founded an Udyam-registered AIoT venture engineering AIVON ShieldX, a sensor-based accident-detection and emergency-response smart helmet for two-wheeler riders.',
      icon: <Activity size={18} />,
      current: true,
    },
    {
      role: 'Project Intern',
      company: 'Jeppiaar Institute of Technology',
      location: 'Chennai, Tamil Nadu',
      date: 'Jan 2025 – Dec 2026',
      description:
        'Built institutional web portals (transportation and campus information systems) using HTML, CSS, and JavaScript, and supported computer vision and applied engineering projects from design through implementation.',
      icon: <Monitor size={18} />,
    },
    {
      role: 'Internet of Things (IoT) Intern',
      company: 'Madras Institute of Technology (MIT)',
      location: 'Chennai, Tamil Nadu',
      date: 'Jun 2026',
      description:
        'Completed a technical internship in IoT architecture, embedded systems, sensor integration, and edge computing.',
      icon: <Cpu size={18} />,
    },
    {
      role: 'Web Developer Intern & Technical Bootcamp',
      company: 'Universiti Sains Islam Malaysia (USIM)',
      location: 'Hybrid / Malaysia',
      date: 'Jul 2025 – Oct 2025',
      description:
        'Built responsive web experiences using Framer and modern web workflows during a 4-month hybrid internship, and completed International Technical Bootcamp labs in AI/ML, Robotics, IoT, and Data Science (NodeMCU/ESP8266, Node-RED, TensorFlow Playground, Google AI Studio, Power BI).',
      icon: <Code size={18} />,
    },
    {
      role: 'Ambassador Co-Lead',
      company: 'IEEE YESIST12',
      location: 'Remote / Global',
      date: 'Jan 2025 – Present',
      description:
        'Co-leading global engagement initiatives for a network of 250+ ambassadors across 40+ countries promoting sustainable technology.',
      icon: <Briefcase size={18} />,
      current: true,
    },
    {
      role: 'AI / ML Industrial Training & Student Coordinator',
      company: 'Intel UNNATI Data-Centric Lab',
      location: 'Chennai, India',
      date: '2024 – 2025',
      description:
        'Completed technical training in Artificial Intelligence, Machine Learning, Deep Learning, and data-centric problem solving while coordinating student lab initiatives.',
      icon: <GraduationCap size={18} />,
    },
  ];

  return (
    <section className="section experience-section" id="experience" ref={revealRef}>
      <div className="container relative z-10">
        <div className="text-center mb-16 animate-reveal">
          <span className="section-eyebrow">Career &amp; Internships</span>
          <h2 className="text-h2">Experience Timeline</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            My journey across advanced manufacturing labs, AIoT startups, academic research, and international tech communities.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item animate-reveal reveal-child">
              <div className={`timeline-dot ${exp.current ? 'current' : ''}`}>
                {exp.icon}
              </div>
              <div className="timeline-content glass glass-hover">
                <div className="timeline-header-row">
                  <span className="timeline-date">{exp.date}</span>
                  {exp.current && <span className="timeline-current-badge">Active</span>}
                </div>
                <h3 className="timeline-role">{exp.role}</h3>
                <div className="timeline-company">{exp.company}</div>
                <div className="timeline-location flex items-center gap-1 mt-1 mb-4">
                  <MapPin size={14} />
                  <span>{exp.location}</span>
                </div>
                <p className="timeline-description">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
