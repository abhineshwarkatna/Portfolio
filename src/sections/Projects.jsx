import React, { useState, useEffect, useRef } from 'react';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import { portfolioConfig } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  const { projects } = portfolioConfig;
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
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

  const filterCategories = [
    { label: 'All', value: 'All' },
    { label: 'AI & Machine Learning', value: 'Artificial Intelligence' },
    { label: 'Web Development', value: 'Web Development' },
    { label: 'Embedded Systems', value: 'Embedded Systems' },
    { label: 'Design & Innovation', value: 'Design Thinking' }
  ];

  // Filter projects logic
  const filteredProjects = projects.filter((project) => {
    if (filter === 'All') return true;
    return project.category.toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <section id="projects" className={`projects-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      <div className="section-header">
        <h2>
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p>A showcase of research, firmware routines, web applications, and physical designs</p>
      </div>

      {/* Filter Categories Bar */}
      <div className="projects-filters">
        {filterCategories.map((cat) => (
          <button
            key={cat.value}
            className={`filter-btn ${filter === cat.value ? 'active' : ''}`}
            onClick={() => setFilter(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenModal={() => setActiveProject(project)}
          />
        ))}
      </div>

      {/* Project Case Study Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
