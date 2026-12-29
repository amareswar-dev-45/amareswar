import React from 'react';
import './Hud3D.css';

const STATIONS = [
  { id: 'hero', label: '01 HOME', z: '0.0' },
  { id: 'about', label: '02 JOURNEY', z: '-22.0' },
  { id: 'skills', label: '03 SKILLS', z: '-44.0' },
  { id: 'startup', label: '04 LAUNCHXPAX', z: '-66.0' },
  { id: 'projects', label: '05 PROJECTS', z: '-88.0' },
  { id: 'contact', label: '06 CONTACT', z: '-110.0' },
];

const Hud3D = ({ activeSection, coords, autoOrbit, onToggleOrbit, onNavigate }) => {
  return (
    <aside className="hud-3d" aria-label="3D Navigation HUD">
      <div className="hud-coords">
        <span className="hud-badge">WEBGL 3D</span>
        <div className="hud-coord-values">
          <span>X:{coords.x}</span>
          <span>Y:{coords.y}</span>
          <span>Z:{coords.z}</span>
        </div>
        <button
          type="button"
          className={`hud-orbit-btn ${autoOrbit ? 'active' : ''}`}
          onClick={onToggleOrbit}
          title="Toggle 3D Camera Auto-Orbit"
        >
          {autoOrbit ? 'ORBIT: ON' : 'ORBIT: OFF'}
        </button>
      </div>

      <nav className="hud-waypoints">
        {STATIONS.map((station, idx) => (
          <button
            key={station.id}
            type="button"
            className={`hud-waypoint ${activeSection === idx ? 'active' : ''}`}
            onClick={() => onNavigate(station.id)}
          >
            <span className="hud-dot" />
            <span className="hud-label">{station.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Hud3D;
