import React from 'react';
import whyImage from '../assets/images/why.png';
const WhyWeBuiltThis = () => {
  const useCases = [
    'Elderly parents',
    'Mom/Dad alone at home',
    'Long-distance partners',
    'Kids staying alone',
    'Office-to-home comfort',
    'A simple "I\'m home" moment daily'
  ];

  return (
    <section className="why-built">
      <div className="container">
        <div className="why-content">
          <h2 className="section-title">
            "Because parents don't ask for much... just your presence."
          </h2>
          <p className="why-text">
            This isn't just a gadget. It's emotional technology — bringing comfort to parents, 
            peace to kids, and closeness to families.
          </p>
          <div className="use-cases">
            <h4>Use it for:</h4>
            <div className="use-cases-grid">
              {useCases.map((useCase, index) => (
                <div key={index} className="use-case-item">
                  <span className="checkmark">✔</span>
                  {useCase}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="why-image">
          <img 
            src={whyImage} 
            alt="Family caring for elderly parents with technology"
            className="section-img"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyWeBuiltThis;