import React, { useEffect } from 'react';
import { X, ExternalLink, AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';
import { Github } from './BrandIcons';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  const { name, category, longDescription, problem, solution, features, technologies, githubLink, liveDemoLink, context } = project;

  // Prevent background scrolling when modal is active
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    // Close modal on escape key
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close Case Study">
          <X size={20} />
        </button>

        <div className="modal-grid">
          {/* Left Column: Context / Summary */}
          <div className="modal-left">
            <span className="modal-category">{category}</span>
            <h2 className="modal-title">{name}</h2>
            {context && <div className="modal-context-badge">{context}</div>}

            <p className="modal-long-desc">{longDescription}</p>

            <h4 className="modal-subheading">Technologies Used</h4>
            <div className="modal-tech-list">
              {technologies.map((tech) => (
                <span key={tech} className="modal-tech-badge">{tech}</span>
              ))}
            </div>

            {/* Links Row */}
            <div className="modal-links">
              {githubLink && (
                <a href={githubLink} target="_blank" rel="noreferrer" className="btn btn-primary modal-action-btn">
                  <Github size={16} />
                  <span>GitHub Repository</span>
                </a>
              )}
              {liveDemoLink && (
                <a href={liveDemoLink} target="_blank" rel="noreferrer" className="btn btn-secondary modal-action-btn">
                  <ExternalLink size={16} />
                  <span>Live Sandbox / Demo</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Problem / Solution / Features */}
          <div className="modal-right">
            {/* Problem card */}
            <div className="problem-solution-block block-problem">
              <div className="block-header">
                <HelpCircle className="block-icon icon-prob" size={20} />
                <h3>The Challenge</h3>
              </div>
              <p>{problem}</p>
            </div>

            {/* Solution card */}
            <div className="problem-solution-block block-solution">
              <div className="block-header">
                <CheckCircle className="block-icon icon-sol" size={20} />
                <h3>The Solution</h3>
              </div>
              <p>{solution}</p>
            </div>

            {/* Key features */}
            {features && features.length > 0 && (
              <div className="modal-features-section">
                <h3 className="features-title">Core Implementation Details</h3>
                <ul className="modal-features-list">
                  {features.map((feature, index) => (
                    <li key={index}>
                      <span className="feature-marker"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
