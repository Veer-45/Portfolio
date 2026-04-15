import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: "AIML Research Intern",
      company: "Aeromac Dynamics Pvt Ltd",
      duration: "Jan 2026 - Mar 2026 | Navi Mumbai",
      contributions: [
        "Performed exploratory data analysis (EDA) on structured datasets using Python, SQL queries, and Excel to identify patterns, trends, and anomalies.",
        "Built, trained, and evaluated machine learning models using Scikit-learn, comparing algorithms and tuning hyperparameters.",
        "Conducted statistical analysis and feature engineering to extract meaningful variables from raw datasets.",
        "Documented analytical insights and created Excel-based reports to support research and decision-making."
      ]
    },
    {
      role: "Business Intelligence Associate",
      company: "Antraweb Technologies",
      duration: "Jun 2025 - Nov 2025 | Navi Mumbai",
      contributions: [
        "Gathered business requirements from stakeholders and translated them into data analysis, reporting, and dashboard solutions.",
        "Extracted and analyzed data using SQL queries and Excel (joins, aggregations, filtering) to generate business insights.",
        "Developed interactive dashboards and KPI reports using Excel, Tableau, and Power BI to monitor business performance."
      ]
    },
    {
      role: "B.E. in Artificial Intelligence and Machine Learning",
      company: "Sies Graduate School Of Technology (Mumbai University)",
      duration: "Dec 2021 - May 2025 | Nerul",
      contributions: [
        "Graduated with a CGPA of 8.34.",
        "Extensive coursework covering Advanced Python Libraries Certification, Data Analytics & Statistics, Database Management Systems, and Data Mining."
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Experience & Education</h2>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <h4 className="timeline-company">{exp.company}</h4>
                  </div>
                  <span className="timeline-duration">{exp.duration}</span>
                </div>
                
                <ul className="timeline-contributions">
                  {exp.contributions.map((contribution, i) => (
                    <li key={i}>{contribution}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
