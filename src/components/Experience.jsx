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
      location: 'Guindy, Tamil Nadu, India · Hybrid',
      date: 'Sep 2026 – Present',
      description:
        'Supporting the AIVON × TANCAM initiative primarily across software development, system integration, technical documentation, workflow coordination, networking, communications, and team leadership — assisting cross-functional pilot and operational execution.',
      icon: <FlaskConical size={18} />,
      current: true,
    },
    {
      role: 'System Integrations Lead',
      company: 'AIVON SOLUTIONS (AIVON ShieldX)',
      location: 'Chennai, India',
      date: 'Jan 2026 – Present',
      description:
        'Leading software-side data integration, testing, technical documentation, workflow coordination, and partner communications for AIVON SOLUTIONS (Udyam-registered AIoT startup), supporting AIVON ShieldX — winner of the TNWISE ’26 Special Prize / 4th Place (Rs. 10,000 Innovation Award).',
      icon: <Activity size={18} />,
      current: true,
    },
    {
      role: 'Project Intern',
      company: 'Jeppiaar Institute of Technology',
      location: 'Chennai, Tamil Nadu, India · On-site',
      date: 'Jan 2025 – Dec 2026',
      description:
        'Contributed to institutional web applications and portals (transportation and campus information systems) using HTML, CSS, and JavaScript, and built computer vision and applied engineering projects from design through implementation.',
      icon: <Monitor size={18} />,
    },
    {
      role: 'Internet of Things (IoT) Intern',
      company: 'Madras Institute of Technology (MIT)',
      location: 'Chennai, Tamil Nadu, India · Hybrid',
      date: 'Jun 2026',
      description:
        'Completed a hands-on technical internship covering IoT architecture, embedded systems, sensor integration, edge computing, and connected-device applications.',
      icon: <Cpu size={18} />,
    },
    {
      role: 'Web Developer Intern & Technical Bootcamp',
      company: 'Universiti Sains Islam Malaysia (USIM)',
      location: 'Hybrid',
      date: 'Jul 2025 – Oct 2025',
      description:
        'Built responsive web pages and UI/UX workflows using Framer during a 4-month hybrid internship, and completed USIM’s International Technical Bootcamp (2025) in AI/ML, Robotics, IoT, and Data Science (NodeMCU/ESP8266, Node-RED, TensorFlow Playground, Google AI Studio, Power BI).',
      icon: <Code size={18} />,
    },
    {
      role: 'Ambassador Co-Lead',
      company: 'IEEE YESIST12',
      location: 'Remote / Global',
      date: 'Jan 2026 – Nov 2026',
      description:
        'Coordinated student outreach, campus engagement, and community participation for IEEE YESIST12 2026.',
      icon: <Briefcase size={18} />,
    },
    {
      role: 'AI / ML Industrial Training & Student Coordinator',
      company: 'Intel UNNATI Data-Centric Lab (JIT)',
      location: 'Chennai, India',
      date: 'Sep 2024 – Jun 2025',
      description:
        'Completed technical training in Artificial Intelligence, Machine Learning, Deep Learning, and data-centric problem solving while coordinating peer learning and lab initiatives.',
      icon: <GraduationCap size={18} />,
    },
  ];

  return (
    <section className="section experience-section" id="experience" ref={revealRef}>
      <div className="container relative z-10">
        <div className="text-center mb-16 animate-reveal">
          <span className="section-eyebrow">The Plotline So Far</span>
          <h2 className="text-h2">Experience Timeline</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            How &ldquo;let me try Python for a weekend&rdquo; snowballed into manufacturing labs, AIoT startups, international bootcamps, and leading student tech communities.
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
