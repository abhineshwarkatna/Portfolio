import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Briefcase, GraduationCap, MapPin, Star } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import './Timeline.css';

export default function Timeline() {
  const { experience, education } = portfolioConfig;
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

  return (
    <section id="experience" className={`timeline-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      <div className="section-header">
        <h2>
          Journey & <span className="gradient-text">Background</span>
        </h2>
        <p>A history of project building, academic development, and hackathons</p>
      </div>

      <div className="timeline-grid">
        {/* Left Column: Project Experience */}
        <div className="timeline-column">
          <div className="column-title">
            <Briefcase size={22} className="column-icon-brief" />
            <h3>Project Experience</h3>
          </div>

          <div className="timeline-track">
            {experience.map((exp, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-badge">
                  <Star size={12} />
                </div>
                <div className="timeline-content glass-card">
                  <div className="timeline-header-row">
                    <span className="timeline-duration">
                      <Calendar size={12} />
                      {exp.duration}
                    </span>
                  </div>
                  <h4 className="timeline-role">{exp.role}</h4>
                  <h5 className="timeline-org">{exp.organization}</h5>
                  <p className="timeline-desc">{exp.description}</p>
                  
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="timeline-bullets">
                      {exp.achievements.map((ach, aIdx) => (
                        <li key={aIdx}>{ach}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Education */}
        <div className="timeline-column" id="education">
          <div className="column-title">
            <GraduationCap size={24} className="column-icon-grad" />
            <h3>Education</h3>
          </div>

          <div className="timeline-track">
            {education.map((edu, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-badge edu-badge">
                  <GraduationCap size={12} />
                </div>
                <div className="timeline-content glass-card">
                  <div className="timeline-header-row">
                    <span className="timeline-duration">
                      <Calendar size={12} />
                      {edu.duration}
                    </span>
                  </div>
                  <h4 className="timeline-role">{edu.institution}</h4>
                  <div className="edu-location-row">
                    <MapPin size={12} />
                    <span>{edu.campus} Campus</span>
                  </div>
                  <h5 className="timeline-org">{edu.degree}</h5>
                  
                  <div className="cgpa-highlight">
                    <span>CGPA / Grade:</span> <strong>{edu.cgpa}</strong>
                  </div>

                  <h5 className="timeline-subheading-small">Key Areas of Focus:</h5>
                  <div className="focus-areas-tags">
                    {edu.relevantAreas.map((area, aIdx) => (
                      <span key={aIdx} className="focus-tag">{area}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
