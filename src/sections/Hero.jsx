import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Download, MessageSquare, Cpu, Code, Brain, Globe, Palette, Camera } from 'lucide-react';
import { Github, Linkedin, Instagram, Youtube } from '../components/BrandIcons';
import { portfolioConfig } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const { headline, subheadline, typingRoles, introduction, resumePath } = portfolioConfig.personalInfo;
  const socials = portfolioConfig.socials;

  // Typing effect state
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const fullText = typingRoles[roleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause at the end of word
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % typingRoles.length);
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingRoles, typingSpeed]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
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
    <section id="home" className="hero-section">
      <div className="hero-grid">
        {/* Left Side: Content */}
        <div className="hero-content">
          <div className="badge-glow">Creative Portfolio</div>
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{portfolioConfig.personalInfo.name}</span>
          </h1>
          
          <div className="hero-typing-container">
            <span className="static-text">I am a </span>
            <span className="typing-text">{currentText}</span>
            <span className="typing-cursor">|</span>
          </div>

          <p className="hero-intro">{introduction}</p>

          {/* CTA Buttons */}
          <div className="hero-ctas">
            <button className="btn btn-primary" onClick={() => handleScrollTo('projects')}>
              <span>View My Work</span>
              <ArrowRight size={16} />
            </button>
            <a href={resumePath} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <Download size={16} />
              <span>Resume</span>
            </a>
            <button className="btn btn-text" onClick={() => handleScrollTo('contact')}>
              <MessageSquare size={16} />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="hero-social-links">
            <a href={socials.github} target="_blank" rel="noreferrer" title="GitHub"><Github size={20} /></a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" title="LinkedIn"><Linkedin size={20} /></a>
            <a href={socials.instagram} target="_blank" rel="noreferrer" title="Instagram"><Instagram size={20} /></a>
            <a href={socials.youtube} target="_blank" rel="noreferrer" title="YouTube"><Youtube size={20} /></a>
            <a href={socials.email} title="Email"><Mail size={20} /></a>
          </div>
        </div>

        {/* Right Side: Futuristic Technology Visual */}
        <div className="hero-visual">
          <div className="visual-circle-glow"></div>
          
          {/* Floating cards */}
          <div className="floating-card c-ai">
            <div className="card-icon"><Brain size={22} className="icon-ai" /></div>
            <div className="card-info">
              <h4>AI / ML</h4>
              <div className="card-sub">Random Forest, PCA</div>
            </div>
            <div className="card-sparkle"></div>
          </div>

          <div className="floating-card c-code">
            <div className="card-icon"><Code size={22} className="icon-code" /></div>
            <div className="card-info">
              <h4>Code</h4>
              <div className="card-sub">React, Python, C++</div>
            </div>
          </div>

          <div className="floating-card c-stm">
            <div className="card-icon"><Cpu size={22} className="icon-stm" /></div>
            <div className="card-info">
              <h4>STM32</h4>
              <div className="card-sub">GPIO, HAL, Clock</div>
            </div>
            <div className="stm-led-indicator">
              <div className="led blinking-fast"></div>
              <div className="led blinking-slow"></div>
            </div>
          </div>

          <div className="floating-card c-web">
            <div className="card-icon"><Globe size={22} className="icon-web" /></div>
            <div className="card-info">
              <h4>Web Dev</h4>
              <div className="card-sub">Full Stack, Vite</div>
            </div>
          </div>

          <div className="floating-card c-design">
            <div className="card-icon"><Palette size={22} className="icon-design" /></div>
            <div className="card-info">
              <h4>Design</h4>
              <div className="card-sub">UI/UX, Figma</div>
            </div>
          </div>

          <div className="floating-card c-photo">
            <div className="card-icon"><Camera size={22} className="icon-photo" /></div>
            <div className="card-info">
              <h4>Photography</h4>
              <div className="card-sub">Color, Aperture</div>
            </div>
          </div>

          {/* Grid lines or connection wires mockup background */}
          <svg className="visual-connecting-wires" viewBox="0 0 400 400">
            <path d="M 200,200 L 80,100" stroke="var(--glass-border)" strokeWidth="1" strokeDasharray="5,5" fill="none" />
            <path d="M 200,200 L 320,100" stroke="var(--glass-border)" strokeWidth="1" strokeDasharray="5,5" fill="none" />
            <path d="M 200,200 L 60,260" stroke="var(--glass-border)" strokeWidth="1" strokeDasharray="5,5" fill="none" />
            <path d="M 200,200 L 340,260" stroke="var(--glass-border)" strokeWidth="1" strokeDasharray="5,5" fill="none" />
            <path d="M 200,200 L 200,320" stroke="var(--glass-border)" strokeWidth="1" strokeDasharray="5,5" fill="none" />
            <circle cx="200" cy="200" r="4" fill="var(--accent-secondary)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
