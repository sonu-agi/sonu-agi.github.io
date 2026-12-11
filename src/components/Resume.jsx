import React, { useEffect } from 'react';
import { X, Printer, Download } from 'lucide-react';
import './Resume.css';

const Resume = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="resume-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Sonal Agnes S Resume">
      <button className="resume-modal-close-outer" onClick={onClose} aria-label="Close resume">
        <X size={22} />
      </button>

      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="resume-download-wrapper">
          <a
            href="./Sonal_Agnes_Resume.pdf"
            download="Sonal_Agnes_S_Resume.pdf"
            className="resume-download-btn primary"
            aria-label="Download Resume PDF"
          >
            <Download size={16} />
            <span>Download PDF</span>
          </a>
          <button
            className="resume-download-btn"
            onClick={() => window.print()}
            aria-label="Print or Save Resume as PDF"
          >
            <Printer size={16} />
            <span>Print / Save PDF</span>
          </button>
        </div>

        <div className="resume-container">
          <div className="resume-header">
            <h2 className="resume-name">SONAL AGNES S</h2>
            <div className="resume-contact-info">
              Chengalpattu, Tamil Nadu | +91 9677413220 |{' '}
              <a href="mailto:sonalagnes.s@gmail.com">sonalagnes.s@gmail.com</a>
              <br />
              <a href="https://www.linkedin.com/in/sonal-agnes" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>{' '}
              |{' '}
              <a href="https://github.com/sonu-agi" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>{' '}
              |{' '}
              <a href="https://sonu-agi.github.io" target="_blank" rel="noopener noreferrer">
                Portfolio
              </a>
            </div>
          </div>

          <h3 className="resume-section-title">Summary</h3>
          <p className="resume-summary-text">
            Third-year B.E. CSE student (CGPA: 8.32/10) with internship experience in AI/ML, Computer Vision, IoT, and Web Development.
            Currently a Student Intern at TANCAM supporting the AIVON × TANCAM initiative across software, integration, technical documentation, workflows, networking, and communications,
            following internships at MIT, USIM, and Jeppiaar Institute of Technology.
          </p>

          <h3 className="resume-section-title">Education</h3>
          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Jeppiaar Institute of Technology, Tamil Nadu</span>
              <span className="resume-date">2024 – Jul 2028</span>
            </div>
            <div className="resume-item-header">
              <span className="resume-role">B.E. Computer Science &amp; Engineering | CGPA: 8.32/10 (up to 4th Semester)</span>
            </div>
          </div>

          <h3 className="resume-section-title">Technical Skills</h3>
          <div className="resume-skills">
            <div><strong>Programming:</strong> Python, C++, JavaScript, SQL</div>
            <div><strong>AI / ML &amp; Data:</strong> Machine Learning, Deep Learning, NumPy, TensorFlow, PyTorch, YOLO, OpenCV, Data Analysis</div>
            <div><strong>Web Development:</strong> HTML, CSS, JavaScript, Frontend &amp; Backend Development, Responsive Design, Framer</div>
            <div><strong>Databases &amp; IoT:</strong> MySQL, MongoDB, Firebase, ESP32, NodeMCU/ESP8266, Sensors, Node-RED</div>
            <div><strong>Tools &amp; Platforms:</strong> Git, GitHub, VS Code, Jupyter Notebook, Power BI, Excel</div>
            <div><strong>Core Strengths:</strong> Technical Documentation, System Integration, Workflow Coordination, Networking &amp; Comms, Leadership</div>
          </div>

          <h3 className="resume-section-title">Internships &amp; Technical Experience</h3>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Student Intern – Tamil Nadu Centre of Excellence for Advanced Manufacturing (TANCAM)</span>
              <span className="resume-date">Sep 2026 – Present</span>
            </div>
            <ul className="resume-list">
              <li>Supporting the AIVON × TANCAM initiative primarily across software development, system integration, technical documentation, and workflow coordination.</li>
              <li>Driving cross-team communications, partner networking, leadership support, and pilot execution alongside the engineering team.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">System Integrations Lead – AIVON SOLUTIONS (AIVON ShieldX)</span>
              <span className="resume-date">Jan 2026 – Present</span>
            </div>
            <ul className="resume-list">
              <li>Leading application-side data handling (Python &amp; Firebase), system integration, testing, technical documentation, and workflow coordination for an Udyam-registered AIoT startup.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Project Intern – Jeppiaar Institute of Technology</span>
              <span className="resume-date">Jan 2025 – Dec 2026</span>
            </div>
            <ul className="resume-list">
              <li>Built institutional web portals (transportation and campus information systems) using HTML, CSS, and JavaScript.</li>
              <li>Supported computer vision and applied engineering projects from design through implementation.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Internet of Things (IoT) Intern – Madras Institute of Technology (MIT)</span>
              <span className="resume-date">Jun 2026</span>
            </div>
            <ul className="resume-list">
              <li>Completed a technical internship in IoT architecture, embedded systems, sensor integration, and edge computing.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Web Developer Intern &amp; Technical Bootcamp – Universiti Sains Islam Malaysia (USIM)</span>
              <span className="resume-date">2025</span>
            </div>
            <ul className="resume-list">
              <li>Built responsive web experiences using Framer and modern web workflows during a 4-month hybrid internship (Jul – Oct 2025).</li>
              <li>Completed International Technical Bootcamp (2025) labs in AI/ML, Robotics, IoT, and Data Science using NodeMCU/ESP8266, Node-RED, TensorFlow Playground, Google AI Studio, and Power BI.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">AI / ML Industrial Training – Intel UNNATI</span>
            </div>
            <ul className="resume-list">
              <li>Completed technical training in Artificial Intelligence, Machine Learning, Deep Learning, and data-centric problem solving.</li>
            </ul>
          </div>

          <h3 className="resume-section-title">Selected Projects</h3>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">AI-Driven Smart Drones – Basketball Analytics</span>
              <span className="resume-date">Python | YOLO | OpenCV</span>
            </div>
            <ul className="resume-list">
              <li>Built a computer vision pipeline to detect players and the ball from recorded footage and live feeds; prepared datasets, fine-tuned a pretrained YOLO model, and tuned inference parameters for event analysis.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">AIVON ShieldX – AIoT Smart Helmet</span>
              <span className="resume-date">Python | ESP32 | Sensors | Firebase</span>
            </div>
            <ul className="resume-list">
              <li>Contributed to a sensor-based accident-detection and emergency-response smart helmet, focusing on application-side data handling (Python &amp; Firebase), system integration, testing, debugging, and technical documentation.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">Neerva Vision – Edge AI Drowning Detection System</span>
              <span className="resume-date">Python | YOLOv11 | PyTorch LSTM | OpenCV | Firebase</span>
            </div>
            <ul className="resume-list">
              <li>Built a real-time water rescue CV pipeline using OpenCV (LAB-CLAHE), fine-tuned YOLOv11 + BoT-SORT tracking, a 30-frame PyTorch LSTM behavior classifier, and Firebase Cloud Messaging alerts.</li>
            </ul>
          </div>

          <div className="resume-item">
            <div className="resume-item-header">
              <span className="resume-company">CivicIntel AI – Smart Civic Analytics Platform</span>
              <span className="resume-date">FastAPI | Next.js | Random Forest | Leaflet | Expo</span>
            </div>
            <ul className="resume-list">
              <li>Engineered a multimodal civic grievance platform combining a FastAPI backend, scikit-learn Random Forest satisfaction predictor, Next.js + Leaflet hotspot dashboard, and React Native (Expo) mobile app.</li>
            </ul>
          </div>

          <h3 className="resume-section-title">Achievements</h3>
          <ul className="resume-list">
            <li><strong>Special Prize / 4th Place – TNWISE ’26:</strong> Awarded Rs. 10,000 Innovation Award for <em>AIVON ShieldX</em>.</li>
            <li><strong>3rd Place – SCIMIT ’25 Project Expo:</strong> Awarded for <em>AI-Driven Basketball Analytics</em> using Computer Vision.</li>
            <li><strong>Selected Participant – International Technical Bootcamp (2025):</strong> Universiti Sains Islam Malaysia (USIM).</li>
          </ul>

          <h3 className="resume-section-title">Leadership &amp; Involvement</h3>
          <div className="resume-skills">
            <div><strong>Vice-Chair:</strong> IEEE SB, IEEE SSIT Student Chapter, JIT | <strong>Ambassador Co-Lead:</strong> IEEE YESIST12 (2026) | <strong>Innovation Ambassador</strong> (Certified)</div>
            <div><strong>Editor-in-Chief:</strong> IEEE Monthly Newsletter Editorial Board | <strong>Student Coordinator:</strong> Intel Unnati Lab, Coding &amp; Linguabridge Clubs</div>
          </div>

          <h3 className="resume-section-title">Certifications &amp; Training</h3>
          <p className="resume-summary-text">
            Innovation Ambassador Program Training (Certified) | ISRO START (Space Science &amp; Tech, 19.5 hrs) | Ignite India Certified Practice Venture (Wadhwani, 42 hrs) | AWS Cloud Practitioner Essentials (AWS) | Introduction to Programming Using Python (Microsoft) | LangChain Document Retriever &amp; Newsletter AI Agent (Analytics Vidhya) | SMARTX BotCraft AI Assistant (IEEE) | N8N MasterClass | Intel Unnati AI/ML | Machine Learning (Internshala) | Python for Data Analytics (JIT) | SAWIT.AI Learnathon (HCL GUVI) | Power BI &amp; Encryption Basics
          </p>

          <h3 className="resume-section-title">Languages</h3>
          <p className="resume-summary-text">
            English | Tamil (Native / Bilingual) | Telugu (Native / Bilingual)
          </p>
        </div>
      </div>
    </div>
  );
};

export default Resume;
