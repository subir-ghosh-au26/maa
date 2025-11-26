import React from 'react';

const ProductFeatures = ({ activeFeature, setActiveFeature }) => {
  const features = [
    {
      icon: '📹',
      title: '24/7 Live Window',
      description: 'Your presence at home — always on.',
      details: 'Continuous connection without any time limits. Always see what matters most.'
    },
    {
      icon: '🎤',
      title: 'Two-Way Conversation',
      description: 'Talk naturally like you\'re in the next room.',
      details: 'Crystal clear audio with noise cancellation for natural conversations.'
    },
    {
      icon: '📱',
      title: 'One-Tap Connect',
      description: 'No apps, no logins — just click and connect.',
      details: 'Simplified interface designed for all age groups. No technical knowledge required.'
    },
    {
      icon: '🌍',
      title: 'Works Worldwide',
      description: 'Your .in domain works from anywhere.',
      details: 'Global connectivity with optimized streaming for different network conditions.'
    },
    {
      icon: '🛡',
      title: 'Private & Secure',
      description: 'End-to-end encrypted moments.',
      details: 'Military-grade encryption ensures your family moments remain private.'
    },
    {
      icon: '💡',
      title: 'Always Ready',
      description: 'Auto start, auto health checks.',
      details: 'Automatic updates and health monitoring for uninterrupted service.'
    }
  ];

  return (
    <section className="product-features" id="features">
      <div className="container">
        <h2 className="section-title">Feel Home, Always.</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`feature-card ${activeFeature === index ? 'active' : ''}`}
              onClick={() => setActiveFeature(activeFeature === index ? null : index)}
              onMouseEnter={() => setActiveFeature(index)}
              onMouseLeave={() => setActiveFeature(null)}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              {activeFeature === index && (
                <div className="feature-details">
                  <p>{feature.details}</p>
                  <button className="btn-feature-more">Learn More</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;