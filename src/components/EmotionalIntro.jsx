import React from 'react';
import introImage from '../assets/images/intro.png';
const EmotionalIntro = () => {
  return (
    <section className="emotional-intro">
      <div className="container">
        <div className="emotional-content">
          <h2 className="section-title">
            "Home Isn't a Place. It's a Feeling of Connection."
          </h2>
          <p className="emotional-text">
            Whether you're working late, living abroad, or just in another part of town, 
            Maa In Home bridges the gap. Share moments, conversations, and your daily 
            presence—instantly and effortlessly.
          </p>
        </div>
        <div className="emotional-image">
          <img 
            src={introImage} 
            alt="Mother and daughter sharing emotional moment"
            className="section-img"
          />
        </div>
      </div>
    </section>
  );
};

export default EmotionalIntro;