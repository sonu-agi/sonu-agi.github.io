import React, { useState } from 'react';
import { GraduationCap, Sparkles, Languages, Shuffle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import profileImg from '../assets/Sonal_Profile.png';
import './About.css';

const About = () => {
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const [questIndex, setQuestIndex] = useState(0);

  const sideQuests = [
    'Squinting at 3D thermal simulations & digital twins for AIVON ShieldX inside TANCAM.',
    'Teaching a YOLO model to track basketballs faster than I can dribble one.',
    'Testing whether ESP32 + Firebase still talks after three consecutive hardware rewires.',
    'Coordinating 250+ IEEE YESIST12 ambassadors across 40+ countries & plotting outreach campaigns.',
    'Editing the JIT IEEE Monthly Newsletter while pretending my sleep schedule is normal.',
    'Making myself vanish on camera with OpenCV HSV color masks just because I can.',
  ];

  const rollQuest = () => {
    setQuestIndex((prev) => (prev + 1) % sideQuests.length);
  };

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
          <span className="section-eyebrow">The Plot So Far</span>
          <h2 className="text-h2">Powered by Curiosity &amp; Mild Chaos</h2>

          <div className="about-text">
            <p>
              Okay, skipping the stiff corporate bio — I&apos;m Sonal, a third-year CSE student at
              JIT (holding an <strong>8.35/10 CGPA</strong> while running on sheer curiosity) who
              genuinely cannot stop turning random &ldquo;wait, what if we built this?&rdquo; thoughts
              into working <strong>AI/ML</strong>, <strong>Computer Vision</strong>,{' '}
              <strong>IoT</strong>, and <strong>Web</strong> builds.
            </p>
            <p>
              One week I&apos;m vanishing on webcam with an OpenCV <strong>InvisiCloak</strong> or
              teaching smart drones to track basketballs with YOLO; the next I&apos;m wiring ESP32
              sensors into <strong>AIVON ShieldX</strong> smart helmets, winning{' '}
              <strong>TNWISE &rsquo;26</strong>, and poking at 3D models, thermal simulations, and
              digital twins in the <strong>TANCAM 3DEXPERIENCE Lab</strong> (after internships at{' '}
              <strong>MIT</strong>, <strong>USIM Malaysia</strong>, and <strong>JIT</strong>).
            </p>
            <p>
              Because having free time sounded suspicious, I also ended up co-leading 250+ global
              ambassadors at <strong>IEEE YESIST12</strong>, Vice-Chairing both{' '}
              <strong>JIT IEEE SB &amp; SSIT</strong>, editing the{' '}
              <strong>IEEE Monthly Newsletter</strong>, and coordinating campus clubs — juggling ten
              things at once and pretending it was all part of a calm master plan.
            </p>
          </div>

          <div className="side-quest-box glass">
            <div className="side-quest-top">
              <span className="side-quest-label">Current Side-Quest Roulette</span>
              <button type="button" className="side-quest-btn" onClick={rollQuest}>
                <Shuffle size={14} />
                <span>Roll Chaos</span>
              </button>
            </div>
            <p className="side-quest-text">{sideQuests[questIndex]}</p>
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
