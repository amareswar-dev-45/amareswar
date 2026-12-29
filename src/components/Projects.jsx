import React from 'react';
import Tilt3DCard from './Tilt3DCard';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      index: '01',
      title: 'Multimodal Healthcare Triage Assistant',
      description:
        'Helps users prepare their prescription and medical information before proceeding to the Medical AI assistant.',
      tag: 'Healthcare AI • Multimodal',
      githubUrl: 'https://github.com/amareswar-dev-45/doctorhelp.in',
      liveUrl: 'https://doctorhelp-in.vercel.app/',
    },
    {
      index: '02',
      title: 'Career AI',
      description:
        'An all-in-one career development platform featuring Skills Gap Analysis, Company Intelligence, Job Search, Communication Practice, AI Interview Preparation, and Application Tracking.',
      tag: 'AI Career Platform',
      githubUrl: 'https://github.com/amareswar-dev-45/Gnani-AI/tree/main/CareerAI',
      liveUrl: 'https://gnani-ai.vercel.app/',
    },
    {
      index: '03',
      title: 'KSP Pathshala',
      description:
        'A learning platform where students and teachers can create quizzes, view rankings, check marks, access solutions, and manage their learning activities.',
      tag: 'EdTech • Full-Stack',
      githubUrl: 'https://github.com/amareswar-dev-45/ksppathsalazone',
      liveUrl: 'https://ksppathsalazone.vercel.app/',
    },
  ];

  return (
    <section id="projects" className="projects section-3d">
      <div className="projects-container">
        <div className="projects-header">
          <span className="section-kicker">05 / SELECTED WORK</span>
          <h2 className="section-title">Projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <Tilt3DCard key={project.index} className="project-card-3d" maxTilt={12} depth={32}>
              <div className="project-top">
                <span className="project-index depth-layer-1">{project.index}</span>
                <span className="project-tag depth-layer-2">{project.tag}</span>
              </div>
              <h3 className="project-title depth-layer-2">{project.title}</h3>
              <p className="project-description depth-layer-1">{project.description}</p>
              <div className="project-actions depth-layer-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn project-btn-github"
                >
                  <svg className="project-btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn project-btn-live"
                >
                  <svg className="project-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  Live Demo
                </a>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
