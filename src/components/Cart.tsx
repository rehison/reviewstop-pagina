import React, { useState } from 'react';
import { ShoppingBag, X, Trash2 } from 'lucide-react';
import PaymentRedirect from './PaymentRedirect';
import './Cart.css';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onClose: () => void;
  onRemoveItem: (itemId: string) => void;
}

const Cart: React.FC<CartProps> = ({ items, onClose, onRemoveItem }) => {
  const [showPayment, setShowPayment] = useState(false);
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (items.length > 0) {
      setShowPayment(true);
    }
  };

  if (showPayment) {
    return <PaymentRedirect total={total} onClose={onClose} items={items} />;
  }

  return (
    <div className="cart-overlay">
      <div className="cart-container">
        <div className="cart-header">
          <h2>Carrito de Compras</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        {items.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={64} />
            <p>Tu carrito está vacío</p>
            <p className="subtitle">Selecciona un plan para comenzar</p>
            <button className="btn-continue" onClick={onClose}>Continuar Comprando</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <p className="price">€{item.price.toFixed(2)} × {item.quantity}</p>
                  </div>
                  <div className="item-actions">
                    <div className="item-total">
                      €{(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                      title="Quitar del carrito"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row total">
                <span>Total:</span>
                <span>€{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-actions">
              <button className="checkout-btn" onClick={handleCheckout}>
                Proceder al Pago
              </button>
              <button className="continue-btn" onClick={onClose}>
                Continuar Comprando
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
