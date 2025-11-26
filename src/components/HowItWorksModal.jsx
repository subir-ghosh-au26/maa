import React from 'react';

const HowItWorksModal = ({ onClose }) => {
  const steps = [
    {
      step: 1,
      title: 'Choose Your Device',
      description: 'Select Device',
      details: 'We recommend devices with good camera quality and stable performance'
    },
    {
      step: 2,
      title: 'Setup at Home',
      description: 'Place the device in your loved one\'s living area',
      details: 'Choose a central location with good Wi-Fi connection'
    },
    {
      step: 3,
      title: 'Connect & Configure',
      description: 'Follow our simple guided setup process',
      details: 'Takes less than 10 minutes with our step-by-step instructions'
    },
    {
      step: 4,
      title: 'Start Connecting',
      description: 'Access from anywhere using your personal link',
      details: 'Available on all your devices - phone, laptop, or tablet'
    }
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>How Maa In Home Works</h2>
        
        <div className="modal-steps">
          {steps.map((step) => (
            <div key={step.step} className="modal-step">
              <div className="step-number">{step.step}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p className="step-desc">{step.description}</p>
                <p className="step-details">{step.details}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="modal-actions">
          <button className="btn btn-primary" onClick={onClose}>
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksModal;