import React from 'react';
import Tilt3DCard from './Tilt3DCard';
import profileImage from '../assets/profile.jpg';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero section-3d">
      <div className="hero-container">
        <Tilt3DCard className="hero-card-3d" maxTilt={10} depth={36}>
          <div className="hero-content">
            <span className="hero-pill depth-layer-1">3D INTERACTIVE PORTFOLIO</span>
            <h1 className="hero-title depth-layer-2">
              <span className="hero-name">AMARESWAR</span>
              <span className="hero-name">NAYAK</span>
            </h1>
            <p className="hero-subtitle depth-layer-1">
              MERN Developer | FREELANCER | JAVA &amp; DSA LEARNER
            </p>
            <div className="hero-buttons depth-layer-3">
              <button
                className="btn-primary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects
              </button>
              <button
                className="btn-secondary"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contact Me
              </button>
            </div>
            <div className="hero-social depth-layer-2">
              <a
                href="https://www.linkedin.com/in/amareswar-nayak-2b41b5301"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="mailto:nayakamareswar3@gmail.com" aria-label="Email">
                <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
            </div>
          </div>
        </Tilt3DCard>

        <div className="hero-mobile-avatar">
          <Tilt3DCard className="avatar-3d-frame" maxTilt={16} depth={25}>
            <img src={profileImage} alt="Amareswar Nayak" className="profile-photo" />
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
};

export default Hero;
