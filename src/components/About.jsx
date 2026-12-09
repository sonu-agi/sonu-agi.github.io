import React, { useState } from 'react';
import { GraduationCap, Sparkles, Languages, Shuffle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import profileImg from '../assets/Sonal_Profile.png';
import './About.css';

const About = () => {
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const [questIndex, setQuestIndex] = useState(0);

  const sideQuests = [
    'Coordinating software, integration, docs, workflows, and comms for AIVON × TANCAM.',
    'Training YOLOv11 + PyTorch LSTM pipelines so Neerva Vision spots water distress faster.',
    'Teaching a YOLO model to track basketballs faster than I can dribble one.',
    'Testing whether Python + Firebase telemetry still behaves after three back-to-back workflow tweaks.',
    'Coordinating 250+ IEEE YESIST12 ambassadors across 40+ countries & plotting outreach campaigns.',
    'Editing the JIT IEEE Monthly Newsletter while pretending my sleep schedule is normal.',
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
      category: 'Tools, Workflows & Leadership',
      items: ['Git & GitHub', 'Power BI', 'System Integration', 'Workflow Coordination', 'Technical Documentation', 'Networking & Comms', 'Project Management'],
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
              One week I&apos;m building edge AI drowning-detection pipelines in{' '}
              <strong>Neerva Vision</strong> or teaching smart drones to track basketballs with
              YOLO; the next I&apos;m shipping civic analytics in <strong>CivicIntel AI</strong> or
              handling software, system integration, technical docs, workflows, networking, and
              comms for <strong>AIVON &times; TANCAM</strong> and <strong>AIVON ShieldX</strong>{' '}
              (after winning <strong>TNWISE &rsquo;26</strong> and surviving internships at{' '}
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
