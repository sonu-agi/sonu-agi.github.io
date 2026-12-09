import React, { useState, useEffect } from 'react';
import {
  Shield,
  Eye,
  Sparkles,
  Globe,
  Navigation,
  Github,
  Linkedin,
  ArrowUpRight,
  Award,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const revealRef = useScrollReveal({ threshold: 0.08, triggerKey: activeFilter });

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const categories = ['All', 'AI & Vision', 'AIoT & Systems', 'Web & Systems'];

  const projects = [
    {
      id: 'aivon-shieldx',
      title: 'AIVON ShieldX – AIoT Smart Helmet',
      category: 'AIoT & Systems',
      badge: "TNWISE '26 ₹10,000 Award",
      accent: 'rose',
      icon: Shield,
      summary:
        'Sensor-based accident-detection and emergency-response smart helmet built with Team AIVON. Awarded Special Prize / 4th Place (Rs. 10,000) at TNWISE ’26 (hosted by TANCAM — TIDCO & Dassault Systèmes), where I drive software, integration, docs, workflows, and comms.',
      tags: ['Python', 'Firebase', 'System Integration', 'AIoT', 'Docs & Comms'],
      highlights: [
        'Led software and application-side data handling (Python & Firebase), system integration, testing, and debugging alongside the hardware team.',
        'Managed technical documentation, workflow coordination, networking, communications, and leadership support for the AIVON × TANCAM initiative.',
        'Secured Special Prize / 4th Place and Rs. 10,000 Innovation Award with Team AIVON at TNWISE ’26 (Rajalakshmi Engineering College, hosted by TANCAM).',
      ],
      githubUrl: 'https://github.com/sonu-agi',
    },
    {
      id: 'basketball-analytics',
      title: 'AI-Driven Smart Drones – Basketball Analytics',
      category: 'AI & Vision',
      badge: "3rd Place • SCIMIT '25",
      accent: 'blue',
      icon: Eye,
      summary:
        'Computer vision pipeline built to detect players and the ball from recorded footage and live feeds for tactical performance insights and event analysis.',
      tags: ['Python', 'YOLO', 'OpenCV', 'Computer Vision'],
      highlights: [
        'Prepared domain datasets and fine-tuned a pretrained YOLO detection model for fast-moving court environments.',
        'Tuned inference parameters for real-time player and ball tracking across recorded video and live feeds.',
        "Awarded 3rd Place at the SCIMIT '25 Project Expo for technical execution and applied sports analytics.",
      ],
      githubUrl: 'https://github.com/sonu-agi',
    },
    {
      id: 'invisicloak',
      title: 'InvisiCloak – Real-Time Computer Vision Effect',
      category: 'AI & Vision',
      badge: 'Computer Vision',
      accent: 'sage',
      icon: Sparkles,
      summary:
        'Real-time image-processing effect implementing background capture, target-color segmentation, morphological refinement, and dynamic frame replacement.',
      tags: ['Python', 'OpenCV', 'HSV Segmentation'],
      highlights: [
        'Captured clean static background frames and segmented target-color regions in HSV color space.',
        'Applied noise filtering and dynamic masking for smooth real-time frame replacement.',
      ],
      githubUrl: 'https://github.com/sonu-agi',
    },
    {
      id: 'jit-portals',
      title: 'Institutional Web Applications & Portals',
      category: 'Web & Systems',
      badge: 'JIT Production Web',
      accent: 'blue',
      icon: Globe,
      summary:
        'Institutional transportation and campus information web applications and portals engineered during the Jeppiaar Institute of Technology project internship.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
      highlights: [
        'Developed institutional web applications and portals, including transportation-related and campus information systems, using HTML, CSS, and JavaScript.',
        'Supported end-to-end delivery from UI design through testing and deployment.',
      ],
      githubUrl: 'https://github.com/sonu-agi',
    },
    {
      id: 'autonomous-logistics',
      title: 'AI Navigation Software for Autonomous Logistics',
      category: 'AI & Vision',
      badge: 'Autonomous Systems',
      accent: 'sage',
      icon: Navigation,
      summary:
        'AI-driven autonomous navigation algorithms and route optimization models for last-mile logistics with predictive analytics and telemetry tracking.',
      tags: ['Computer Vision', 'Machine Learning', 'Telemetry'],
      highlights: [
        'Designed route optimization and obstacle-aware navigation logic for autonomous last-mile delivery.',
        'Integrated telemetry monitoring and failsafe tracking pipelines.',
      ],
      githubUrl: 'https://github.com/sonu-agi',
    },
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section className="section projects-section" id="projects" ref={revealRef}>
      <div className="projects-bg-glow glow-1"></div>
      <div className="projects-bg-glow glow-2"></div>

      <div className="container relative z-10">
        <div className="projects-header text-center animate-reveal">
          <span className="section-eyebrow">Selected Works</span>
          <h2 className="text-h2">Projects &amp; Engineering Builds</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            Intelligent systems spanning Computer Vision, AIoT wearables, embedded telemetry, and web platforms.
          </p>

          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeFilter === cat}
                className={`project-filter-btn glass ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const IconComponent = project.icon;
            return (
              <article
                key={project.id}
                className={`project-card glass glass-hover animate-reveal reveal-child is-visible accent-${project.accent}`}
              >
                <div className="project-card-top">
                  <div className={`project-icon-wrapper accent-${project.accent}`}>
                    <IconComponent size={24} />
                  </div>
                  <span className="project-badge">
                    <Award size={13} />
                    <span>{project.badge}</span>
                  </span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.summary}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    className="project-detail-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={16} />
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-link"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={18} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-github-banner glass animate-reveal">
          <div>
            <h3>Explore Code &amp; Connect Online</h3>
            <p>
              Browse projects at <strong>github.com/sonu-agi</strong> or connect with me on{' '}
              <strong>www.linkedin.com/in/sonal-agnes</strong>.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href="https://www.linkedin.com/in/sonal-agnes"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary glass glass-hover"
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/sonu-agi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Github size={18} />
              <span>Visit GitHub</span>
            </a>
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="project-modal-card glass" onClick={(e) => e.stopPropagation()}>
            <button
              className="project-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>

            <span className="project-badge mb-4">
              <Award size={13} />
              <span>{selectedProject.badge}</span>
            </span>

            <h3 id="project-modal-title" className="project-modal-title">
              {selectedProject.title}
            </h3>
            <p className="project-modal-summary">{selectedProject.summary}</p>

            <h4 className="project-modal-subtitle">Key Engineering Contributions</h4>
            <ul className="project-modal-list">
              {selectedProject.highlights.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="project-tags mt-4">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-modal-footer">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Github size={17} />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
