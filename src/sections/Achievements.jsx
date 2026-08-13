import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Calendar, Users, Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import './Achievements.css';

export default function Achievements() {
  const ach = portfolioConfig.achievements[0];
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const handleScrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="achievements" className={`achievements-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      <div className="section-header">
        <h2>
          Hackathons & <span className="gradient-text">Achievements</span>
        </h2>
        <p>Competitive triumphs and recognition in machine learning and analytics</p>
      </div>

      {/* Visually Impressive Trophy Card */}
      <div className="trophy-card glass-card">
        <div className="card-ambient-glow"></div>
        
        <div className="trophy-grid-layout">
          {/* Trophy Vector Graphic Side */}
          <div className="trophy-graphic-side">
            <div className="trophy-circle-glow">
              <Trophy size={80} className="trophy-icon animate-float-trophy" />
            </div>
            <div className="trophy-flare"></div>
            <span className="trophy-number-one">1st</span>
          </div>

          {/* Achievement Details Side */}
          <div className="trophy-details-side">
            <div className="achievement-badge-row">
              <span className="badge-item badge-first">CHAMPION</span>
              <span className="badge-item badge-organizer">{ach.event}</span>
            </div>

            <h3 className="achievement-title">{ach.title}</h3>
            <p className="achievement-project-sub">
              Project: <strong>{ach.project}</strong>
            </p>

            <p className="achievement-desc">{ach.description}</p>

            {/* Meta placeholders */}
            <div className="achievement-meta-grid">
              <div className="meta-box">
                <Calendar size={14} className="meta-icon" />
                <div>
                  <span className="meta-label">Date</span>
                  <span className="meta-value">{ach.date}</span>
                </div>
              </div>
              
              <div className="meta-box">
                <Users size={14} className="meta-icon" />
                <div>
                  <span className="meta-label">Team Members</span>
                  <span className="meta-value">{ach.teamMembers.join(', ')}</span>
                </div>
              </div>

              <div className="meta-box">
                <Award size={14} className="meta-icon" />
                <div>
                  <span className="meta-label">Organizer</span>
                  <span className="meta-value">{ach.organizer}</span>
                </div>
              </div>
            </div>

            {/* Highlights bullet tags */}
            <h4 className="meta-section-title">Key Competencies Demonstrated:</h4>
            <div className="competencies-list">
              {ach.skillsHighlighted.map((skill) => (
                <span key={skill} className="comp-tag">
                  <ShieldCheck size={12} />
                  <span>{skill}</span>
                </span>
              ))}
            </div>

            {/* Action Row */}
            <div className="achievement-actions">
              <button onClick={handleScrollToProjects} className="btn btn-primary">
                <span>View Project Case Study</span>
                <ExternalLink size={16} />
              </button>
              <a href={ach.certificateLink} className="btn btn-secondary disabled-placeholder-btn" onClick={(e) => e.preventDefault()}>
                <span>Download Certificate (Placeholder)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
