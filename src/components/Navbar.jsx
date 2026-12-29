import React from 'react';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'startup', label: 'Startup' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
  { id: 'achievements', label: 'Achievements' },
];

const Navbar = ({ activeSection = 0, onNavigate }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a
          href="#hero"
          className="navbar-logo"
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.('hero');
          }}
        >
          Amareswar Nayak
        </a>
        <ul className="navbar-menu">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === idx ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
