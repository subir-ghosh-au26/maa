import React from 'react';
import anitaImage from '../assets/images/anita.jpg';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: '"After work, I say \'Maa, I\'m home\' — she smiles instantly. This connection means everything when you\'re miles away."',
      author: 'Rohan Sharma',
      location: 'Dubai, UAE',
      role: 'Software Engineer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      rating: 5
    },
    {
      id: 2,
      text: '"We can check on our son in college anytime. The peace of mind is incredible - no more waiting for calls."',
      author: 'Anita & Ravi Patel',
      location: 'Mumbai, India',
      role: 'Parents',
      image: anitaImage,
      rating: 5
    },
    {
      id: 3,
      text: '"Feels like my children are in the next room. At 72, technology was scary, but Maa In Home made it simple."',
      author: 'Sunita Desai',
      location: 'Pune, India',
      role: 'Grandmother',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5
    },
    {
      id: 4,
      text: '"Working in Singapore while my parents are in Delhi was hard. Now I have breakfast with them every morning!"',
      author: 'Priya Verma',
      location: 'Singapore',
      role: 'Marketing Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      rating: 5
    },
    {
      id: 5,
      text: '"My daughter set this up for me. I can see my grandkids grow up even though they live in Canada. Priceless."',
      author: 'Mr. Gupta',
      location: 'Kolkata, India',
      role: 'Retired Teacher',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5
    },
    {
      id: 6,
      text: '"As doctors, we work long hours. Checking on our kids after school gives us peace during hectic shifts."',
      author: 'Dr. Arjun & Dr. Nisha',
      location: 'Bangalore, India',
      role: 'Medical Professionals',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>
        {index < rating ? '⭐' : '☆'}
      </span>
    ));
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <h2 className="section-title">Loved by Families Around the World</h2>
        <p className="section-subtitle">See how Maa In Home is bringing families closer together</p>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-image">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author}
                    className="testimonial-avatar"
                  />
                  <div className="testimonial-badge">❤️</div>
                </div>
                <div className="testimonial-info">
                  <h3 className="testimonial-author">{testimonial.author}</h3>
                  <p className="testimonial-role">{testimonial.role}</p>
                  <p className="testimonial-location">{testimonial.location}</p>
                </div>
              </div>
              
              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>
              
              <div className="testimonial-text">
                <span className="quote-icon">"</span>
                {testimonial.text}
                <span className="quote-icon">"</span>
              </div>
              
              <div className="testimonial-footer">
                <div className="testimonial-verified">
                  <span className="verified-badge">✓ Verified User</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional testimonial showcase */}
        <div className="testimonial-showcase">
          <div className="showcase-content">
            <h3>Join 10,000+ Happy Families</h3>
            <p>Already connected with Maa In Home</p>
            <div className="family-stats">
              <div className="stat">
                <strong>98%</strong>
                <span>Customer Satisfaction</span>
              </div>
              <div className="stat">
                <strong>50+</strong>
                <span>Countries</span>
              </div>
              <div className="stat">
                <strong>24/7</strong>
                <span>Connections</span>
              </div>
            </div>
          </div>
          <div className="showcase-image">
            <img 
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
              alt="Multiple families using Maa In Home around the world"
              className="showcase-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;