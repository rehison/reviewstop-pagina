import React, { useState } from 'react';
import { MessageCircle, X, AlertCircle } from 'lucide-react';
import './PaymentRedirect.css';

interface PaymentRedirectProps {
  total: number;
  onClose: () => void;
  items: Array<{id: string; name: string; price: number; quantity: number}>;
}

const PaymentRedirect: React.FC<PaymentRedirectProps> = ({ total, onClose, items }) => {
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessLink, setBusinessLink] = useState('');
  const [formError, setFormError] = useState('');

  const whatsappNumber = '18494555302';

  const handleSendToWhatsApp = () => {
    // Validar que todos los campos estén completos
    if (!clientName.trim()) {
      setFormError('Por favor ingresa tu nombre');
      return;
    }
    if (!businessName.trim()) {
      setFormError('Por favor ingresa el nombre del local/negocio');
      return;
    }
    if (!businessLink.trim()) {
      setFormError('Por favor ingresa el link del negocio');
      return;
    }

    setFormError('');

    const itemsText = items.map(item => `${item.name} x${item.quantity}`).join('\n');
    let message = `Hola, quiero comprar:\n\n${itemsText}\n\nMonto total: €${total.toFixed(2)}\n\n*Mi Información:*\nNombre: ${clientName}\nLocal/Negocio: ${businessName}\nLink: ${businessLink}\n\n¿Cuál es el mejor método de pago?`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="payment-redirect-overlay">
      <div className="payment-redirect-modal">
        <button className="redirect-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="redirect-header">
          <AlertCircle size={80} color="#d4af37" />
          <h2>Completa tu Información</h2>
        </div>

        <div className="redirect-content">
          <p className="redirect-message">
            Completa los datos para que el reseñista envíe las reseñas al lugar correcto.
          </p>

          <form className="client-form">
            <div className="form-group">
              <label htmlFor="clientName">Tu Nombre *</label>
              <input
                id="clientName"
                type="text"
                placeholder="Ej: Juan García"
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  setFormError('');
                }}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="businessName">Local/Negocio *</label>
              <input
                id="businessName"
                type="text"
                placeholder="Ej: Mi Restaurante"
                value={businessName}
                onChange={(e) => {
                  setBusinessName(e.target.value);
                  setFormError('');
                }}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="businessLink">Link del Negocio *</label>
              <input
                id="businessLink"
                type="url"
                placeholder="https://maps.google.com/..."
                value={businessLink}
                onChange={(e) => {
                  setBusinessLink(e.target.value);
                  setFormError('');
                }}
                className="form-input"
              />
            </div>

            {formError && <div className="form-error">{formError}</div>}
          </form>

          <div className="order-summary">
            <div className="order-items">
              {items.map(item => (
                <div key={item.id} className="order-item">
                  <span>{item.name} × {item.quantity}</span>
                  <span>€{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="order-total">
              <strong>Total:</strong>
              <strong>€{total.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <div className="redirect-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button onClick={handleSendToWhatsApp} className="btn-whatsapp">
            <MessageCircle size={20} />
            Enviar por WhatsApp
          </button>
        </div>

        <div className="contact-info">
          <p>📱 WhatsApp: +1 849 455 5302</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentRedirect;
