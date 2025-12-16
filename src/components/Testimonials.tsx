import React from 'react';
import { Star, TrendingUp, Users } from 'lucide-react';
import './Testimonials.css';

interface Testimonial {
  name: string;
  company: string;
  text: string;
  rating: number;
  image: string;
  improvement?: string;
  result?: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      name: 'Carlos Mendez',
      company: 'Restaurant "El Sabor"',
      text: 'Las reseñas llegaron en tiempo récord. En una semana ya teníamos 15 reseñas positivas nuevas. Nuestras ventas aumentaron 40%.',
      rating: 5,
      image: '👨‍💼',
      improvement: '+40% en ventas',
      result: '15 reseñas en 7 días'
    },
    {
      name: 'María López',
      company: 'Hotel "Costa Dorada"',
      text: 'Increíble servicio. El equipo fue muy profesional y las reseñas se ven 100% reales. Google nos posicionó mejor inmediatamente.',
      rating: 5,
      image: '👩‍💼',
      improvement: '+30% posicionamiento',
      result: '22 reseñas verificadas'
    },
    {
      name: 'Juan Rodríguez',
      company: 'Clínica Dental',
      text: 'Después de comprar las reseñas, nuestra calificación promedio subió de 3.8 a 4.8 estrellas. Recomendado 100%.',
      rating: 5,
      image: '👨‍⚕️',
      improvement: '+1.0 estrellas',
      result: '28 reseñas nuevas'
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-header">
        <h2>Lo que Dicen Nuestros Clientes</h2>
        <p>Pronto verás los testimonios reales de nuestros clientes satisfechos</p>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, idx) => (
          <div key={idx} className="testimonial-card">
            <div className="card-top">
              <div className="testimonial-header">
                <span className="avatar">{testimonial.image}</span>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.company}</p>
                </div>
              </div>
              <div className="rating">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="#ffd700" color="#ffd700" />
                ))}
              </div>
            </div>
            
            <p className="testimonial-text">"{testimonial.text}"</p>

            {testimonial.improvement && (
              <div className="testimonial-stats">
                <div className="stat-item">
                  <TrendingUp size={16} />
                  <span>{testimonial.improvement}</span>
                </div>
                <div className="stat-item">
                  <Users size={16} />
                  <span>{testimonial.result}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
