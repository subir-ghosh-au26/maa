import React from 'react';

const HardwareOptionsModal = ({ onClose }) => {
  const options = [
    // {
    //   type: 'Android Tablet',
    //   price: '₹8,999',
    //   features: [
    //     'Touch screen interface',
    //     'Built-in camera & microphone',
    //     'Portable and easy to move',
    //     'Battery backup included',
    //     'Perfect for elderly users'
    //   ],
    //   image: '📱'
    // },
    // {
    //   type: 'Mini PC Setup',
    //   price: '₹12,999',
    //   features: [
    //     'Higher quality webcam',
    //     'External speaker option',
    //     'More stable connection',
    //     'Larger display support',
    //     'Ideal for living room setup'
    //   ],
    //   image: '🖥️'
    // },
    {
      type: 'Bring Your Own Device',
      // price: '₹4,999',
      features: [
        'Higher quality webcam',
        'External speaker option',
        'More stable connection',
        'Larger display support',
        'Ideal for living room setup'
      ],
      image: '🖥️'
    }
  ];

  const handleSelectOption = (option) => {
    alert(`Great choice! You selected the ${option.type} option. Our team will contact you to complete the order.`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content hardware-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Choose Your Hardware Option</h2>
        
        <div className="hardware-options">
          {options.map((option, index) => (
            <div key={index} className="hardware-option">
              <div className="option-image">{option.image}</div>
              <h3>{option.type}</h3>
              <div className="option-price">{option.price}</div>
              <ul className="option-features">
                {option.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              <button 
                className="btn btn-primary option-select"
                onClick={() => handleSelectOption(option)}
              >
                Select This Option
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HardwareOptionsModal;