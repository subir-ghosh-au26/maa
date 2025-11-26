import React from 'react';
import priceImage from '../assets/images/price.png';
const Pricing = ({ onViewHardwareOptions }) => {
  const features = [
    // 'Works on Android Tablet',
    // 'Works on Mini PC',
    'No recurring fees',
    'Unlimited usage',
    'Worldwide access',
    '24/7 customer support',
    'Easy DIY setup guide',
    '30-day money back guarantee'
  ];

  const handleGetStarted = () => {
    alert('Thank you for your interest! Our team will contact you within 24 hours to help with setup.');
  };

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <h2 className="section-title">Affordable. Simple. Zero Subscription.</h2>
        <div className="pricing-content">
          <div className="pricing-card">
            <h3 className="pricing-title">Maa In Home Device — DIY Setup</h3>
            {/* <div className="price-tag">₹9,999</div> */}
            <p className="price-description">One-time payment • Lifetime access</p>
            
            <div className="pricing-features">
              {features.map((feature, index) => (
                <div key={index} className="pricing-feature">
                  <span className="feature-check">✔</span>
                  {feature}
                </div>
              ))}
            </div>
            
            <div className="pricing-buttons">
              <button 
                className="btn btn-primary pricing-btn"
                onClick={handleGetStarted}
              >
                <span className="btn-icon">🛒</span>
                Get Started Now
              </button>
              <button 
                className="btn btn-secondary pricing-btn"
                onClick={onViewHardwareOptions}
              >
                <span className="btn-icon">📱</span>
                View Hardware Options
              </button>
            </div>
          </div>
          <div className="pricing-image">
            <img 
              src={priceImage} 
              alt="Modern tablet device for family connection"
              className="section-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;