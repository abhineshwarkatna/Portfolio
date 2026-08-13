import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import './About.css';

// Counter component for animated statistics
function StatCounter({ value, label, description }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Parse target integer from string (e.g. "15+" -> 15)
    const targetStr = String(value);
    const targetNum = parseInt(targetStr.replace(/[^0-9]/g, ''), 10) || 0;
    const suffix = targetStr.replace(/[0-9]/g, '');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 1500; // ms
          const increment = Math.ceil(targetNum / (duration / 16)); // ~60fps
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= targetNum) {
              setCount(targetNum);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 16);
          
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) observer.unobserve(elementRef.current);
    };
  }, [value, hasAnimated]);

  // Determine suffix
  const targetStr = String(value);
  const suffix = targetStr.replace(/[0-9]/g, '');

  return (
    <div className="stat-card glass-card" ref={elementRef}>
      <h3 className="stat-value gradient-text-purple">
        {hasAnimated ? `${count}${suffix}` : `0${suffix}`}
      </h3>
      <h4 className="stat-label">{label}</h4>
      <p className="stat-desc">{description}</p>
    </div>
  );
}

export default function About() {
  const { name, aboutNarrative, interestsList, stats } = portfolioConfig.personalInfo;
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
    <section id="about" className={`about-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      <div className="section-header">
        <h2>
          About <span className="gradient-text">Me</span>
        </h2>
        <p>Combining engineering, design, and entrepreneurial spirit</p>
      </div>

      <div className="about-grid">
        {/* Left Side: Bio and Interests */}
        <div className="about-bio-container">
          <div className="about-bio-card glass-card">
            <div className="card-decor-glow"></div>
            <div className="bio-header">
              <Sparkles className="bio-icon" size={24} />
              <h3>Who I Am</h3>
            </div>
            
            <p className="bio-text">{aboutNarrative}</p>

            <h4 className="interests-heading">What I enjoy doing:</h4>
            <div className="interests-grid">
              {interestsList.map((interest, idx) => (
                <div key={idx} className="interest-item">
                  <CheckCircle2 size={16} className="interest-icon" />
                  <span>{interest}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Animated Stats Grid */}
        <div className="about-stats-container">
          <div className="stats-grid">
            {stats.map((stat, idx) => (
              <StatCounter
                key={idx}
                value={stat.value}
                label={stat.label}
                description={stat.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
