import React from 'react';
import './Footer.css';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <a href="#" className="logo">
            <span className="text-gradient">Raj.</span>Veer
          </a>
          <p className="footer-tagline">Data Analyst & AI/ML Engineer.</p>
        </div>
        
        <div className="footer-socials">
          <a href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
          <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
          <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} Raj Veer. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
