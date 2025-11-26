import React, { useState } from 'react';
import './App.css';
// import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EmotionalIntro from './components/EmotionalIntro';
import ProductFeatures from './components/ProductFeatures';
import WhyWeBuiltThis from './components/WhyWeBuiltThis';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HowItWorksModal from './components/HowItWorksModal';
import HardwareOptionsModal from './components/HardwareOptionsModal';

function App() {
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showHardwareOptions, setShowHardwareOptions] = useState(false);
  const [activeFeature, setActiveFeature] = useState(null);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartConnecting = () => {
    // Simulate starting the connection process
    alert('Starting your Maa In Home setup! We will guide you through the simple installation process.');
    scrollToSection('pricing');
  };

  const handleContactClick = (method) => {
    switch (method) {
      case 'email':
        window.location.href = 'mailto:support@maa.com';
        break;
      case 'phone':
        window.location.href = 'tel:+919884833857';
        break;
      case 'whatsapp':
        window.open('https://wa.me/919884833857', '_blank');
        break;
      case 'instagram':
        window.open('https://instagram.com/maainhome', '_blank');
        break;
      case 'youtube':
        window.open('https://youtube.com/maainhome', '_blank');
        break;
      default:
        break;
    }
  };

  return (
    <div className="App">
      {/* <Navbar scrollToSection={scrollToSection} /> */}
      <Hero 
        onStartConnecting={handleStartConnecting}
        onHowItWorks={() => setShowHowItWorks(true)}
        scrollToSection={scrollToSection}
      />
      <EmotionalIntro />
      <ProductFeatures 
        activeFeature={activeFeature}
        setActiveFeature={setActiveFeature}
      />
      <WhyWeBuiltThis />
      <HowItWorks />
      <Testimonials />
      <Pricing 
        onViewHardwareOptions={() => setShowHardwareOptions(true)}
      />
      <Contact onContactClick={handleContactClick} />
      <Footer />

      {/* Modals */}
      {showHowItWorks && (
        <HowItWorksModal onClose={() => setShowHowItWorks(false)} />
      )}
      {showHardwareOptions && (
        <HardwareOptionsModal onClose={() => setShowHardwareOptions(false)} />
      )}
    </div>
  );
}

export default App;