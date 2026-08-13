import React, { useState, useEffect, useRef } from 'react';
import { Code, Globe, Brain, Cpu, Hammer, Paintbrush, Award } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import './Skills.css';

export default function Skills() {
  const { skills } = portfolioConfig;
  const [activeCategory, setActiveCategory] = useState(skills[0]?.category || '');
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

  // Helper to map category to icon
  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'programming':
        return <Code size={20} />;
      case 'web development':
        return <Globe size={20} />;
      case 'ai / machine learning':
        return <Brain size={20} />;
      case 'embedded systems':
        return <Cpu size={20} />;
      case 'tools':
        return <Hammer size={20} />;
      case 'creative skills':
        return <Paintbrush size={20} />;
      default:
        return <Award size={20} />;
    }
  };

  const currentSkills = skills.find(s => s.category === activeCategory)?.items || [];

  return (
    <section id="skills" className={`skills-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      <div className="section-header">
        <h2>
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <p>My toolbox across engineering, computing, and creative disciplines</p>
      </div>

      <div className="skills-container glass-card">
        {/* Category Tabs */}
        <div className="skills-tabs">
          {skills.map((skillGroup) => (
            <button
              key={skillGroup.category}
              className={`skill-tab-btn ${activeCategory === skillGroup.category ? 'active' : ''}`}
              onClick={() => setActiveCategory(skillGroup.category)}
            >
              <span className="tab-icon">{getCategoryIcon(skillGroup.category)}</span>
              <span className="tab-label">{skillGroup.category}</span>
            </button>
          ))}
        </div>

        {/* Skill Details */}
        <div className="skills-content">
          <h3 className="skills-category-title">{activeCategory}</h3>
          
          <div className="skills-grid-layout">
            {currentSkills.map((skill) => (
              <div key={skill.name} className="skill-card-item">
                <div className="skill-info-row">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
                <div className="skill-progress-bg">
                  <div 
                    className="skill-progress-fill"
                    style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="skills-note">
            <p>* Proficiency levels indicate self-assessed experimental, project-level, and hackathon experience.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
