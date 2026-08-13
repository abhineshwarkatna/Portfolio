import React, { useState, useEffect, useRef } from 'react';
import { Camera, Palette, Video, Cpu, Lightbulb, Rocket, Globe, Focus, Image, ZoomIn } from 'lucide-react';
import Lightbox from '../components/Lightbox';
import { portfolioConfig } from '../data/portfolioData';
import './BeyondCode.css';

export default function BeyondCode() {
  const { heading, tagline, description, items, gallery } = portfolioConfig.creativeInterests;
  
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);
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

  const getCreativeIcon = (iconName) => {
    switch (iconName.toLowerCase()) {
      case 'camera': return <Camera size={22} className="creative-icon" />;
      case 'palette': return <Palette size={22} className="creative-icon" />;
      case 'video': return <Video size={22} className="creative-icon" />;
      case 'cpu': return <Cpu size={22} className="creative-icon" />;
      case 'lightbulb': return <Lightbulb size={22} className="creative-icon" />;
      case 'rocket': return <Rocket size={22} className="creative-icon" />;
      default: return <Globe size={22} className="creative-icon" />;
    }
  };

  // Filter logic
  const filteredGallery = gallery.filter((item) => {
    if (activeFilter === 'All') return true;
    return item.category.toLowerCase() === activeFilter.toLowerCase();
  });

  const handlePrev = () => {
    setActiveLightboxIndex((prevIndex) => {
      if (prevIndex === 0) return filteredGallery.length - 1;
      return prevIndex - 1;
    });
  };

  const handleNext = () => {
    setActiveLightboxIndex((prevIndex) => {
      if (prevIndex === filteredGallery.length - 1) return 0;
      return prevIndex + 1;
    });
  };

  const galleryFilters = ['All', 'Photography', 'Design', 'Technology', 'Projects'];

  return (
    <section id="gallery" className={`beyond-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      {/* Narrative Intro */}
      <div className="section-header">
        <h2>
          {heading} <span className="gradient-text-purple">Journey</span>
        </h2>
        <p>{tagline}</p>
      </div>

      <div className="beyond-intro-block glass-card">
        <div className="beyond-intro-glow"></div>
        <p className="creative-narrative">{description}</p>

        {/* Interests Grid */}
        <div className="creative-interests-grid">
          {items.map((item) => (
            <div key={item.id} className="creative-interest-card">
              <div className="creative-interest-icon-box">
                {getCreativeIcon(item.icon)}
              </div>
              <h4 className="creative-interest-title">{item.title}</h4>
              <p className="creative-interest-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Media Gallery Section */}
      <div className="gallery-header">
        <h3>Creative <span className="gradient-text-purple">Portfolio Gallery</span></h3>
        <p>A visual log of design wireframes, hardware setups, and photography perspectives</p>
        
        {/* Filters */}
        <div className="gallery-filters">
          {galleryFilters.map((filter) => (
            <button
              key={filter}
              className={`gallery-filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => {
                setActiveFilter(filter);
                setActiveLightboxIndex(null);
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Masonry Grid */}
      <div className="gallery-masonry-grid">
        {filteredGallery.map((item, index) => (
          <div
            key={item.id}
            className="gallery-item-card glass-card"
            onClick={() => setActiveLightboxIndex(index)}
          >
            {/* Visual Frame overlay */}
            <div className="gallery-item-graphic-wrap">
              <div className="gallery-camera-grid">
                <Focus size={32} className="focus-aim-icon" />
              </div>
              <span className="gallery-card-category">{item.category}</span>
              <div className="gallery-card-hover-overlay">
                <ZoomIn size={24} />
                <span>Zoom Perspective</span>
              </div>
              <div className="gallery-item-placeholder">
                <span>{item.placeholderText}</span>
              </div>
            </div>

            <div className="gallery-item-info">
              <h4>{item.title}</h4>
              <p>{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Pop-up */}
      {activeLightboxIndex !== null && filteredGallery[activeLightboxIndex] && (
        <Lightbox
          item={filteredGallery[activeLightboxIndex]}
          onClose={() => setActiveLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
