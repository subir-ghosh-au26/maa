import React from 'react';
import heroImage from '../assets/images/hero.png';

const Hero = ({ onStartConnecting, onHowItWorks, scrollToSection }) => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Maa In Home — <span className="highlight">Because Love Should Never Feel Far Away</span>
          </h1>
          <p className="hero-subtitle">
            A 24/7 window into your home — for parents, kids, and the people who matter most.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={onStartConnecting}
            >
              <span className="btn-icon">▶</span>
              Start Connecting
            </button>
            <button 
              className="btn btn-secondary"
              onClick={onHowItWorks}
            >
              <span className="btn-icon">📘</span>
              How It Works
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src={heroImage} 
            alt="Happy family having video call with grandmother"
            className="hero-img"
            onClick={() => alert('Demo: Imagine real-time connection with your family!')}
          />
          <div className="image-overlay">
            <span>Click to see demo</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;