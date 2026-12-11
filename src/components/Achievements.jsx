import React, { useState } from 'react';
import { Trophy, Megaphone, BadgeCheck, Star, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Achievements.css';

const Achievements = () => {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const revealRef = useScrollReveal({ threshold: 0.08, triggerKey: showAllCerts });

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
      role: 'System Integrations Lead — Operations & Comms',
      org: 'AIVON SOLUTIONS · Jan 2026 – Present',
      detail:
        'Driving system integration, technical documentation, partner networking, communications, and workflow coordination for the AIVON × TANCAM initiative.',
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

  const featuredCertificates = [
    {
      title: 'ISRO START – Space Science & Technology Awareness (19.5 hrs)',
      issuer: 'ISRO / IIRS Dehradun',
      date: 'Feb 2025',
      tag: 'Space & STEM',
      note: '100% attendance because skipping an ISRO lecture felt mildly illegal.',
    },
    {
      title: 'Ignite India Certified Practice Venture (42 hrs)',
      issuer: 'Wadhwani Global Entrepreneur',
      date: 'Apr 2026',
      tag: 'Venture',
      note: '42 hours of wrestling chaotic startup pitches into an actual business plan.',
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services (AWS)',
      date: '2025',
      tag: 'Cloud',
      note: 'Learned cloud fundamentals so my apps stop surviving purely on localhost.',
    },
    {
      title: 'Innovation Ambassador Program Training',
      issuer: 'Innovation Ambassador Program',
      date: 'Certified',
      tag: 'Leadership',
      note: 'Officially certified to hype slightly unhinged student ideas into prototypes.',
    },
    {
      title: 'IoT Intern Trainee Certification',
      issuer: 'Madras Institute of Technology (MIT)',
      date: 'Jun 2026',
      tag: 'Embedded & IoT',
      note: 'Debugged enough jumper wires to respect hardware engineers forever.',
    },
    {
      title: 'Build a Document Retriever Search Engine with LangChain',
      issuer: 'Analytics Vidhya',
      date: 'Mar 2026',
      tag: 'AI & Agents',
      note: 'Built a semantic retriever because Ctrl+F simply lacked drama.',
    },
  ];

  const archiveGroups = [
    {
      group: 'AI, ML & Automation',
      items: [
        { title: 'Building a Customized Newsletter AI Agent', meta: 'Analytics Vidhya · Mar 2026' },
        { title: 'SMARTX – BotCraft: Building Intelligent AI Assistant', meta: 'JIT IEEE SB × IEEE Biometrics × Here & Now AI · Nov 2025' },
        { title: 'N8N MasterClass Workshop', meta: 'ScholarPeak & NeverLearn · Jul 2025' },
        { title: 'Intel Unnati AI / ML / DL Industrial Training', meta: 'Intel · 2024' },
        { title: 'Machine Learning Training', meta: 'Internshala Trainings · Dec 2024' },
        { title: 'Gen AI – SAWIT.AI Learnathon & Intro to ChatGPT', meta: 'HCL GUVI · Oct 2024' },
      ],
    },
    {
      group: 'Cloud, Data & Software',
      items: [
        { title: 'Introduction to Programming Using Python', meta: 'Microsoft · 2025' },
        { title: 'Data Visualization Using Power BI', meta: 'IEEE · 2024' },
        { title: 'Python for Data Analytics', meta: 'Jeppiaar Institute of Technology · Oct 2024' },
        { title: 'SQL for Oracle Databases (Using Toad)', meta: 'Course Certificate · 2025' },
        { title: 'Data Analysis Using Excel & UI/UX for Beginners', meta: 'Course Certificates · 2024' },
        { title: 'Python, C & SQL Programming Basics', meta: 'Coding Track Certificates · 2024 – 2025' },
      ],
    },
    {
      group: 'Engineering, Competitions & Security',
      items: [
        { title: 'IEEEXtreme 19.0 Programming Competition', meta: 'IEEE (Team Brainiacs) · Oct 2025' },
        { title: 'Paper Presentation & PCB Digital Workshop (Takshashila 2025)', meta: 'Chennai Institute of Technology · Feb 2025' },
        { title: 'CyberSecurity MasterClass, Encryption Basics & Cyber Security', meta: 'Security Modules · 2024 – 2025' },
      ],
    },
    {
      group: 'Leadership & International Programs',
      items: [
        { title: 'USIM International Technology Bootcamp', meta: 'Universiti Sains Islam Malaysia · Jun 2025' },
        { title: 'Seminar on Leadership Development (TECHX JIT Madras)', meta: 'IEEE CS SYP & JIT IEEE SB · Sep 2024' },
        { title: 'Writing and Publication Workshop', meta: 'JIT IEEE Student Branch · 2025' },
      ],
    },
  ];

  return (
    <section className="section achievements-section" id="achievements" ref={revealRef}>
      <div className="container relative z-10">
        <div className="text-center mb-12 animate-reveal">
          <span className="section-eyebrow">Plot Twists, Honors &amp; Paper Trails</span>
          <h2 className="text-h2">Leadership, Chaos &amp; Credentials</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            Proof that occasionally hyper-focusing on weird engineering ideas (while somehow collecting 35+ certificates along the way) actually pans out.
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
              <h3>Certifications — The Highlights Reel</h3>
            </div>
            <div className="cert-header-actions">
              <span className="cert-summary-pill">6 Pinned · 35+ Surviving in OneDrive</span>
              <a
                href="https://www.linkedin.com/in/sonal-agnes/details/certifications/"
                target="_blank"
                rel="noopener noreferrer"
                className="cert-verify-link"
              >
                <span>LinkedIn Receipts</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="cert-vault-grid">
            {featuredCertificates.map((cert) => (
              <div key={cert.title} className="cert-vault-card">
                <div className="cert-vault-top">
                  <span className="cert-tag-pill">
                    <Star size={12} className="cert-star" />
                    <span>{cert.tag}</span>
                  </span>
                  <span className="cert-date">{cert.date}</span>
                </div>
                <div className="cert-vault-title">{cert.title}</div>
                <div className="cert-vault-issuer">{cert.issuer}</div>
                {cert.note && <div className="cert-vault-note">{cert.note}</div>}
              </div>
            ))}
          </div>

          <div className="cert-archive-footer">
            <span className="cert-archive-note">
              Kept the top 6 up front so your scroll finger survives · 18 more workshops live in the drawer.
            </span>
            <button
              type="button"
              className="cert-archive-toggle-btn"
              onClick={() => setShowAllCerts((prev) => !prev)}
              aria-expanded={showAllCerts}
            >
              <span>{showAllCerts ? 'Tuck Archive Away' : 'Open the Rabbit-Hole Archive (18)'}</span>
              {showAllCerts ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
          </div>

          {showAllCerts && (
            <div className="cert-archive-grid">
              {archiveGroups.map((group) => (
                <div key={group.group} className="cert-archive-group">
                  <h4 className="cert-archive-group-title">{group.group}</h4>
                  <ul className="cert-archive-list">
                    {group.items.map((item) => (
                      <li key={item.title} className="cert-archive-item">
                        <span className="cert-archive-item-title">{item.title}</span>
                        <span className="cert-archive-item-meta">{item.meta}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
