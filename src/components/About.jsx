import React from 'react';
import './About.css';
import { BrainCircuit, LineChart, Code2, Target, Database, Blocks } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text glass-card">
            <h3>Turning raw data into financial insights and intelligent models</h3>
            <p>
              I am a meticulous <strong>Data Analyst and AI/ML Engineer</strong> with hands-on exposure to data validation, ETL workflows, and KPI reporting. I am deeply experienced in cleaning, structuring, and analyzing large datasets while ensuring data accuracy and quality.
            </p>
            <p>
              Holding a Bachelor of Engineering in Artificial Intelligence and Machine Learning from Sies Graduate School Of Technology, I pair my statistical foundation with a strong interest in financial markets, securities data, and business market analytics.
            </p>
            
            <ul className="about-bullets">
              <li>
                <Target className="bullet-icon" />
                <span>Improving data workflows through automation & validation</span>
              </li>
              <li>
                <Database className="bullet-icon" />
                <span>Proficient in advanced SQL, Data Modeling & ETL</span>
              </li>
              <li>
                <Blocks className="bullet-icon" />
                <span>Building KPIs & Dashboards using Tableau and Power BI</span>
              </li>
            </ul>
          </div>
          
          <div className="about-highlights">
            <div className="highlight-card glass-card">
              <LineChart className="highlight-icon neon-cyan" />
              <h4>Financial Data Analytics</h4>
              <p>Analyzing equity market pricing, volume data handling, and monitoring corporate actions such as stock splits and dividends.</p>
            </div>
            
            <div className="highlight-card glass-card">
              <BrainCircuit className="highlight-icon neon-purple" />
              <h4>AI / ML Engineering</h4>
              <p>Developing computer vision pipelines (OpenCV), training real-time deep learning models, and optimizing algorithms.</p>
            </div>
            
            <div className="highlight-card glass-card">
              <Code2 className="highlight-icon neon-blue" />
              <h4>Business Intelligence</h4>
              <p>Translating stakeholder requirements into interactive dashboards, KPI reporting, and actionable business insights.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
