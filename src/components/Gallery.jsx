import React, { useState } from 'react';
import {
  LayoutGrid,
  List,
  ChevronLeft,
  FlaskConical,
  Trophy,
  Globe2,
  Cpu,
  ArrowLeft,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Gallery.css';

const Gallery = ({ onBackHome }) => {
  const [viewMode, setViewMode] = useState('grid');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const revealRef = useScrollReveal({
    threshold: 0.05,
    triggerKey: `${selectedItem ? selectedItem.id : 'list'}-${activeCategory}`,
  });

  const categories = ['All', 'Labs & Startups', 'Awards & Expos', 'Global & IEEE'];

  const milestones = [
    {
      id: 'tancam-aivon',
      title: 'AIVON × TANCAM — Software, Docs & Integration',
      category: 'Labs & Startups',
      date: 'Sep 2026 – Present',
      accent: 'rose',
      icon: FlaskConical,
      description:
        'Driving software, system integration, technical documentation, workflows, networking, and communications for the AIVON × TANCAM initiative.',
      details:
        'As a Student Intern at the Tamil Nadu Centre of Excellence for Advanced Manufacturing (TANCAM) in Guindy, I support the AIVON × TANCAM initiative on the software, integration, documentation, networking, communications, leadership, and workflow coordination side.',
      highlights: [
        'Handling software development, Python/Firebase data integration, and application-side workflows.',
        'Authoring technical documentation, coordinating cross-functional team workflows, and supporting operational execution.',
        'Managing partner networking, communications, and leadership coordination across AIVON SOLUTIONS and TANCAM.',
      ],
      tags: ['AIVON × TANCAM', 'Software & Integration', 'Technical Docs', 'Comms & Leadership'],
    },
    {
      id: 'tnwise-2026',
      title: "TNWISE '26 Innovation Award — AIVON ShieldX",
      category: 'Awards & Expos',
      date: '2026',
      accent: 'blue',
      icon: Trophy,
      description:
        'Special Prize / 4th Place and Rs. 10,000 Innovation Award with Team AIVON for AIVON ShieldX.',
      details:
        'Team AIVON secured 4th Place / Special Prize and a Rs. 10,000 Innovation Award at TNWISE ’26 (hosted by TANCAM — a joint initiative by TIDCO and Dassault Systèmes — at Rajalakshmi Engineering College) for AIVON ShieldX, an AIoT smart helmet for real-time accident detection and emergency response.',
      highlights: [
        'Contributed to software integration, testing, debugging, documentation, and team coordination alongside hardware prototyping.',
        'Built sensor-to-application data handling with Python and Firebase for real-time emergency dispatch.',
        'Recognized among top engineering innovations for two-wheeler road safety.',
      ],
      tags: ['AIVON ShieldX', 'Python & Firebase', 'Integration', 'TNWISE ’26'],
    },
    {
      id: 'ieee-leadership',
      title: 'IEEE YESIST12, JIT IEEE SB & SSIT Leadership',
      category: 'Global & IEEE',
      date: 'Aug 2025 – Present',
      accent: 'sage',
      icon: Globe2,
      description:
        'Serving as Vice-Chair (JIT IEEE SB & SSIT), Editor-in-Chief (Monthly Newsletter), and IEEE YESIST12 2026 Ambassador Co-Lead.',
      details:
        'Active technical leadership across IEEE and campus communities: Vice-Chair of JIT IEEE SSIT Student Chapter (Aug 2025 – Present), Vice-Chair of JIT IEEE Student Branch (Jan 2026 – Present), Editor-in-Chief of the JIT IEEE Monthly Newsletter Editorial Board (Oct 2025 – Present), and Ambassador Co-Lead for IEEE YESIST12 (Jan – Nov 2026).',
      highlights: [
        'Coordinated student outreach and global engagement for IEEE YESIST12 2026 across 250+ ambassadors in 40+ countries.',
        'Co-leading technical sessions, student workshops, and IEEE SSIT community initiatives at JIT.',
        'Leading editorial planning, content curation, and monthly newsletter publishing, alongside Linguabridge & Intel Unnati coordination.',
      ],
      tags: ['IEEE YESIST12', 'JIT IEEE SB & SSIT', 'Editor-in-Chief', 'Linguabridge'],
    },
    {
      id: 'scimit-25',
      title: "SCIMIT '25 Project Expo — 3rd Place",
      category: 'Awards & Expos',
      date: '2025',
      accent: 'rose',
      icon: Trophy,
      description:
        'Awarded 3rd Place for AI-Driven Smart Drones for Basketball Analytics using Computer Vision.',
      details:
        'Engineered a real-time computer vision pipeline capable of detecting players and the basketball from recorded footage and live feeds for performance and tactical event analysis.',
      highlights: [
        'Prepared custom datasets and fine-tuned a pretrained YOLO object detection model.',
        'Tuned inference parameters for accurate tracking in fast-paced sports footage.',
        'Secured 3rd Place at the SCIMIT ’25 Project Expo.',
      ],
      tags: ['YOLO', 'OpenCV', 'Computer Vision', 'Sports Analytics'],
    },
    {
      id: 'usim-mit',
      title: 'USIM International Bootcamp & MIT IoT Internship',
      category: 'Labs & Startups',
      date: '2025 – Jun 2026',
      accent: 'blue',
      icon: Cpu,
      description:
        'Cross-border technical bootcamp with Universiti Sains Islam Malaysia and embedded IoT internship at MIT.',
      details:
        'Completed a 4-month hybrid Web Developer internship and International Technical Bootcamp (2025) with USIM, followed by an IoT architecture and embedded systems internship at Madras Institute of Technology (MIT) in June 2026.',
      highlights: [
        'Built responsive web workflows in Framer during the USIM hybrid internship (Jul – Oct 2025).',
        'Completed international labs in AI/ML, Robotics, IoT, and Data Science using NodeMCU/ESP8266, Node-RED, TensorFlow Playground, Google AI Studio, and Power BI.',
        'Deepened embedded sensor integration and edge computing foundations at MIT (Jun 2026).',
      ],
      tags: ['USIM Malaysia', 'MIT Chennai', 'NodeMCU', 'Power BI'],
    },
  ];

  const filteredMilestones =
    activeCategory === 'All'
      ? milestones
      : milestones.filter((item) => item.category === activeCategory);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedItem) {
    const DetailIcon = selectedItem.icon;
    return (
      <section className="section gallery-section" id="gallery" ref={revealRef}>
        <div className="container relative z-10">
          <button
            className="back-button glass glass-hover"
            onClick={() => setSelectedItem(null)}
          >
            <ChevronLeft size={18} />
            <span>Back to Highlights</span>
          </button>

          <article className="sub-page-content glass animate-reveal is-visible">
            <div className="sub-page-header">
              <div className={`milestone-icon-box accent-${selectedItem.accent}`}>
                <DetailIcon size={28} />
              </div>
              <div>
                <div className="milestone-meta">
                  <span className="milestone-cat">{selectedItem.category}</span>
                  <span className="milestone-date">
                    <Calendar size={14} />
                    {selectedItem.date}
                  </span>
                </div>
                <h2 className="text-h2" style={{ marginBottom: 0 }}>
                  {selectedItem.title}
                </h2>
              </div>
            </div>

            <p className="text-body mt-4">{selectedItem.details}</p>

            <h3 className="detail-highlights-title">Key Highlights</h3>
            <ul className="detail-highlights-list">
              {selectedItem.highlights.map((point, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={18} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="milestone-tags mt-8">
              {selectedItem.tags.map((tag) => (
                <span key={tag} className="milestone-tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section className="section gallery-section" id="gallery" ref={revealRef}>
      <div className="container relative z-10">
        <div className="gallery-top-nav animate-reveal is-visible">
          {onBackHome && (
            <button className="back-button glass glass-hover" onClick={onBackHome}>
              <ArrowLeft size={17} />
              <span>Back to Portfolio</span>
            </button>
          )}
        </div>

        <div className="section-header text-center mb-8 animate-reveal is-visible">
          <span className="section-eyebrow">Milestones &amp; Events</span>
          <h2 className="text-h2">Highlights &amp; Journey</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            Key labs, innovation awards, international bootcamps, and IEEE leadership milestones through Dec 2026.
          </p>
        </div>

        <div className="gallery-toolbar mb-8 animate-reveal is-visible">
          <div className="gallery-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`gallery-filter-btn glass ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="view-toggle glass">
            <button
              className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              aria-label="List view"
            >
              <List size={18} />
            </button>
          </div>
        </div>

        <div className={`gallery-container ${viewMode}`}>
          {filteredMilestones.map((item) => {
            const IconComp = item.icon;
            return (
              <article
                key={item.id}
                className={`gallery-item glass glass-hover cursor-pointer accent-${item.accent}`}
                onClick={() => handleItemClick(item)}
              >
                <div className={`milestone-icon-box accent-${item.accent}`}>
                  <IconComp size={24} />
                </div>
                <div className="item-content">
                  <div className="milestone-meta">
                    <span className="milestone-cat">{item.category}</span>
                    <span className="milestone-date">{item.date}</span>
                  </div>
                  <h3 className="item-title">{item.title}</h3>
                  <p className="item-desc">{item.description}</p>
                  <div className="milestone-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="milestone-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
