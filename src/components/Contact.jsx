import React, { useState } from 'react';
import './Contact.css';
import { Mail, Github, Linkedin, Send, Phone } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-container glass-card">
          <div className="contact-info">
            <h3>Let's collaborate!</h3>
            <p className="contact-desc">
              I'm always open to discussing data-driven projects, machine learning applications, or full-time opportunities. Willing to relocate to Pune, Hyderabad, or Bangalore!
            </p>
            
            <div className="contact-links">
              <a href="mailto:rajuttamveer2003@gmail.com" className="contact-link-item">
                <div className="contact-icon"><Mail size={24} /></div>
                <div>
                  <h4>Email</h4>
                  <span>rajuttamveer2003@gmail.com</span>
                </div>
              </a>
              <a href="tel:+918591277803" className="contact-link-item">
                <div className="contact-icon"><Phone size={24} /></div>
                <div>
                  <h4>Phone</h4>
                  <span>+91 8591277803</span>
                </div>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link-item">
                <div className="contact-icon"><Linkedin size={24} /></div>
                <div>
                  <h4>LinkedIn</h4>
                  <span>Let's Connect</span>
                </div>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link-item">
                <div className="contact-icon"><Github size={24} /></div>
                <div>
                  <h4>GitHub</h4>
                  <span>My Repositories</span>
                </div>
              </a>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required 
                  placeholder="Your Name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required 
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required 
                  placeholder="Tell me about your project or opportunity..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn">
                Send Message <Send size={18} className="send-icon" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
