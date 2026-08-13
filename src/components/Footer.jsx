import React from 'react';
import { Mail, ChevronUp } from 'lucide-react';
import { Github, Linkedin, Instagram, Youtube } from './BrandIcons';
import { portfolioConfig } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const socials = portfolioConfig.socials;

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
    <footer className="footer-panel">
      <div className="footer-container">
        {/* Top block */}
        <div className="footer-top-row">
          {/* Logo & Slogan */}
          <div className="footer-brand">
            <div className="footer-logo" onClick={() => handleScrollTo('home')}>
              <span className="logo-name">{portfolioConfig.personalInfo.name}</span>
            </div>
            <p className="footer-slogan">Building technology with creativity and purpose.</p>
          </div>

          {/* Quick links sitemap */}
          <div className="footer-links-grid">
            <h4 className="footer-subheading">Navigation</h4>
            <ul className="footer-sitemap">
              <li><button onClick={() => handleScrollTo('home')}>Home</button></li>
              <li><button onClick={() => handleScrollTo('about')}>About</button></li>
              <li><button onClick={() => handleScrollTo('skills')}>Skills</button></li>
              <li><button onClick={() => handleScrollTo('projects')}>Projects</button></li>
              <li><button onClick={() => handleScrollTo('experience')}>Experience</button></li>
              <li><button onClick={() => handleScrollTo('achievements')}>Achievements</button></li>
              <li><button onClick={() => handleScrollTo('contact')}>Contact</button></li>
            </ul>
          </div>

          {/* Social connections */}
          <div className="footer-social-column">
            <h4 className="footer-subheading">Connect</h4>
            <div className="footer-socials-row">
              <a href={socials.github} target="_blank" rel="noreferrer" title="GitHub"><Github size={18} /></a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" title="LinkedIn"><Linkedin size={18} /></a>
              <a href={socials.instagram} target="_blank" rel="noreferrer" title="Instagram"><Instagram size={18} /></a>
              <a href={socials.youtube} target="_blank" rel="noreferrer" title="YouTube"><Youtube size={18} /></a>
              <a href={socials.email} title="Email"><Mail size={18} /></a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider"></div>

        {/* Bottom block */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            &copy; 2026 {portfolioConfig.personalInfo.name}. All rights reserved.
          </p>
          
          <button className="footer-back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} title="Back to Top">
            <span>Back to Top</span>
            <ChevronUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
