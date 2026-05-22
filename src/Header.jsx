import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <nav className="navbar">
      <div className="container nav-inner">

        {/* Logo */}
        <a href="#hero" className="nav-logo">
          FIT<span>ZONE</span>
        </a>

        {/* Navigation Links */}
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#programs">Programs</a></li>
          <li><a href="#trainers">Trainers</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Button */}
        <a href="#pricing" className="nav-btn">
          Join Now
        </a>

      </div>
    </nav>
  );
};

export default Header;