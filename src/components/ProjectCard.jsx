import React from 'react';
import { ExternalLink, ArrowRight, Brain, Globe, Cpu, Wind, FileImage } from 'lucide-react';
import { Github } from './BrandIcons';
import './ProjectCard.css';

// Custom SVG renders for premium placeholder graphics
function ProjectGraphic({ type }) {
  switch (type) {
    case 'placeholder_ckd':
      return (
        <div className="graphic-container gr-ckd">
          <div className="mesh-grid"></div>
          <div className="pulsing-brain">
            <Brain size={48} className="g-icon" />
          </div>
          <div className="data-bits">
            <span className="bit positive">Age: [Hold]</span>
            <span className="bit negative">BP: [High]</span>
            <span className="bit status-red">HIGH RISK</span>
          </div>
        </div>
      );
    case 'placeholder_abhitube':
      return (
        <div className="graphic-container gr-tube">
          <div className="browser-header">
            <div className="dots"><span className="red"></span><span className="yellow"></span><span className="green"></span></div>
            <div className="address-bar">abhitube.com/watch</div>
          </div>
          <div className="video-player-mock">
            <div className="play-button-mock"></div>
          </div>
          <div className="video-grid-mock">
            <span></span><span></span><span></span>
          </div>
        </div>
      );
    case 'placeholder_stm32':
      return (
        <div className="graphic-container gr-stm">
          <div className="chip-package">
            <Cpu size={40} className="chip-icon" />
            <span className="chip-text">STM32F4</span>
          </div>
          <div className="led-traces">
            <div className="trace h-trace"></div>
            <div className="trace v-trace"></div>
            <div className="pin-led active-green"></div>
            <div className="pin-led active-red"></div>
          </div>
        </div>
      );
    case 'placeholder_airpurifier':
      return (
        <div className="graphic-container gr-air">
          <div className="window-frame">
            <Wind size={40} className="wind-icon animate-flow" />
            <div className="shutter-blades">
              <span></span><span></span><span></span>
            </div>
            <div className="hepa-filter-layer">HEPA FILTER</div>
          </div>
        </div>
      );
    case 'placeholder_pca':
      return (
        <div className="graphic-container gr-pca">
          <div className="pca-split-view">
            <div className="img-box source-box">
              <FileImage size={24} />
              <span>100%</span>
            </div>
            <div className="arrow-flow">→ PCA →</div>
            <div className="img-box compressed-box">
              <FileImage size={24} />
              <span>10%</span>
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="graphic-container gr-default">
          <Globe size={40} />
        </div>
      );
  }
}

export default function ProjectCard({ project, onOpenModal }) {
  const { name, category, shortDescription, technologies, githubLink, liveDemoLink, image } = project;

  return (
    <div className="project-card glass-card" onClick={onOpenModal}>
      {/* Premium SVG Art */}
      <div className="project-card-image-wrap">
        <ProjectGraphic type={image} />
        <div className="project-category-badge">{category.split(' / ')[0]}</div>
      </div>

      <div className="project-card-info">
        <h3 className="project-card-title">{name}</h3>
        <p className="project-card-desc">{shortDescription}</p>

        {/* Tags */}
        <div className="project-card-tags">
          {technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-badge">{tech}</span>
          ))}
          {technologies.length > 4 && (
            <span className="tech-badge-more">+{technologies.length - 4}</span>
          )}
        </div>

        {/* Card CTAs */}
        <div className="project-card-actions" onClick={(e) => e.stopPropagation()}>
          {githubLink && (
            <a href={githubLink} target="_blank" rel="noreferrer" className="action-btn-icon" title="GitHub Source">
              <Github size={18} />
            </a>
          )}
          {liveDemoLink && (
            <a href={liveDemoLink} target="_blank" rel="noreferrer" className="action-btn-icon" title="Live Demo">
              <ExternalLink size={18} />
            </a>
          )}
          <button className="btn-details-link" onClick={onOpenModal}>
            <span>View Case Study</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
