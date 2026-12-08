import React from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';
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
      items: ['Machine Learning', 'Deep Learning', 'YOLO', 'OpenCV', 'TensorFlow', 'PyTorch', 'NumPy', 'Data Analysis'],
    },
    {
      category: 'Web Development',
      items: ['HTML', 'CSS', 'JavaScript', 'React', 'Frontend & Backend', 'Responsive Design', 'Framer'],
    },
    {
      category: 'Databases & IoT',
      items: ['MySQL', 'MongoDB', 'Firebase', 'ESP32', 'NodeMCU / ESP8266', 'Sensors', 'Node-RED'],
    },
    {
      category: 'Tools & Platforms',
      items: ['Git & GitHub', 'VS Code', 'Jupyter Notebook', 'Power BI', 'Excel', '3DEXPERIENCE Lab'],
    },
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
            <p className="education-degree">B.E. Computer Science &amp; Engineering (2024 – 2028)</p>
            <div className="education-meta">
              <span className="education-cgpa">CGPA: 8.35 / 10 (up to 4th Sem)</span>
              <span>Tamil Nadu, India</span>
            </div>
          </div>
        </div>

        <div className="about-content animate-reveal delay-200">
          <span className="section-eyebrow">About Me</span>
          <h2 className="text-h2">Engineering with Purpose</h2>

          <div className="about-text">
            <p>
              I am a third-year B.E. Computer Science &amp; Engineering student (CGPA 8.35/10)
              based in Chengalpattu, Tamil Nadu, with hands-on internship experience spanning
              <strong> AI/ML</strong>, <strong>Computer Vision</strong>, <strong>IoT</strong>, and
              <strong> Web Development</strong>.
            </p>
            <p>
              Currently, I serve as a Student Intern at <strong>TANCAM</strong> supporting the
              <strong> AIVON × TANCAM</strong> initiative inside the 3DEXPERIENCE Lab — working on
              proof-of-concept validation, thermal simulation, digital twin telemetry, and
              predictive AI modules following internships at <strong>MIT</strong>, <strong>USIM (Malaysia)</strong>,
              and <strong>Jeppiaar Institute of Technology</strong>.
            </p>
            <p>
              Beyond engineering labs, I co-lead 250+ global ambassadors at <strong>IEEE YESIST12</strong>,
              serve as Vice-Chair of the <strong>JIT IEEE SB &amp; SSIT Student Chapter</strong>, and edit
              the IEEE Monthly Newsletter.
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
