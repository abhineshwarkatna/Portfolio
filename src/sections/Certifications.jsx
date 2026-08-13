import React, { useState, useEffect, useRef } from 'react';
import { Award, ShieldCheck, ExternalLink, Calendar, Milestone, FileBadge } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import './Certifications.css';

export default function Certifications() {
  const { certifications } = portfolioConfig;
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
    <section id="certifications" className={`certifications-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      <div className="section-header">
        <h2>
          Credentials & <span className="gradient-text">Certifications</span>
        </h2>
        <p>A compilation of professional credentials, course achievements, and competition outputs</p>
      </div>

      <div className="certifications-grid">
        {certifications.map((cert) => {
          const isSpecial = cert.id === 'cert-hackathon';
          return (
            <div key={cert.id} className={`cert-card glass-card ${isSpecial ? 'cert-special' : ''}`}>
              {isSpecial && <div className="cert-special-ribbon">WINNER</div>}
              
              <div className="cert-header-icon">
                <FileBadge size={32} className={isSpecial ? 'icon-special' : 'icon-norm'} />
              </div>

              <div className="cert-details">
                <h4 className="cert-name">{cert.name}</h4>
                <p className="cert-issuer">{cert.issuer}</p>

                <div className="cert-meta-info">
                  <span className="cert-meta-item">
                    <Calendar size={12} />
                    <span>Issued: {cert.date}</span>
                  </span>
                  <span className="cert-meta-item">
                    <Milestone size={12} />
                    <span>ID: {cert.credentialId}</span>
                  </span>
                </div>
              </div>

              <div className="cert-action-row">
                <a
                  href={cert.credentialLink}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn ${isSpecial ? 'btn-primary' : 'btn-secondary'} cert-verify-btn`}
                  onClick={(e) => {
                    if (cert.credentialLink === '#') e.preventDefault();
                  }}
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
