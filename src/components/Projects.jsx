import React from 'react';
import './Projects.css';
import { Github, ExternalLink, ShieldCheck, Eye, Activity } from 'lucide-react';

const Projects = () => {
  const projectsList = [
    {
      title: "GuardNet: Violence Recognition",
      category: "Deep Learning (DL)",
      description: "An efficient Deep Learning approach for Real-Time Public Safety via Violence Recognition.",
      techStack: ["Python", "Machine Learning", "Data Pipelines", "EDA"],
      achievements: [
        "Collected & validated large-scale video datasets for model evaluation.",
        "Built automated dataset preparation data pipelines in Python.",
        "Performed EDA to identify dataset imbalances."
      ],
      icon: <ShieldCheck className="project-type-icon neon-purple" />,
      github: "https://github.com/Veer-45/GuardNet-Violence-Recognition",
      live: "https://ieeexplore.ieee.org/document/11284226"
    },
    {
      title: "HemoVision: Hemoglobin Estimation",
      category: "Computer Vision",
      description: "A computer vision pipeline detecting the conjunctival region from eye images to accurately predict hemoglobin levels.",
      techStack: ["OpenCV", "HaarCascade", "Python", "Feature Extraction"],
      achievements: [
        "Accounted for gender-based variations in estimation model.",
        "Executed image segmentation and pixel intensity analysis.",
        "Boosted absolute prediction accuracy."
      ],
      icon: <Eye className="project-type-icon neon-cyan" />,
      github: "https://github.com/Veer-45/HemoVision-Hemoglobin-Estimation", // Add the Github Link here when ready
      live: null
    },
    {
      title: "Stock Market Data Analysis",
      category: "Financial Analytics",
      description: "End-to-end historical stock market data evaluation relying structured programming and interactive visualization.",
      techStack: ["SQL", "Python", "Excel Dashboards", "Statistics"],
      achievements: [
        "Cleaned and processed mass price and volume data.",
        "Built dynamic Excel dashboards to spot trends easily.",
        "Applied foundational statistical analysis to evaluate market patterns."
      ],
      icon: <Activity className="project-type-icon neon-blue" />,
      github: "#",
      live: null
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <div className="projects-grid">
          {projectsList.map((project, index) => (
            <div key={index} className="project-card glass-card">
              <div className="project-header">
                {project.icon}
                <span className="project-category">{project.category}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-achievements">
                <ul>
                  {project.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech">
                {project.techStack.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.github} className="btn-icon" target="_blank" rel="noopener noreferrer">
                  <Github size={20} /> <span>Code</span>
                </a>
                {project.live && (
                  <a href={project.live} className="btn-icon" target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={20} /> <span>Live Demo / Paper</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
