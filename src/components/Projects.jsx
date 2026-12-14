import React, { useState, useEffect } from 'react';
import {
  Shield,
  Waves,
  Eye,
  Building2,
  QrCode,
  PenLine,
  SlidersHorizontal,
  Globe,
  Github,
  Linkedin,
  ArrowUpRight,
  ExternalLink,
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
        'Sensor-based accident-detection and emergency-response smart helmet built with Team AIVON. Awarded Special Prize / 4th Place (Rs. 10,000) at TNWISE ’26 (hosted by TANCAM — TIDCO & Dassault Systèmes), where I lead system integration, software, docs, and workflows.',
      problem:
        'Two-wheeler accident victims often lose critical response minutes when incapacitated or isolated without automated telemetry and alert routing.',
      pipeline: ['Helmet Sensors', 'Python Data Handling', 'Firebase Sync', 'Emergency Dispatch'],
      outcome:
        'Awarded Special Prize / 4th Place (Rs. 10,000 Innovation Award) at TNWISE ’26 and progressed into the AIVON × TANCAM incubation track.',
      tags: ['Python', 'Firebase', 'System Integration', 'AIoT', 'Docs & Comms'],
      highlights: [
        'Led software and application-side data handling (Python & Firebase), system integration, testing, and debugging alongside the hardware team.',
        'Managed technical documentation, workflow coordination, networking, communications, and leadership support for the AIVON × TANCAM initiative.',
        'Secured Special Prize / 4th Place and Rs. 10,000 Innovation Award with Team AIVON at TNWISE ’26 (Rajalakshmi Engineering College, hosted by TANCAM).',
      ],
      githubUrl: null,
    },
    {
      id: 'neerva-vision',
      title: 'Neerva Vision – Edge AI Drowning Detection',
      category: 'AI & Vision',
      badge: 'Public Repo • Edge AI',
      accent: 'blue',
      icon: Waves,
      summary:
        'Real-time Edge AI computer vision pipeline for autonomous water rescue: combines OpenCV LAB-CLAHE preprocessing, fine-tuned YOLOv11 + BoT-SORT tracking, PyTorch LSTM temporal sequence analysis, and Firebase Cloud Messaging alerts.',
      problem:
        'Pool and coastal surveillance cameras suffer from harsh water glare and missed struggling swimmers when relying on single-frame object detection alone.',
      pipeline: ['OpenCV LAB-CLAHE', 'YOLOv11 + BoT-SORT', 'PyTorch LSTM (30f)', 'Firebase Buoy Alert'],
      outcome:
        'Delivered an end-to-end Raspberry Pi 5 / Jetson-ready rescue alerting pipeline with automated lifeguard FCM notifications and buoy coordinate dispatch.',
      media: [
        { src: './media/neerva-cover.jpg', caption: 'Autonomous Rescue Buoy Hardware Concept' },
        { src: './media/neerva-architecture.jpg', caption: 'Edge AI Detection, LSTM & Firebase Alert Pipeline' },
      ],
      tags: ['Python', 'YOLOv11', 'PyTorch LSTM', 'OpenCV', 'Firebase FCM'],
      highlights: [
        'Preprocesses water video feeds with Gaussian noise reduction and LAB-space CLAHE normalization for glare and low-light robustness.',
        'Pairs custom fine-tuned YOLOv11 weights (drowning_best.pt) and BoT-SORT tracking with a 30-frame PyTorch LSTM sequence classifier.',
        'Dispatches emergency lifeguard notifications via Firebase Cloud Messaging and local coordinates to an autonomous rescue buoy.',
      ],
      githubUrl: 'https://github.com/sonu-agi/Neerva-vision',
    },
    {
      id: 'basketball-analytics',
      title: 'AI-Driven Smart Drones – Basketball Analytics',
      category: 'AI & Vision',
      badge: "3rd Place • SCIMIT '25",
      accent: 'sage',
      icon: Eye,
      summary:
        'Computer vision pipeline built to detect players and the ball from recorded footage and live feeds for tactical performance insights and event analysis.',
      problem:
        'Coaches lack lightweight, automated player and ball tracking on standard court video feeds without expensive multi-camera motion-capture rigs.',
      pipeline: ['Court Footage / Live Feed', 'Dataset Curation', 'Fine-Tuned YOLO', 'Event Analytics'],
      outcome:
        "Won 3rd Place at the SCIMIT '25 Project Expo for applied sports analytics and real-time inference accuracy.",
      tags: ['Python', 'YOLO', 'OpenCV', 'Computer Vision'],
      highlights: [
        'Prepared domain datasets and fine-tuned a pretrained YOLO detection model for fast-moving court environments.',
        'Tuned inference parameters for real-time player and ball tracking across recorded video and live feeds.',
        "Awarded 3rd Place at the SCIMIT '25 Project Expo for technical execution and applied sports analytics.",
      ],
      githubUrl: null,
    },
    {
      id: 'civicintel-ai',
      title: 'CivicIntel AI – Smart Civic Analytics Platform',
      category: 'AI & Vision',
      badge: 'Public Repo • Full-Stack AI',
      accent: 'rose',
      icon: Building2,
      summary:
        'Multimodal civic intelligence platform uniting a FastAPI + scikit-learn Random Forest grievance predictor, a Next.js geospatial hotspot dashboard (Recharts & Leaflet), an Expo citizen app, and an AI image-routing pipeline.',
      problem:
        'Municipal grievance portals capture raw citizen complaints without geospatial hotspot triage, satisfaction prediction, or unified mobile-to-admin visibility.',
      pipeline: ['Expo Citizen Input', 'FastAPI + CV Engine', 'Random Forest Model', 'Next.js + Leaflet Map'],
      outcome:
        'Shipped a public full-stack platform linking FastAPI ML inference, Firestore storage, a Leaflet/Recharts municipal dashboard, and a mobile client.',
      tags: ['FastAPI', 'Next.js', 'Random Forest', 'Leaflet', 'React Native'],
      highlights: [
        'Trained a scikit-learn Random Forest classifier (bmc_model.py) on municipal grievance datasets to predict citizen satisfaction outcomes.',
        'Built an interactive Next.js + TypeScript admin dashboard featuring Recharts analytics, Leaflet hotspot maps, and report workflows.',
        'Integrated Firebase Firestore and a React Native (Expo) citizen app scaffold alongside a FastAPI image-triage prototype.',
      ],
      githubUrl: 'https://github.com/sonu-agi/CivicIntel-AI',
    },
    {
      id: 'knn-manipulator',
      title: 'Visualized KNN Manipulator – ML Playground',
      category: 'AI & Vision',
      badge: 'Live Demo • Interactive ML',
      accent: 'sage',
      icon: SlidersHorizontal,
      summary:
        'Interactive HTML5 Canvas playground built for ML beginners to manipulate data points, tune K (1–15), switch Euclidean vs. Manhattan distances, and inspect live K-Nearest Neighbors voting.',
      problem:
        'Beginners learning K-Nearest Neighbors struggle to build intuition from static textbook formulas for K sensitivity, distance geometry, and outliers.',
      pipeline: ['Canvas Dataset Brush', 'K (1–15) & Metric Toggle', 'Neighbor Distance Calc', 'Live Region Coloring'],
      outcome:
        'Deployed live on GitHub Pages with 4 interactive datasets, Outlier Trap mode, and real-time neighbor radius rendering.',
      media: [
        { src: './media/knn-playground.png', caption: 'Live Decision Boundary, K-Nearest Radius & Voting Inspector' },
      ],
      tags: ['JavaScript', 'HTML5 Canvas', 'KNN', 'CSS'],
      highlights: [
        'Renders real-time decision boundary shading, Euclidean circles vs. Manhattan diamonds, and numbered neighbor lines.',
        'Supports hover/pin query inspection, dragging or dropping Mage/Warrior/Archer points, and 4 built-in datasets including an Outlier Trap.',
      ],
      githubUrl: 'https://github.com/sonu-agi/K-Nearest-Neighbors',
      demoUrl: 'https://sonu-agi.github.io/K-Nearest-Neighbors/',
    },
    {
      id: 'mini-project-qr-sort',
      title: 'Mini-project-qr-sort – Project Hub & QR Sorter',
      category: 'Web & Systems',
      badge: 'Live Demo • Open Source',
      accent: 'blue',
      icon: QrCode,
      summary:
        'TypeScript and React academic project portal with multi-criteria filtering, instant QR code generation for sharing project submissions, document linking, and Gemini-powered idea assistance.',
      problem:
        'Department project expos need fast filtering across years and tracks plus scannable QR sharing for demo booths and documentation.',
      pipeline: ['React + TS Directory', 'Multi-Track Filter', 'QR Code Generator', 'Gemini Idea Helper'],
      outcome:
        'Published open-source portal supporting instant QR booth sharing, multi-criteria filtering, and AI brainstorming.',
      tags: ['React', 'TypeScript', 'qrcode.react', 'Gemini AI', 'Vite'],
      highlights: [
        'Implemented multi-dimensional filtering and sorting across year, department, category, and keywords.',
        'Integrated instant QR code sharing modals (qrcode.react) and floating QR utilities for showcase booths.',
        'Added Gemini-backed project idea generation and interactive chatbot support.',
      ],
      githubUrl: 'https://github.com/sonu-agi/Mini-project-qr-sort',
      demoUrl: 'https://sonu-agi.github.io/Mini-project-qr-sort/',
    },
    {
      id: 'linkedin-poster',
      title: 'LinkedIn Poster – AI Content & Scheduler',
      category: 'Web & Systems',
      badge: 'Public Repo • Gemini AI',
      accent: 'rose',
      icon: PenLine,
      summary:
        'React 19 + TypeScript content studio using Gemini 1.5 Flash to draft LinkedIn posts from a topic, refine them across tone modes (Detailed, Punchy, Thought-Leader), preview media, and schedule posts.',
      problem:
        'Maintaining consistent technical storytelling across engineering clubs and startups takes heavy manual drafting and formatting time.',
      pipeline: ['Topic Prompt', 'Gemini 1.5 Flash Draft', 'Tone & Vibe Refiner', 'Live Post Preview & Queue'],
      outcome:
        'Open-sourced a complete TypeScript studio unifying AI post drafting, live LinkedIn feed preview, and scheduling workflows.',
      tags: ['React 19', 'TypeScript', 'Framer Motion', 'Gemini AI', 'Vite'],
      highlights: [
        'Built AI topic-to-post generation and multi-vibe rewriting workflows powered by @google/generative-ai.',
        'Designed a live LinkedInPost previewer with media upload alongside Dashboard and Scheduler views.',
      ],
      githubUrl: 'https://github.com/sonu-agi/linkedin-poster',
    },
    {
      id: 'jit-portals',
      title: 'Institutional Web Applications & Portals',
      category: 'Web & Systems',
      badge: 'JIT Production Web',
      accent: 'sage',
      icon: Globe,
      summary:
        'Institutional transportation and campus information web applications and portals engineered during the Jeppiaar Institute of Technology project internship.',
      problem:
        'Students and campus teams needed faster browser-based access to route schedules and internal academic portal workflows.',
      pipeline: ['Requirement Scoping', 'Responsive Frontend', 'Interactive Routing', 'Campus Deployment'],
      outcome:
        'Delivered internal campus transport and information portals used during the JIT Project Internship.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
      highlights: [
        'Developed institutional web applications and portals, including transportation-related and campus information systems, using HTML, CSS, and JavaScript.',
        'Supported end-to-end delivery from UI design through testing and deployment.',
      ],
      githubUrl: null,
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
          <span className="section-eyebrow">Things I Actually Built</span>
          <h2 className="text-h2">Projects &amp; Engineering Builds</h2>
          <p className="text-subtitle max-w-2xl mx-auto">
            Flagship systems across Edge AI, Computer Vision, AIoT wearables, civic analytics, and web platforms — born from genuine curiosity and mildly chaotic engineering sprints.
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

        <div className="visual-proof-strip animate-reveal">
          <div
            className="visual-proof-card glass glass-hover"
            onClick={() => setSelectedProject(projects.find((p) => p.id === 'neerva-vision'))}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedProject(projects.find((p) => p.id === 'neerva-vision'));
              }
            }}
          >
            <div className="visual-proof-img-wrap">
              <img src="./media/neerva-cover.jpg" alt="Neerva autonomous rescue buoy render" loading="lazy" />
            </div>
            <div className="visual-proof-body">
              <span className="visual-proof-kicker">Featured Edge AI Hardware &amp; CV</span>
              <h3>Neerva Vision — Autonomous Rescue Buoy</h3>
              <p>Inspect hardware concept render &amp; YOLOv11 + LSTM system diagram inside the case study.</p>
            </div>
          </div>

          <a
            href="https://sonu-agi.github.io/K-Nearest-Neighbors/"
            target="_blank"
            rel="noopener noreferrer"
            className="visual-proof-card glass glass-hover"
          >
            <div className="visual-proof-img-wrap">
              <img src="./media/knn-playground.png" alt="Visualized KNN Manipulator interactive canvas preview" loading="lazy" />
            </div>
            <div className="visual-proof-body">
              <span className="visual-proof-kicker">Interactive Live Deployment</span>
              <h3>Visualized KNN Manipulator <ExternalLink size={15} style={{ display: 'inline', verticalAlign: 'middle' }} /></h3>
              <p>Drag points, toggle Euclidean vs. Manhattan metrics &amp; watch K-nearest voting recalculate live.</p>
            </div>
          </a>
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github-link"
                        aria-label={`Open live demo for ${project.title}`}
                        title="Live Demo"
                      >
                        <ExternalLink size={17} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github-link"
                        aria-label={`View ${project.title} on GitHub`}
                        title="GitHub Repository"
                      >
                        <Github size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-github-banner glass animate-reveal">
          <div>
            <h3>Explore Code &amp; Connect Online</h3>
            <p>
              Browse public repos at <strong>github.com/sonu-agi</strong> or connect with me on{' '}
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

            {selectedProject.problem && (
              <div className="case-study-block">
                <h4 className="project-modal-subtitle">Engineering Problem</h4>
                <p className="case-study-text">{selectedProject.problem}</p>
              </div>
            )}

            {selectedProject.pipeline && (
              <div className="case-study-block">
                <h4 className="project-modal-subtitle">System Architecture &amp; Flow</h4>
                <div className="case-study-pipeline">
                  {selectedProject.pipeline.map((stage, idx) => (
                    <React.Fragment key={stage}>
                      <span className="pipeline-node">{stage}</span>
                      {idx < selectedProject.pipeline.length - 1 && (
                        <span className="pipeline-arrow" aria-hidden="true">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.media && selectedProject.media.length > 0 && (
              <div className="case-study-block">
                <h4 className="project-modal-subtitle">Visual Proof &amp; Diagrams</h4>
                <div className="case-study-media-grid">
                  {selectedProject.media.map((m) => (
                    <figure key={m.src} className="case-study-media-card">
                      <img src={m.src} alt={m.caption} loading="lazy" />
                      <figcaption>{m.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            <h4 className="project-modal-subtitle">Key Engineering Contributions</h4>
            <ul className="project-modal-list">
              {selectedProject.highlights.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {selectedProject.outcome && (
              <div className="case-study-outcome">
                <strong>Outcome:</strong> {selectedProject.outcome}
              </div>
            )}

            <div className="project-tags mt-4">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-modal-footer" style={{ gap: '0.75rem', flexWrap: 'wrap' }}>
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary glass glass-hover"
                >
                  <ExternalLink size={17} />
                  <span>Live Demo</span>
                </a>
              )}
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Github size={17} />
                  <span>View Repository</span>
                </a>
              ) : (
                <a
                  href="https://github.com/sonu-agi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary glass glass-hover"
                >
                  <Github size={17} />
                  <span>Visit GitHub Profile</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
