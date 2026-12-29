import React from 'react';
import Tilt3DCard from './Tilt3DCard';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      accent: '#00d4ff',
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      title: 'Backend',
      accent: '#818cf8',
      skills: ['Node.js', 'Express.js', 'Python'],
    },
    {
      title: 'Database',
      accent: '#34d399',
      skills: ['MongoDB', 'Supabase', 'Mysql'],
    },
    {
      title: 'Programming',
      accent: '#fbbf24',
      skills: ['Java', 'Data Structures & Algorithms'],
    },
    {
      title: 'AI Tools',
      accent: '#fbbf24',
      skills: ['Antigravity', 'Github Copilot', 'Codex', 'Gemini', 'Claude'],
    },
    {
      title: 'Deployment',
      accent: '#fbbf24',
      skills: ['vercel', 'github', 'Render', 'AWS', 'Docker'],
    },
  ];

  return (
    <section id="skills" className="skills section-3d">
      <div className="skills-container">
        <div className="skills-header">
          <span className="section-kicker">03 / TECH CONSTELLATION</span>
          <h2 className="section-title">Skills</h2>
        </div>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <Tilt3DCard key={index} className="skill-card-3d" maxTilt={14} depth={30}>
              <h3 className="skill-category depth-layer-2" style={{ color: category.accent }}>
                {category.title}
              </h3>
              <ul className="skill-list depth-layer-1">
                {category.skills.map((skill, i) => (
                  <li key={i} className="skill-item">
                    <span className="skill-dot" style={{ background: category.accent }} />
                    {skill}
                  </li>
                ))}
              </ul>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
