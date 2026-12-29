import React from 'react';
import Tilt3DCard from './Tilt3DCard';
import img01 from '../assets/achievements/achievement-01.jpg';
import img02 from '../assets/achievements/achievement-02.jpg';
import img03 from '../assets/achievements/achievement-03.jpg';
import img04 from '../assets/achievements/achievement-04.jpg';
import img05 from '../assets/achievements/achievement-05.jpg';
import img06 from '../assets/achievements/achievement-06.jpg';
import img07 from '../assets/achievements/achievement-07.jpg';
import img08 from '../assets/achievements/achievement-08.jpg';
import img09 from '../assets/achievements/achievement-09.jpg';
import img10 from '../assets/achievements/achievement-10.jpg';
import img11 from '../assets/achievements/achievement-11.jpg';
import img12 from '../assets/achievements/achievement-12.jpg';
import img13 from '../assets/achievements/achievement-13.jpg';
import img14 from '../assets/achievements/achievement-14.jpg';
import img15 from '../assets/achievements/achievement-15.jpg';
import './Achievements.css';

const ACHIEVEMENT_PHOTOS = [
  { src: img01, alt: 'Achievement 1' },
  { src: img02, alt: 'Achievement 2' },
  { src: img03, alt: 'Achievement 3' },
  { src: img04, alt: 'Achievement 4' },
  { src: img05, alt: 'Achievement 5' },
  { src: img06, alt: 'Achievement 6' },
  { src: img07, alt: 'Achievement 7' },
  { src: img08, alt: 'Achievement 8' },
  { src: img09, alt: 'Achievement 9' },
  { src: img10, alt: 'Achievement 10' },
  { src: img11, alt: 'Achievement 11' },
  { src: img12, alt: 'Achievement 12' },
  { src: img13, alt: 'Achievement 13' },
  { src: img14, alt: 'Achievement 14' },
  { src: img15, alt: 'Achievement 15' },
];

const Achievements = () => {
  return (
    <section id="achievements" className="achievements section-3d">
      <div className="achievements-container">
        <Tilt3DCard className="achievements-header-card" maxTilt={6} depth={20}>
          <span className="section-kicker depth-layer-1">07 / MILESTONES &amp; RECOGNITION</span>
          <h2 className="section-title depth-layer-2">ACHIEVEMENTS</h2>
          <p className="achievements-subtitle depth-layer-1">
            Hackathon wins, certifications, internships, and competition moments.
          </p>
        </Tilt3DCard>

        <div className="achievements-marquee" aria-label="Achievements photo gallery">
          <div className="achievements-track">
            {[...ACHIEVEMENT_PHOTOS, ...ACHIEVEMENT_PHOTOS].map((photo, idx) => (
              <div key={idx} className="achievement-slide">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="achievement-img"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
