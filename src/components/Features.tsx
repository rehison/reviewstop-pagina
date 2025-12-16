import React from 'react';
import './Features.css';

const Features: React.FC = () => {
  const features = [
    {
      emoji: '💬',
      title: 'Reseñas reales y con perfiles activos',
      description: ''
    },
    {
      emoji: '🚀',
      title: 'Entrega rápida y segura',
      description: ''
    },
    {
      emoji: '✏️',
      title: 'Personalización completa del mensaje',
      description: ''
    },
    {
      emoji: '🛡️',
      title: 'Pago seguro y soporte 24/7',
      description: ''
    },
    {
      emoji: '🔐',
      title: 'Total confidencialidad garantizada',
      description: ''
    }
  ];

  return (
    <section id="features" className="features">
      <div className="features-header">
        <h2>¿Por Qué Elegirnos?</h2>
        <p>Ventajas que nos diferencian</p>
      </div>
      <div className="features-grid">
        {features.map((feature, idx) => {
          return (
            <div key={idx} className="feature-card">
              <div className="feature-emoji">
                {feature.emoji}
              </div>
              <h3>{feature.title}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;
