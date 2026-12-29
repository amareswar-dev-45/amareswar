import React from 'react';
import Tilt3DCard from './Tilt3DCard';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about section-3d">
      <div className="about-container">
        <Tilt3DCard className="about-card-3d" maxTilt={9} depth={32}>
          <span className="section-kicker depth-layer-1">02 / ORIGIN STORY</span>
          <h2 className="section-title depth-layer-2">MY JOURNEY</h2>
          <p className="about-text depth-layer-1">
            I'm Amareswar Nayak, a Computer Science student, aspiring Software Engineer, and Entrepreneur passionate about building impactful products and solving real-world problems.
          </p>
          <p className="about-text depth-layer-1">
            I have professional experience as a Junior SDE Intern at FlashNow and specialize in MERN Stack, Java, DSA, and AI Engineering. I enjoy problem-solving, system design, software architecture, and turning ideas into scalable applications.
          </p>
          <p className="about-text depth-layer-1">
            I'm also a State-Level Hackathon Winner, a freelancer with 5+ happy clients, and the founder of LaunchXpax, a startup focused on empowering students with career opportunities.
          </p>
          <div className="about-tags depth-layer-3">
            <span className="tag">Problem Solver</span>
            <span className="tag">FreeLancer</span>
            <span className="tag">Creative Thinker</span>
            <span className="tag">Team Player</span>
            <span className="tag">Team Leader</span>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
};

export default About;
