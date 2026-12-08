import React from 'react';
import { GraduationCap, Sparkles, Languages } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import profileImg from '../assets/Sonal_Profile.png';
import './About.css';

const About = () => {
  const revealRef = useScrollReveal({ threshold: 0.1 });

  const skillGroups = [
    {
      category: 'Programming',
      items: ['Python', 'C++', 'JavaScript', 'SQL'],
    },
    {
      category: 'AI / ML & Vision',
      items: ['Machine Learning', 'Deep Learning', 'YOLO', 'OpenCV', 'TensorFlow', 'PyTorch', 'NumPy', 'Data Analytics'],
    },
    {
      category: 'Web & Product Design',
      items: ['HTML', 'CSS', 'JavaScript', 'React', 'Framer', 'UI / UX Design', 'Design Thinking', 'Responsive Design'],
    },
    {
      category: 'Databases & IoT',
      items: ['MySQL', 'MongoDB', 'Firebase', 'ESP32', 'NodeMCU / ESP8266', 'Microcontrollers', 'Sensors', 'Node-RED'],
    },
    {
      category: 'Tools & Leadership',
      items: ['Git & GitHub', 'Power BI', '3DEXPERIENCE Lab', 'Project Management', 'Technical Documentation', 'Communication'],
    },
  ];

  const languages = [
    { name: 'English', level: 'Professional' },
    { name: 'Tamil', level: 'Native / Bilingual' },
    { name: 'Telugu', level: 'Native / Bilingual' },
  ];

  return (
    <section className="section about-section" id="about" ref={revealRef}>
      <div className="container about-grid">
        <div className="about-image-column animate-reveal">
          <div className="about-image-wrapper">
            <div className="about-image-bg"></div>
            <div className="about-image-container glass">
              <img
                src={profileImg}
                alt="Sonal Agnes S"
                className="about-image"
              />
            </div>
          </div>

          <div className="education-card glass mt-8">
            <div className="education-card-header">
              <GraduationCap size={20} />
              <span>Education</span>
            </div>
            <h3 className="education-school">Jeppiaar Institute of Technology</h3>
            <p className="education-degree">B.E. Computer Science &amp; Engineering (2024 – Jul 2028)</p>
            <div className="education-meta">
              <span className="education-cgpa">CGPA: 8.35 / 10 (up to 5th Sem)</span>
              <span>Tamil Nadu, India</span>
            </div>
          </div>

          <div className="education-card glass mt-4">
            <div className="education-card-header">
              <Languages size={18} />
              <span>Languages</span>
            </div>
            <div className="languages-list">
              {languages.map((lang) => (
                <div key={lang.name} className="language-item">
                  <span className="language-name">{lang.name}</span>
                  <span className="language-level">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="about-content animate-reveal delay-200">
          <span className="section-eyebrow">About Me</span>
          <h2 className="text-h2">Engineering with Purpose</h2>

          <div className="about-text">
            <p>
              I am a third-year B.E. Computer Science &amp; Engineering student (CGPA 8.35/10)
              based in Chengalpattu, Tamil Nadu, building across <strong>AI/ML</strong>,{' '}
              <strong>Computer Vision</strong>, <strong>IoT</strong>, and <strong>Web Development</strong>{' '}
              to turn ideas into practical systems that solve real-world problems.
            </p>
            <p>
              Currently, I am a Student Intern at <strong>TANCAM</strong> working with the{' '}
              <strong>AIVON × TANCAM</strong> initiative in the <strong>3DEXPERIENCE Lab</strong> on
              POC validation (3D modeling and thermal simulation), Design for Manufacturing (DFM)
              pilot trials, digital twin telemetry, and predictive AI modules — following internships at{' '}
              <strong>Madras Institute of Technology (MIT)</strong>,{' '}
              <strong>Universiti Sains Islam Malaysia (USIM)</strong>, and{' '}
              <strong>Jeppiaar Institute of Technology</strong>.
            </p>
            <p>
              In the IEEE and campus community, I serve as Vice-Chair of both the{' '}
              <strong>JIT IEEE Student Branch</strong> and <strong>JIT IEEE SSIT Student Chapter</strong>,
              Editor-in-Chief of the <strong>JIT IEEE Monthly Newsletter Editorial Board</strong>,
              and 2026 Ambassador Co-Lead for <strong>IEEE YESIST12</strong>.
            </p>
          </div>

          <div className="skills-wrapper">
            <div className="skills-heading">
              <Sparkles size={18} />
              <h3>Technical Stack</h3>
            </div>

            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div key={group.category} className="skill-group">
                  <div className="skill-group-label">{group.category}</div>
                  <div className="skill-pills">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill glass">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
