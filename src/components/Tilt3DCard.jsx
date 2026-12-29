import React, { useRef, useState } from 'react';
import './Tilt3DCard.css';

const Tilt3DCard = ({ children, className = '', maxTilt = 12, depth = 30 }) => {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = -(y - 0.5) * maxTilt * 2;

    setStyle({
      transform: `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(${depth}px)`,
      glareX: x * 100,
      glareY: y * 100,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      glareX: 50,
      glareY: 50,
      isHovered: false,
    });
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-3d-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: style.transform,
      }}
    >
      <div
        className="tilt-3d-glare"
        style={{
          opacity: style.isHovered ? 0.28 : 0,
          background: `radial-gradient(circle at ${style.glareX}% ${style.glareY}%, rgba(0, 212, 255, 0.45), transparent 60%)`,
        }}
      />
      <div className="tilt-3d-inner">{children}</div>
    </div>
  );
};

export default Tilt3DCard;
