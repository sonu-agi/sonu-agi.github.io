import React, { useState } from 'react';
import { Trophy, Megaphone, BadgeCheck, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Achievements.css';

const Achievements = () => {
  const [activeCertCategory, setActiveCertCategory] = useState('All');
  const revealRef = useScrollReveal({ threshold: 0.08, triggerKey: activeCertCategory });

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
      title: 'Ignite India Certified Practice Venture (42 hrs)',
      detail:
        'Recognized for excellence and real-world impact by Wadhwani Global Entrepreneur / Wadhwani Foundation.',
      year: 'Apr 2026',
    },
    {
      title: 'Selected Participant – International Technical Bootcamp',
      detail: 'Universiti Sains Islam Malaysia (USIM) across AI/ML, Robotics, IoT & Data Science.',
      year: 'Jun 2025',
    },
    {
      title: 'IEEEXtreme 19.0 Global Programming Competition',
      detail: 'Competed with Team Brainiacs among 19,000+ participants worldwide in the 24-hour IEEE coding challenge.',
      year: 'Oct 2025',
    },
  ];

  const leadershipAndMarketing = [
    {
      role: 'Ambassador Co-Lead — Outreach & Campaigns',
      org: 'IEEE YESIST12 · Jan 2026 – Nov 2026',
      detail:
        'Supported outreach campaigns, ambassador onboarding, and community participation for IEEE YESIST12 2026.',
    },
    {
      role: 'Editor-in-Chief — Content & Editorial Marketing',
      org: 'JIT IEEE Monthly Newsletter Editorial Board · Oct 2025 – Present',
      detail:
        'Directing editorial strategy, content curation, technical storytelling, and monthly publication for the IEEE student community.',
    },
    {
      role: 'Vice-Chair — Chapter Operations & Events',
      org: 'JIT IEEE SB (Jan 2026 – Present) & JIT IEEE SSIT (Aug 2025 – Present)',
      detail:
        'Leading chapter strategy, speaker outreach, swearing-in ceremonies, and hands-on workshops like SMARTX BotCraft AI Assistant.',
    },
    {
      role: 'Co-Founder — Venture Pitching & Documentation',
      org: 'AIVON SOLUTIONS · Jan 2026 – Present',
      detail:
        'Driving pitch decks, technical documentation, partner networking, communications, and workflow integration for the AIVON × TANCAM initiative.',
    },
    {
      role: 'Innovation Ambassador — Campus Innovation',
      org: 'Innovation Ambassador Program · Completed Training & Certified',
      detail:
        'Completed structured Innovation Ambassador training and certification supporting ideation, entrepreneurship, and campus innovation initiatives.',
    },
    {
      role: 'Student Coordinator — Campus Clubs & Labs',
      org: 'Linguabridge Club (Nov 2025 – Present) & Intel Unnati Lab (Sep 2024 – Jun 2025)',
      detail:
        'Organizing peer communication events, coding sessions, and student-led AI/ML workshops at Jeppiaar Institute of Technology.',
    },
  ];

  const certCategories = [
    'All',
    'AI, ML & Agents',
    'Cloud, Data & Code',
    'Space, Hardware & Cyber',
    'Leadership & Venture',
  ];

  const certificates = [
    {
      title: 'Build a Document Retriever Search Engine with LangChain',
      issuer: 'Analytics Vidhya',
      date: 'Mar 2026',
      category: 'AI, ML & Agents',
    },
    {
      title: 'Building a Customized Newsletter AI Agent',
      issuer: 'Analytics Vidhya',
      date: 'Mar 2026',
      category: 'AI, ML & Agents',
    },
    {
      title: 'SMARTX – BotCraft: Building Intelligent AI Assistant',
      issuer: 'JIT IEEE SB × IEEE Biometrics Council × Here & Now AI',
      date: 'Nov 2025',
      category: 'AI, ML & Agents',
    },
    {
      title: 'N8N MasterClass Workshop',
      issuer: 'ScholarPeak & NeverLearn',
      date: 'Jul 2025',
      category: 'AI, ML & Agents',
    },
    {
      title: 'Intel Unnati AI / ML / DL Industrial Training',
      issuer: 'Intel',
      date: '2024',
      category: 'AI, ML & Agents',
    },
    {
      title: 'Machine Learning Training',
      issuer: 'Internshala Trainings',
      date: 'Dec 2024',
      category: 'AI, ML & Agents',
    },
    {
      title: 'Gen AI – SAWIT.AI Learnathon & Intro to ChatGPT',
      issuer: 'HCL GUVI',
      date: 'Oct 2024',
      category: 'AI, ML & Agents',
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services (AWS)',
      date: '2025',
      category: 'Cloud, Data & Code',
    },
    {
      title: 'Introduction to Programming Using Python',
      issuer: 'Microsoft',
      date: '2025',
      category: 'Cloud, Data & Code',
    },
    {
      title: 'Data Visualization Using Power BI',
      issuer: 'IEEE',
      date: '2024',
      category: 'Cloud, Data & Code',
    },
    {
      title: 'Python for Data Analytics',
      issuer: 'Jeppiaar Institute of Technology',
      date: 'Oct 2024',
      category: 'Cloud, Data & Code',
    },
    {
      title: 'SQL for Oracle Databases (Using Toad)',
      issuer: 'Course Certificate',
      date: '2025',
      category: 'Cloud, Data & Code',
    },
    {
      title: 'Data Analysis Using Excel & UI/UX for Beginners',
      issuer: 'Course Certificates',
      date: '2024',
      category: 'Cloud, Data & Code',
    },
    {
      title: 'Python, C & SQL Programming Basics',
      issuer: 'Coding Track Certificates',
      date: '2024 – 2025',
      category: 'Cloud, Data & Code',
    },
    {
      title: 'ISRO START – Space Science & Technology Awareness (19.5 hrs)',
      issuer: 'ISRO / IIRS Dehradun',
      date: 'Feb 2025',
      category: 'Space, Hardware & Cyber',
    },
    {
      title: 'IoT Intern Trainee Certification',
      issuer: 'Madras Institute of Technology (MIT)',
      date: 'Jun 2026',
      category: 'Space, Hardware & Cyber',
    },
    {
      title: 'Paper Presentation & PCB Digital Workshop (Takshashila 2025)',
      issuer: 'Chennai Institute of Technology (CIT)',
      date: 'Feb 2025',
      category: 'Space, Hardware & Cyber',
    },
    {
      title: 'IEEEXtreme 19.0 Programming Competition',
      issuer: 'IEEE (Team Brainiacs)',
      date: 'Oct 2025',
      category: 'Space, Hardware & Cyber',
    },
    {
      title: 'CyberSecurity MasterClass, Encryption Basics & Cyber Security',
      issuer: 'Masterclass & Security Modules',
      date: '2024 – 2025',
      category: 'Space, Hardware & Cyber',
    },
    {
      title: 'Innovation Ambassador Program Training',
      issuer: 'Innovation Ambassador Program',
      date: 'Certified',
      category: 'Leadership & Venture',
    },
    {
      title: 'Ignite India Certified Practice Venture (42 hrs)',
      issuer: 'Wadhwani Global Entrepreneur',
      date: 'Apr 2026',
      category: 'Leadership & Venture',
    },
    {
      title: 'Seminar on Leadership Development (TECHX JIT Madras)',
      issuer: 'IEEE CS SYP & JIT IEEE SB',
      date: 'Sep 2024',
      category: 'Leadership & Venture',
    },
    {
      title: 'Writing and Publication Workshop',
      issuer: 'JIT IEEE Student Branch',
      date: '2025',
      category: 'Leadership & Venture',
    },
    {
      title: 'USIM International Technology Bootcamp',
      issuer: 'Universiti Sains Islam Malaysia',
      date: 'Jun 2025',
      category: 'Leadership & Venture',
    },
  ];

  const visibleCertificates =
    activeCertCategory === 'All'
      ? certificates
      : certificates.filter((c) => c.category === activeCertCategory);

  return (
    <section className="section achievements-section" id="achievements" ref={revealRef}>
      <div className="container relative z-10">
        <div className="text-center mb-12 animate-reveal">
          <span className="section-eyebrow">Recognition, Leadership &amp; Credentials</span>
          <h2 className="text-h2">Leadership, Marketing &amp; Achievements</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            Awards won, global campaigns and editorial boards led, and 35+ certificates earned across AI, Cloud, Space, and Entrepreneurship.
          </p>
        </div>

        <div className="recognition-grid">
          <div className="recognition-column glass animate-reveal reveal-child">
            <div className="recognition-header">
              <div className="recognition-icon rose">
                <Trophy size={20} />
              </div>
              <h3>Honors, Expos &amp; Competitions</h3>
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
                <Megaphone size={20} />
              </div>
              <h3>Leadership, Marketing &amp; Community</h3>
            </div>
            <div className="recognition-list">
              {leadershipAndMarketing.map((item) => (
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
          <div className="certifications-top-row">
            <div className="certifications-header">
              <BadgeCheck size={20} />
              <h3>Certificate Vault (24 Highlighted from 35+ Earned)</h3>
            </div>
            <div className="cert-filters" role="tablist" aria-label="Filter certificates">
              {certCategories.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCertCategory === cat}
                  className={`cert-filter-btn ${activeCertCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCertCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="cert-vault-grid">
            {visibleCertificates.map((cert) => (
              <div key={cert.title} className="cert-vault-card">
                <div className="cert-vault-top">
                  <Star size={14} className="cert-star" />
                  <span className="cert-date">{cert.date}</span>
                </div>
                <div className="cert-vault-title">{cert.title}</div>
                <div className="cert-vault-issuer">{cert.issuer}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
