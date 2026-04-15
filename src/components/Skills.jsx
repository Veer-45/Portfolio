import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Data Analytics & BI",
      icon: "📊",
      skills: ["SQL (Advanced)", "Excel Analytics", "Tableau", "Power BI", "Data Modeling", "KPI Tracking"]
    },
    {
      title: "Data Engineering",
      icon: "⚙️",
      skills: ["Python", "Pandas", "NumPy", "MySQL", "ETL Workflows", "Data Cleaning", "Data Warehouse"]
    },
    {
      title: "Financial Analysis",
      icon: "📈",
      skills: ["Market Data Structures", "Equity Markets", "Price Volume Analytics", "Corporate Actions Tracking", "Financial Validations"]
    },
    {
      title: "AI & Machine Learning",
      icon: "🧠",
      skills: ["Deep Learning", "Computer Vision", "OpenCV", "Scikit-learn", "Hyperparameter Tuning", "Spline 3D"]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Technical Expertise</h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card glass-card">
              <div className="skill-header">
                <span className="skill-icon">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
