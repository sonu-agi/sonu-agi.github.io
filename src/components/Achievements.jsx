import React from 'react';
import { Trophy, Users, BadgeCheck, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Achievements.css';

const Achievements = () => {
  const revealRef = useScrollReveal({ threshold: 0.08 });

  const awards = [
    {
      title: "Special Prize / 4th Place – TNWISE '26",
      detail: 'Awarded Rs. 10,000 Innovation Award for AIVON ShieldX.',
      year: '2026',
    },
    {
      title: "3rd Place – SCIMIT '25 Project Expo",
      detail: 'Awarded for AI-Driven Basketball Analytics using Computer Vision.',
      year: '2025',
    },
    {
      title: 'Selected Participant – International Technical Bootcamp',
      detail: 'Universiti Sains Islam Malaysia (USIM) across AI/ML, Robotics, IoT & Data Science.',
      year: '2025',
    },
  ];

  const leadership = [
    {
      role: 'Vice-Chair',
      org: 'IEEE SB & IEEE SSIT Student Chapter, JIT',
      detail: 'Driving chapter technical programs, industry-academia sessions, and social-implications initiatives.',
    },
    {
      role: 'Ambassador Co-Lead',
      org: 'IEEE YESIST12 (2025 – 2026)',
      detail: 'Co-leading engagement across a global network of 250+ ambassadors in 40+ countries.',
    },
    {
      role: 'Editor-in-Chief',
      org: 'IEEE Monthly Newsletter Editorial Board',
      detail: 'Leading editorial curation, technical writing, and monthly IEEE community publications.',
    },
    {
      role: 'Student Coordinator',
      org: 'Intel Unnati Lab, Coding & Linguabridge Clubs',
      detail: 'Coordinating hands-on data-centric AI labs, coding initiatives, and peer learning communities.',
    },
  ];

  const certifications = [
    'AWS Cloud Practitioner Essentials',
    'Microsoft: Introduction to Programming Using Python',
    'Machine Learning Training (Internshala)',
    'Python for Data Analytics (JIT)',
    'Data Analysis Using Excel & Encryption Basics',
    'AI / ML Industrial Training (Intel UNNATI)',
  ];

  return (
    <section className="section achievements-section" id="achievements" ref={revealRef}>
      <div className="container relative z-10">
        <div className="text-center mb-12 animate-reveal">
          <span className="section-eyebrow">Recognition &amp; Community</span>
          <h2 className="text-h2">Achievements, Leadership &amp; Credentials</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            Competitions won, IEEE leadership boards served, and technical certifications completed through Dec 2026.
          </p>
        </div>

        <div className="recognition-grid">
          <div className="recognition-column glass animate-reveal reveal-child">
            <div className="recognition-header">
              <div className="recognition-icon rose">
                <Trophy size={20} />
              </div>
              <h3>Honors &amp; Awards</h3>
            </div>
            <div className="recognition-list">
              {awards.map((award) => (
                <div key={award.title} className="recognition-item">
                  <div className="recognition-item-top">
                    <h4>{award.title}</h4>
                    <span className="year-pill">{award.year}</span>
                  </div>
                  <p>{award.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="recognition-column glass animate-reveal reveal-child">
            <div className="recognition-header">
              <div className="recognition-icon blue">
                <Users size={20} />
              </div>
              <h3>Leadership &amp; Involvement</h3>
            </div>
            <div className="recognition-list">
              {leadership.map((item) => (
                <div key={item.role + item.org} className="recognition-item">
                  <div className="recognition-item-top">
                    <h4>{item.role}</h4>
                  </div>
                  <div className="recognition-org">{item.org}</div>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="certifications-panel glass animate-reveal reveal-child mt-8">
          <div className="certifications-header">
            <BadgeCheck size={20} />
            <h3>Certifications &amp; Training</h3>
          </div>
          <div className="certifications-pills">
            {certifications.map((cert) => (
              <div key={cert} className="cert-pill">
                <Star size={14} />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
