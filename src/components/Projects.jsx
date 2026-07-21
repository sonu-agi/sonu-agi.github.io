import React from 'react';
import { ExternalLink, Video, Cpu, Wind, Leaf } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Projects.css';

const Projects = () => {
  const revealRef = useScrollReveal({ threshold: 0.1 });

  const projects = [
    {
      title: 'AI Smart Thermal Vest',
      description: 'Developing an AI-assisted wearable cooling system using thermal sensing, adaptive cooling, and IoT-based environmental monitoring to improve worker safety in high-temperature environments.',
      tags: ['IoT', 'Embedded Hardware', 'AI'],
      icon: <Wind size={24} />,
      link: '#',
      hasVideo: true, // Demo placeholder
    },
    {
      title: 'AI Autonomous Delivery Drone',
      description: 'Designed an autonomous drone platform utilizing AI-based navigation, computer vision, and predictive route optimization. Applied machine learning concepts to improve delivery efficiency.',
      tags: ['Computer Vision', 'Machine Learning', 'Drones'],
      icon: <Cpu size={24} />,
      link: '#',
      hasVideo: true, // Demo placeholder
    },
    {
      title: 'Smart Drones for Basketball Analytics',
      description: 'Designed a computer vision-based drone system for tracking players and ball movement during basketball games, generating performance insights and tactical analysis.',
      tags: ['Computer Vision', 'AI', 'Analytics'],
      icon: <Cpu size={24} />,
      link: '#',
      hasVideo: true, // Demo placeholder
    }
  ];

  return (
    <section className="section projects-section" id="projects" ref={revealRef}>
      {/* Decorative background blurs */}
      <div className="projects-bg-glow glow-1"></div>
      <div className="projects-bg-glow glow-2"></div>
      
      <div className="container relative z-10">
        <div className="projects-header text-center animate-reveal">
          <h2 className="text-h2">Selected Works</h2>
          <p className="text-subtitle max-w-2xl mx-auto mb-12">
            A collection of intelligent systems designed to feel like an extension of nature.
            Each project is built with precision engineering and a gentle form factor.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass glass-hover animate-reveal reveal-child">
              
              {/* Media Placeholder for Video/Image */}
              {project.hasVideo && (
                <div className="project-media-placeholder">
                  <Video size={32} className="text-muted opacity-50" />
                  <span className="text-sm mt-2 opacity-50">Demo Video Coming Soon</span>
                </div>
              )}

              <div className="project-content">
                <div className="project-icon-wrapper">
                  {project.icon}
                </div>
                
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="project-tag">{tag}</span>
                  ))}
                </div>
                
                <div className="project-links">
                  {project.link !== '#' && (
                    <a href={project.link} className="project-link" aria-label="Live Demo">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Projects;
