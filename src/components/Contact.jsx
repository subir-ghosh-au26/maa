import React from 'react';
import supportImage from '../assets/images/support.png';

const Contact = ({ onContactClick }) => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! We've received your message and will contact you within 24 hours.`);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">We're Here for You and Your Family</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item" onClick={() => onContactClick('email')}>
              <strong>Email:</strong> support@maa.com
            </div>
            <div className="contact-item" onClick={() => onContactClick('phone')}>
              <strong>Phone:</strong> +91 98848 33857
            </div>
            <div className="contact-item">
              <strong>Business Hours:</strong> 24/7 Support
            </div>
            
            <div className="contact-image">
              <img 
                src={supportImage} 
                alt="Customer support team ready to help"
                className="section-img"
              />
            </div>
            
            <div className="social-icons">
              <span 
                className="social-icon" 
                onClick={() => onContactClick('instagram')}
                title="Follow us on Instagram"
              >
                <img width="48" height="48" src="https://img.icons8.com/fluency/48/instagram-new.png" alt="instagram-new"/> Instagram
              </span>
              <span 
                className="social-icon" 
                onClick={() => onContactClick('youtube')}
                title="Watch our tutorials"
              >
                <img width="48" height="48" src="https://img.icons8.com/fluency/48/youtube-play.png" alt="youtube-play"/> YouTube
              </span>
              <span 
                className="social-icon" 
                onClick={() => onContactClick('whatsapp')}
                title="Chat with us on WhatsApp"
              >
                <img width="48" height="48" src="https://img.icons8.com/fluency/48/whatsapp.png" alt="whatsapp"/> WhatsApp
              </span>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send us a Message</h3>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="How can we help you and your family?"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;