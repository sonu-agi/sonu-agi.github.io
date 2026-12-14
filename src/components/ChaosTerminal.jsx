import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, Sparkles } from 'lucide-react';
import './ChaosTerminal.css';

const COMMANDS = {
  help: [
    'Available commands:',
    '  whoami           — the unfiltered intro',
    '  leadership       — IEEE, clubs & marketing impact',
    '  projects         — what I actually built',
    '  certs            — highlights from 35+ certificates',
    '  demos            — live interactive playgrounds & flagship repos',
    '  oops             — unfiltered clumsy engineering confessions',
    '  chaos            — roll a random real-life side quest',
    '  links            — GitHub, LinkedIn & email',
    '  sudo hire-sonal  — run recruiter eligibility check',
    '  clear            — wipe terminal output',
  ],
  whoami: [
    'Sonal Agnes S (aka sonu-agi)',
    'Role: 3rd-year B.E. CSE @ JIT (8.32/10 CGPA) | Student Intern @ TANCAM | System Integrations Lead @ AIVON',
    'Vibe: 50% rigorous AIoT/CV engineering, 50% "wait what if we built this at 1 AM?"',
    'Languages: English, Tamil, Telugu (and Python/C++/JS when the compiler cooperates).',
  ],
  leadership: [
    'Leadership, Marketing & Community Highlights:',
    '  • Vice-Chair @ JIT IEEE Student Branch (Jan 2026–Present) & JIT IEEE SSIT Chapter (Aug 2025–Present)',
    '  • Editor-in-Chief @ JIT IEEE Monthly Newsletter Editorial Board (Oct 2025–Present) — editorial & content marketing',
    '  • Ambassador Co-Lead @ IEEE YESIST12 (2026) — student outreach & community campaigns',
    '  • Innovation Ambassador — Innovation Ambassador Program (Completed Training & Certified)',
    '  • Student Coordinator @ Linguabridge Club & Intel Unnati Data-Centric Lab',
    '  • System Integrations Lead @ AIVON SOLUTIONS — software integration, docs & TNWISE ’26 Rs. 10,000 win',
  ],
  projects: [
    'Selected Engineering Builds:',
    '  [1] AIVON ShieldX — Python + Firebase smart helmet system (TNWISE ’26 Special Prize / 4th Place)',
    '  [2] Neerva Vision — YOLOv11 + BoT-SORT + PyTorch LSTM edge drowning-detection pipeline',
    '  [3] CivicIntel AI — FastAPI + Next.js + Random Forest + Leaflet civic analytics platform',
    '  [4] Basketball Drone Analytics — YOLO + OpenCV tracking (SCIMIT ’25 3rd Place)',
    '  [5] Mini-project-qr-sort — React/TS academic project hub & QR sharing (public on GitHub)',
    '  [6] LinkedIn Poster — React 19 + Gemini AI post creator & scheduler (public on GitHub)',
    '  [7] Visualized KNN Manipulator — Interactive RPG KNN playground (live on GitHub Pages)',
    '  [8] Institutional Web Portals — Transport & campus info systems @ JIT',
  ],
  certs: [
    'Certificate Vault Highlights (35+ earned across Sem 1–4):',
    '  • ISRO START (Space Science & Tech, 19.5 hrs) — ISRO / IIRS Dehradun',
    '  • Ignite India Certified Practice Venture (42 hrs) — Wadhwani Foundation',
    '  • Innovation Ambassador Program Training — Certified',
    '  • LangChain Document Retriever & Newsletter AI Agent — Analytics Vidhya',
    '  • SMARTX BotCraft AI Assistant — JIT IEEE SB × IEEE Biometrics × Here & Now AI',
    '  • IEEEXtreme 19.0 (Team Brainiacs, 19,000+ participants) — IEEE',
    '  • AWS Cloud Practitioner Essentials, Microsoft Python, Intel AI/ML & n8n MasterClass',
  ],
  demos: [
    'Interactive Demos & Public Repositories:',
    '  • Live KNN Manipulator → https://sonu-agi.github.io/K-Nearest-Neighbors/',
    '  • Neerva Vision (YOLOv11 + LSTM) → https://github.com/sonu-agi/Neerva-vision',
    '  • CivicIntel AI (FastAPI + Next.js) → https://github.com/sonu-agi/CivicIntel-AI',
    '  • LinkedIn Poster (React 19 + Gemini) → https://github.com/sonu-agi/linkedin-poster',
    '  • ProjectQR Showcase (Live Demo) → https://sonu-agi.github.io/Mini-project-qr-sort/',
  ],
  oops: [
    'Declassified Clumsy Builder Confessions:',
    '  • Have 35+ certificates scattered across folders and still forget half of them.',
    '  • Named local experiment folders "Trial", "New Website", and "Render" before inventing git discipline.',
    '  • Built a KNN RPG playground at 1 AM because textbook explanations felt needlessly sleepy.',
    '  • Regularly say "quick 5-minute fix" and resurface 3 hours later with a redesigned architecture.',
  ],
  links: [
    'GitHub     → https://github.com/sonu-agi',
    'LinkedIn   → https://www.linkedin.com/in/sonal-agnes',
    'LeetCode   → https://leetcode.com/u/Sonu_agi/',
    'HackerRank → https://www.hackerrank.com/profile/sonal_oruganti',
    'Email      → sonalagnes.s@gmail.com',
  ],
  'sudo hire-sonal': [
    '[sudo] verifying candidate credentials...',
    '  ✓ AI/ML, YOLO, OpenCV & LangChain ........... PASS',
    '  ✓ Embedded & IoT Concepts (ESP32, NodeMCU, Node-RED) . PASS',
    '  ✓ TANCAM (AIVON × TANCAM) + MIT + USIM ................. PASS',
    '  ✓ Leadership, Docs & Marketing (IEEE & Clubs) .......... PASS',
    'Result: Ready to ship. Scroll to #contact or email sonalagnes.s@gmail.com!',
  ],
};

