import React from 'react';
import { Check, Star } from 'lucide-react';
import './PricingPlans.css';

interface Plan {
  id: string;
  name: string;
  reviews: number;
  price: number;
  features: string[];
  popular?: boolean;
}

interface PricingPlansProps {
  onSelectPlan: (plan: {id: string; name: string; price: number; reviews: number}) => void;
}

const PricingPlans: React.FC<PricingPlansProps> = ({ onSelectPlan }) => {
  const plans: Plan[] = [
    {
      id: 'basic',
      name: 'Plan Básico',
      reviews: 10,
      price: 50,
      features: [
        '5 estrellas',
        'Usuarios reales',
        'Comentarios reales',
        'Privacidad garantizada',
        'Informe de resultados'
      ]
    },
    {
      id: 'professional',
      name: 'Plan Profesional',
      reviews: 50,
      price: 250,
      popular: true,
      features: [
        '5 estrellas',
        'Usuarios reales',
        'Comentarios reales',
        'Privacidad garantizada',
        'Informe de resultados'
      ]
    },
    {
      id: 'enterprise',
      name: 'Plan Empresarial',
      reviews: 100,
      price: 500,
      features: [
        '5 estrellas',
        'Usuarios reales',
        'Comentarios reales',
        'Privacidad garantizada',
        'Informe de resultados'
      ]
    }
  ];

  return (
    <section id="pricing" className="pricing">
      <div className="pricing-header">
        <h2>Planes de Precios</h2>
        <p>Elige el plan perfecto para tu negocio</p>
      </div>
      <div className="pricing-grid">
        {plans.map(plan => (
          <div 
            key={plan.id} 
            className={`pricing-card ${plan.popular ? 'popular' : ''}`}
          >
            {plan.popular && (
              <div className="popular-badge">
                <Star size={16} fill="white" />
                MÁS POPULAR
              </div>
            )}
            <h3>{plan.name}</h3>
            <div className="price">
              <span className="amount">€{plan.price}</span>
              <span className="period">/pago único</span>
            </div>
            <div className="reviews-count">
              <strong>{plan.reviews}</strong> reseñas incluidas
            </div>
            <ul className="features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  <Check size={20} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button 
              className={`select-btn ${plan.popular ? 'popular-btn' : ''}`}
              onClick={() => onSelectPlan({
                id: plan.id,
                name: plan.name,
                price: plan.price,
                reviews: plan.reviews
              })}
            >
              Elegir Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PricingPlans;
