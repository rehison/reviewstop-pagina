import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>ReviewsTop</h3>
          <p>Tu plataforma confiable de reseñas profesionales</p>
        </div>

        <div className="footer-section">
          <h4>Enlaces Rápidos</h4>
          <ul>
            <li><a href="#pricing">Planes</a></li>
            <li><a href="#features">Características</a></li>
            <li><a href="#testimonials">Testimonios</a></li>
            <li><a href="#contact">Contacto</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <div className="contact-info">
            <div className="contact-item">
              <Mail size={20} />
              <a href="mailto:rtop39690@gmail.com">rtop39690@gmail.com</a>
            </div>
            <div className="contact-item">
              <Phone size={20} />
              <a href="tel:+18494555302">+1 849 455 5302</a>
            </div>
            <div className="contact-item">
              <MapPin size={20} />
              <span>En línea - Disponible 24/7</span>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h4>Síguenos</h4>
          <div className="social-links">
            <a href="https://wa.me/18494555302" target="_blank" rel="noopener noreferrer" title="WhatsApp">
              <MessageCircle size={24} />
            </a>
            <a href="#" title="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="#" title="Twitter">
              <Twitter size={24} />
            </a>
            <a href="#" title="Facebook">
              <Facebook size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 ReviewsTop. Todos los derechos reservados.</p>
        <div className="footer-links">
          <a href="#">Política de Privacidad</a>
          <a href="#">Términos de Servicio</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