const CHAOS_ROLLS = [
  'Side Quest Rolled: Connecting AIVON × TANCAM software, docs, workflows, and comms without dropping a single thread.',
  'Side Quest Rolled: Running YOLOv11 + BoT-SORT + LSTM sequence analysis on water feeds in Neerva Vision.',
  'Side Quest Rolled: Planning JIT IEEE SB & SSIT workshops while keeping Linguabridge Club rolling.',
  'Side Quest Rolled: Fine-tuning YOLO on basketball footage and accidentally becoming a sports analyst.',
  'Side Quest Rolled: Editing the JIT IEEE Monthly Newsletter while building LangChain RAG agents.',
];

const INITIAL_HISTORY = [
  { type: 'system', text: 'sonal.exe v2026.12 — interactive portfolio console' },
  { type: 'system', text: 'Type "help" or click a quick command below.' },
];

const ChaosTerminal = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [chaosIndex, setChaosIndex] = useState(0);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory(INITIAL_HISTORY);
      return;
    }

    const nextEntries = [{ type: 'input', text: `sonal@portfolio:~$ ${rawCmd.trim()}` }];

    if (cmd === 'chaos') {
      const pick = CHAOS_ROLLS[chaosIndex % CHAOS_ROLLS.length];
      setChaosIndex((prev) => prev + 1);
      nextEntries.push({ type: 'accent', text: pick });
    } else if (COMMANDS[cmd]) {
      COMMANDS[cmd].forEach((line) => nextEntries.push({ type: 'output', text: line }));
    } else {
      nextEntries.push({
        type: 'error',
        text: `Command not found: "${cmd}". Try "help", "chaos", or "sudo hire-sonal".`,
      });
    }

    setHistory((prev) => [...prev, ...nextEntries]);
  };

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const quickCommands = ['whoami', 'oops', 'leadership', 'projects', 'demos', 'certs', 'chaos', 'sudo hire-sonal'];

  return (
    <div
      className="terminal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Sonal Terminal"
    >
      <div className="terminal-window" onClick={(e) => e.stopPropagation()}>
        <div className="terminal-titlebar">
          <div className="terminal-dots">
            <button type="button" className="dot red" onClick={onClose} aria-label="Close terminal" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <div className="terminal-title">
            <Terminal size={14} />
            <span>sonal.exe — bash</span>
          </div>
          <button type="button" className="terminal-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="terminal-quick-bar">
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="terminal-chip"
              onClick={() => runCommand(cmd)}
            >
              {cmd === 'chaos' && <Sparkles size={12} />}
              <span>{cmd}</span>
            </button>
          ))}
        </div>

        <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
          {history.map((entry, idx) => (
            <div key={idx} className={`terminal-line ${entry.type}`}>
              {entry.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form className="terminal-input-row" onSubmit={handleSubmit}>
          <span className="terminal-prompt">sonal@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (try 'help' or 'chaos')..."
            className="terminal-input"
            aria-label="Terminal command input"
          />
        </form>
      </div>
    </div>
  );
};

export default ChaosTerminal;
