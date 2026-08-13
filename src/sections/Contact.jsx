import React, { useState, useEffect, useRef } from 'react';
import { Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import { portfolioConfig } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const socials = portfolioConfig.socials;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Form validation check
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }

    // Simulate API request (2 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 2000);
  };

  return (
    <section id="contact" className={`contact-section reveal ${isVisible ? 'active' : ''}`} ref={sectionRef}>
      <div className="section-header">
        <h2>
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p>Let's collaborate on innovative ideas and technology solutions</p>
      </div>

      <div className="contact-grid glass-card">
        {/* Left Side: Contact details */}
        <div className="contact-details-side">
          <div className="contact-details-glow"></div>
          <h3 className="contact-prompt-heading">Let's build something meaningful together.</h3>
          <p className="contact-prompt-text">
            I am always open to discussing web development, AI classification models, firmware routines, or design collaborations. Fill out the form or reach out through my social channels.
          </p>

          <div className="contact-links-list">
            <a href={socials.email} className="contact-link-item">
              <span className="contact-icon-wrapper"><Mail size={18} /></span>
              <div>
                <span className="item-label">Direct Email</span>
                <span className="item-val">abhineshwar.placeholder@gmail.com</span>
              </div>
            </a>
            
            <a href={socials.github} target="_blank" rel="noreferrer" className="contact-link-item">
              <span className="contact-icon-wrapper"><Github size={18} /></span>
              <div>
                <span className="item-label">GitHub Profile</span>
                <span className="item-val">github.com/abhineshwar-placeholder</span>
              </div>
            </a>

            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="contact-link-item">
              <span className="contact-icon-wrapper"><Linkedin size={18} /></span>
              <div>
                <span className="item-label">LinkedIn Connection</span>
                <span className="item-val">linkedin.com/in/abhineshwar-placeholder</span>
              </div>
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="contact-form-side">
          {submitStatus === 'success' ? (
            <div className="form-success-message">
              <CheckCircle size={50} className="success-icon" />
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
              <button className="btn btn-secondary btn-success-reset" onClick={() => setSubmitStatus(null)}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h4 className="form-title">Send Secure Message</h4>
              
              {submitStatus === 'error' && (
                <div className="form-error-banner">
                  <AlertCircle size={16} />
                  <span>Please fill out all required fields (*).</span>
                </div>
              )}

              <div className="form-row">
                <div className="input-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Collaboration proposal"
                />
              </div>

              <div className="input-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary form-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
