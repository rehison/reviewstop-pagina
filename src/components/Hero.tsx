import React from 'react';
import { Zap, TrendingUp } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  const handleScrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Impulsa tu Negocio con <span>Reseñas Auténticas</span>
        </h1>
        <p className="hero-subtitle">
          Obtén reseñas verificadas y profesionales para aumentar tu credibilidad y ventas
        </p>
        <div className="hero-stats">
          <div className="stat">
            <Zap size={24} />
            <span>Entrega rápida y confiable</span>
          </div>
          <div className="stat">
            <TrendingUp size={24} />
            <span>Servicio profesional</span>
          </div>
        </div>
        <button className="cta-button" onClick={handleScrollToPricing}>Ver Planes y Precios</button>
      </div>
      <div className="hero-visual">
        <div className="floating-card card-1">
          <div className="star">★★★★★</div>
          <p>Servicio confiable</p>
        </div>
        <div className="floating-card card-2">
          <div className="star">★★★★★</div>
          <p>Profesional</p>
        </div>
        <div className="floating-card card-3">
          <div className="star">★★★★★</div>
          <p>Seguro</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
