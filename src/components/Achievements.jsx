import React from 'react';
import { Trophy, Users, BadgeCheck, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Achievements.css';

const Achievements = () => {
  const revealRef = useScrollReveal({ threshold: 0.08 });

  const awards = [
    {
      title: "Special Prize / 4th Place – TNWISE '26",
      detail:
        'Awarded Rs. 10,000 Innovation Award with Team AIVON for AIVON ShieldX – AIoT Smart Helmet (hosted by TANCAM — TIDCO & Dassault Systèmes, at Rajalakshmi Engineering College).',
      year: '2026',
    },
    {
      title: "3rd Place – SCIMIT '25 Project Expo",
      detail: 'Awarded for AI-Driven Basketball Analytics using Computer Vision (Python, YOLO, OpenCV).',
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
      role: 'Vice-Chair, JIT IEEE Student Branch (SB)',
      org: 'IEEE · Jan 2026 – Present',
      detail: 'Supporting technical events, student workshops, and engineering community initiatives at Jeppiaar Institute of Technology.',
    },
    {
      role: 'Vice-Chair, JIT IEEE SSIT Student Chapter',
      org: 'IEEE · Aug 2025 – Present',
      detail: 'Co-leading student chapter initiatives, technical sessions, and IEEE Society on Social Implications of Technology (SSIT) activities.',
    },
    {
      role: 'Editor-in-Chief, JIT IEEE Monthly Newsletter Editorial Board',
      org: 'IEEE · Oct 2025 – Present',
      detail: 'Leading editorial planning, content curation, and monthly newsletter publishing for the IEEE student community.',
    },
    {
      role: 'Ambassador Co-Lead',
      org: 'IEEE YESIST12 · Jan 2026 – Nov 2026',
      detail: 'Coordinated student outreach, campus engagement, and global participation across 250+ ambassadors in 40+ countries.',
    },
    {
      role: 'Student Coordinator, Linguabridge Club',
      org: 'Jeppiaar Institute of Technology · Nov 2025 – Present',
      detail: 'Coordinating Linguabridge Club sessions, student communication activities, and campus community engagement.',
    },
    {
      role: 'Student Coordinator, Intel Unnati Data-Centric Lab',
      org: 'Jeppiaar Institute of Technology · Sep 2024 – Jun 2025',
      detail: 'Coordinated student activities, peer learning, and AI/data-centric lab initiatives.',
    },
  ];

  const certifications = [
    'AWS Cloud Practitioner Essentials — Amazon Web Services (AWS)',
    'Introduction to Programming Using Python — Microsoft',
    'Intel Unnati AI/ML Industrial Training — Intel',
    'Machine Learning — Internshala Trainings (Dec 2024)',
    'Python for Data Analytics — Jeppiaar Institute of Technology (Oct 2024)',
    'SAWIT.AI Learnathon — HCL GUVI (Oct 2024)',
    'Data Analysis Using Excel & Encryption Basics',
  ];

  return (
    <section className="section achievements-section" id="achievements" ref={revealRef}>
      <div className="container relative z-10">
        <div className="text-center mb-12 animate-reveal">
          <span className="section-eyebrow">Recognition &amp; Community</span>
          <h2 className="text-h2">Achievements, Leadership &amp; Credentials</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            Competitions won, IEEE &amp; campus leadership boards served, and verified technical certifications.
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
              <h3>Volunteering &amp; Leadership</h3>
            </div>
            <div className="recognition-list">
              {leadership.map((item) => (
                <div key={item.role} className="recognition-item">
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
            <h3>Licenses, Certifications &amp; Training</h3>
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
