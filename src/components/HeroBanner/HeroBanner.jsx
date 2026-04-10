import React from 'react';
import './HeroBanner.css';

const HeroBanner = ({ title, description, children, bgClass = 'bg-primary-light' }) => {
  return (
    <div className={`hero-banner ${bgClass}`}>
      <div className="hero-banner__content">
        <h1 className="hero-banner__title">{title}</h1>
        {description && <p className="hero-banner__desc">{description}</p>}
        {children && <div className="hero-banner__actions">{children}</div>}
      </div>
      
      {/* Optional floating background elements */}
      <div className="hero-banner__decoration hero-banner__decoration--1"></div>
      <div className="hero-banner__decoration hero-banner__decoration--2"></div>
    </div>
  );
};

export default HeroBanner;
