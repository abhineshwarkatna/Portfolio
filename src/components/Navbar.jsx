import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Mail, FileText } from 'lucide-react';
import { Github, Linkedin, Instagram, Youtube } from './BrandIcons';
import { portfolioConfig } from '../data/portfolioData';
import { useActiveSection } from '../utils/useActiveSection';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Education', id: 'education' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' }
  ];

  const sectionIds = navItems.map(item => item.id);
  const activeSection = useActiveSection(sectionIds, 150);

  // Monitor scroll for glass blurring effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme toggle helper
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'light') {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
  };

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="nav-logo" onClick={() => handleNavClick('home')}>
          <span className="logo-name">{portfolioConfig.personalInfo.name}</span>
        </div>

        {/* Desktop Menu */}
        <ul className="nav-links-desktop">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link-btn ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right side controls */}
        <div className="nav-controls-desktop">
          {/* Theme Toggle */}
          <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Social Icons */}
          <div className="nav-socials">
            <a href={portfolioConfig.socials.github} target="_blank" rel="noreferrer" title="GitHub">
              <Github size={18} />
            </a>
            <a href={portfolioConfig.socials.linkedin} target="_blank" rel="noreferrer" title="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>

          {/* Resume Button */}
          <a
            href={portfolioConfig.personalInfo.resumePath}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary nav-resume-btn"
          >
            <FileText size={16} />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="nav-mobile-controls">
          <button className="theme-toggle-btn mobile-only" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`nav-drawer-mobile ${isOpen ? 'open' : ''}`}>
        <ul className="nav-links-mobile">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link-mobile-btn ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
          <li className="mobile-resume-li">
            <a
              href={portfolioConfig.personalInfo.resumePath}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mobile-resume-btn"
              onClick={() => setIsOpen(false)}
            >
              <FileText size={16} />
              <span>Resume</span>
            </a>
          </li>
          <li className="mobile-socials-li">
            <div className="mobile-drawer-socials">
              <a href={portfolioConfig.socials.github} target="_blank" rel="noreferrer"><Github size={20} /></a>
              <a href={portfolioConfig.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
              <a href={portfolioConfig.socials.instagram} target="_blank" rel="noreferrer"><Instagram size={20} /></a>
              <a href={portfolioConfig.socials.youtube} target="_blank" rel="noreferrer"><Youtube size={20} /></a>
              <a href={portfolioConfig.socials.email}><Mail size={20} /></a>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
}
