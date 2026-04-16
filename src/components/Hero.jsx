import React from 'react';
import Spline from '@splinetool/react-spline';
import './Hero.css';
import { ChevronRight, Download, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">

      {/* Background Spline Container */}
      <div className="hero-spline-bg animate-fade-in delay-200">
        <Spline scene="https://prod.spline.design/hAM7LyUo0qjgCOLi/scene.splinecode" />
      </div>

      <div className="container hero-container">

        {/* Centered Text Content with Glass Effect */}
        <div className="hero-content animate-fade-in">
          <div className="badge">Available for Work</div>
          <h1 className="hero-title">
            Hi, I'm <br />
            <span className="text-gradient">Raj Veer</span>
          </h1>
          <h2 className="hero-subtitle">
            Data Analyst | AI/ML Engineer
          </h2>
          <p className="hero-description">
            Data Analyst with strong experience in SQL, Excel, and data processing. I specialize in analyzing large datasets, generating insights using Python & Power BI, and building scalable machine learning models.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects <ChevronRight size={18} style={{ verticalAlign: "middle", marginLeft: "4px" }} />
            </a>
            <a href="/resume_da3_ms.pdf" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              <Download size={18} style={{ verticalAlign: "middle", marginRight: "6px" }} /> Resume
            </a>
            <a href="#contact" className="btn btn-outline glow-on-hover">
              <Mail size={18} style={{ verticalAlign: "middle", marginRight: "6px" }} /> Contact Me
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
