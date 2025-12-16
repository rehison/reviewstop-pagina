import React, { useState, useEffect } from 'react';
import './WhatsAppButton.css';

const WhatsAppButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(true);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href="https://wa.me/18494555302"
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-button ${isVisible ? 'visible' : ''}`}
      title="Contáctanos por WhatsApp"
    >
      <span className="whatsapp-icon">💬</span>
    </a>
  );
};

export default WhatsAppButton;
