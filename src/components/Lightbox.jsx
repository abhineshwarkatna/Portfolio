import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Camera, Image, Layers } from 'lucide-react';
import './Lightbox.css';

export default function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  // Render a beautiful stylized mockup card based on type
  const renderMockup = (category, title) => {
    switch (category.toLowerCase()) {
      case 'photography':
        return (
          <div className="lightbox-mockup-graphic ph-mock">
            <div className="aperture-overlay"></div>
            <div className="focus-brackets"></div>
            <div className="mockup-label">
              <Camera size={24} />
              <span>SHOT CAPTURED</span>
            </div>
            <p className="mockup-title">{title}</p>
          </div>
        );
      case 'design':
        return (
          <div className="lightbox-mockup-graphic ds-mock">
            <div className="vector-grid-lines"></div>
            <div className="mockup-label">
              <Layers size={24} />
              <span>UI DESIGN WORKSPACE</span>
            </div>
            <p className="mockup-title">{title}</p>
          </div>
        );
      default:
        return (
          <div className="lightbox-mockup-graphic tech-mock">
            <div className="matrix-particles"></div>
            <div className="mockup-label">
              <Image size={24} />
              <span>CREATIVE LAB PREVIEW</span>
            </div>
            <p className="mockup-title">{title}</p>
          </div>
        );
    }
  };

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-close-btn" onClick={onClose} aria-label="Close Lightbox">
        <X size={24} />
      </button>

      {/* Prev Button */}
      <button className="lightbox-nav-btn btn-prev" onClick={(e) => { e.stopPropagation(); onPrev(); }}>
        <ChevronLeft size={36} />
      </button>

      {/* Content wrapper */}
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-image-container">
          {renderMockup(item.category, item.title)}
        </div>
        
        <div className="lightbox-info">
          <span className="lightbox-category">{item.category}</span>
          <h3 className="lightbox-title">{item.title}</h3>
          <p className="lightbox-detail">{item.detail}</p>
        </div>
      </div>

      {/* Next Button */}
      <button className="lightbox-nav-btn btn-next" onClick={(e) => { e.stopPropagation(); onNext(); }}>
        <ChevronRight size={36} />
      </button>
    </div>
  );
}
