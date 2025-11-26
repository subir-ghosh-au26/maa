import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      title: 'Place device at home',
      description: 'Set up in your loved one\'s home'
    },
    {
      step: 2,
      title: 'Connect to internet',
      description: 'Simple Wi-Fi setup'
    },
    {
      step: 3,
      title: 'Switch on Device',
      description: 'Access from anywhere'
    },
    {
      step: 4,
      title: 'Instantly connect',
      description: 'Talk & see your loved ones — anytime'
    }
  ];

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <h2 className="section-title">Simple Setup. Emotional Impact.</h2>
        <div className="steps-container">
          {steps.map((step) => (
            <div key={step.step} className="step-card">
              <div className="step-number">Step {step.step}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;