import React from 'react';
import Tilt3DCard from './Tilt3DCard';
import './Startup.css';

const Startup = () => {
  return (
    <section id="startup" className="startup section-3d">
      <div className="startup-container">
        <Tilt3DCard className="startup-card-3d" maxTilt={10} depth={34}>
          <span className="section-kicker depth-layer-1">04 / VENTURE</span>
          <h2 className="section-title depth-layer-2">My Startup</h2>
          <div className="startup-content depth-layer-2">
            <h3 className="startup-name">LaunchXpax</h3>
            <p className="startup-description">
              LaunchXpax is a platform focused on helping freshers and students find internships, jobs, and career opportunities while learning industry skills.
            </p>
            <div className="startup-badges depth-layer-3">
              <span className="startup-badge">Internships</span>
              <span className="startup-badge">Career Growth</span>
              <span className="startup-badge">Industry Skills</span>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
};

export default Startup;
