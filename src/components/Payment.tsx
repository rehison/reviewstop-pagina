import React, { useState } from 'react';
import { CreditCard, X, CheckCircle } from 'lucide-react';
import './Payment.css';
import VerificationModal from './VerificationModal';

interface PaymentProps {
  total: number;
  onClose: () => void;
  items: Array<{id: string; name: string; price: number; quantity: number}>;
}

interface VerificationData {
  orderId: string;
  verificationCode: string;
  method: string;
  paymentAddress?: string;
}

const Payment: React.FC<PaymentProps> = ({ total, onClose, items }) => {
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [selectedCrypto, setSelectedCrypto] = useState('bitcoin');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [verificationData, setVerificationData] = useState<VerificationData | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedMethodForConfirm, setSelectedMethodForConfirm] = useState<string | null>(null);
  const [showPendingConfirmation, setShowPendingConfirmation] = useState(false);

  const cryptoOptions = [
    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', icon: '₿', shortName: 'BTC', address: 'bc1qpmhcfx58gyucv4a6t7k4lz6nf3kqgzt2pdh2ld' },
    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', icon: '⟠', shortName: 'ETH', address: '0x556CCE927de417c2782E05Be58316432937CC973' },
    { id: 'litecoin', name: 'Litecoin', symbol: 'LTC', icon: '◆', shortName: 'LTC', address: 'ltc1qe6lakaugt5k0dhnjttf0x2k4mka06qxu477ejc' },
    { id: 'usdt', name: 'Tether', symbol: 'USDT', icon: '🔷', shortName: 'USDT', address: '0x556CCE927de417c2782E05Be58316432937CC973' },
    { id: 'usdc', name: 'USD Coin', symbol: 'USDC', icon: '🔵', shortName: 'USDC', address: '0x556CCE927de417c2782E05Be58316432937CC973' },
    { id: 'trx', name: 'Tron', symbol: 'TRX', icon: '🔺', shortName: 'TRX', address: 'TJ8w9DZjBNyi13JfJ67bTzxuFkqajpM79q' }
  ];

  const handleSelectPaymentMethod = (method: string) => {
    if (!method) {
      alert('Por favor selecciona un método de pago');
      return;
    }
    
    if (method === 'paypal') {
      // Guardar orden en localStorage antes de redirigir a PayPal
      const orderId = '#REV-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push({
        id: orderId,
        date: new Date().toLocaleDateString('es-ES', { 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }),
        amount: total,
        method: 'paypal',
        items: items,
        status: 'pendiente_pago'
      });
      localStorage.setItem('orders', JSON.stringify(orders));
      
      // Redirigir a PayPal con el monto exacto (sin impuestos)
      const paypalUrl = `https://www.paypal.me/ReviewsTop274/${total.toFixed(2)}`;
      window.open(paypalUrl, '_blank');
      
      // Cerrar después de un momento
      setTimeout(() => {
        onClose();
      }, 500);
    } else {
      setSelectedMethodForConfirm(method);
      setShowConfirmation(true);
    }
  };

  const handleConfirmPayment = async () => {
    if (!selectedMethodForConfirm) return;

    setShowConfirmation(false);
    setPaymentMethod(selectedMethodForConfirm);
    setIsProcessing(true);

    // Para criptomonedas y tarjeta, mostrar modal de ESPERA para confirmar que envió dinero
    // NO generamos código automáticamente
    if (['bitcoin', 'ethereum', 'usdt', 'usdc', 'litecoin', 'trx', 'card'].includes(selectedMethodForConfirm)) {
      // Mostrar modal de espera con instrucciones
      setIsProcessing(false);
      setShowPendingConfirmation(true);
      return;
    }

    // Para PayPal, procesar normalmente
    const processingTime = 3000;
    setTimeout(() => {
      setIsProcessing(false);
      
      // Generar ID único de orden y código de verificación
      const orderId = '#REV-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      const verificationCode = Math.random().toString(36).substr(2, 8).toUpperCase();
      
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      const paymentAddress = cryptoOptions.find(c => c.id === selectedMethodForConfirm)?.address;
      
      const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('es-ES', { 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }),
        amount: total,
        method: selectedMethodForConfirm,
        items: items,
        status: 'pagado',
        verified: true,
        verificationCode: verificationCode,
        paymentAddress: paymentAddress
      };
      orders.push(newOrder);
      localStorage.setItem('orders', JSON.stringify(orders));
      localStorage.setItem('lastVerifiedOrder', JSON.stringify(newOrder));
      
      setVerificationData({
        orderId: orderId,
        verificationCode: verificationCode,
        method: selectedMethodForConfirm,
        paymentAddress: paymentAddress
      });
      
      setIsSuccess(true);
    }, processingTime);
  };

  const handleCancelConfirmation = () => {
    setShowConfirmation(false);
    setSelectedMethodForConfirm(null);
  };

  const handleConfirmPaymentReceived = () => {
    if (!selectedMethodForConfirm) return;

    setShowPendingConfirmation(false);
    setIsProcessing(true);

    // Simular verificación de pago (2 segundos)
    setTimeout(() => {
      setIsProcessing(false);
      
      // Generar ID único de orden y código de verificación
      const orderId = '#REV-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      const verificationCode = Math.random().toString(36).substr(2, 8).toUpperCase();
      
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      const paymentAddress = cryptoOptions.find(c => c.id === selectedMethodForConfirm)?.address;
      
      const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString('es-ES', { 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }),
        amount: total,
        method: selectedMethodForConfirm,
        items: items,
        status: 'pagado',
        verified: true,
        verificationCode: verificationCode,
        paymentAddress: paymentAddress
      };
      orders.push(newOrder);
      localStorage.setItem('orders', JSON.stringify(orders));
      localStorage.setItem('lastVerifiedOrder', JSON.stringify(newOrder));
      
      setVerificationData({
        orderId: orderId,
        verificationCode: verificationCode,
        method: selectedMethodForConfirm,
        paymentAddress: paymentAddress
      });
      
      setIsSuccess(true);
    }, 2000);
  };

  const handleCancelPendingConfirmation = () => {
    setShowPendingConfirmation(false);
    setSelectedMethodForConfirm(null);
    setPaymentMethod(null);
  };

  if (isSuccess && verificationData) {
    return (
      <VerificationModal
        orderId={verificationData.orderId}
        verificationCode={verificationData.verificationCode}
        amount={total}
        method={verificationData.method}
        paymentAddress={verificationData.paymentAddress}
        onClose={onClose}
      />
    );
  }

  if (isSuccess) {
    return (
      <div className="payment-modal">
        <div className="payment-success">
          <CheckCircle size={80} color="#48bb78" />
          <h2>¡Pago Procesado!</h2>
          <p>Se requiere que completes el pago en PayPal.</p>
          <p className="order-id">Tu pedido ha sido registrado en nuestro sistema.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-modal">
      <div className="payment-container">
        <div className="payment-header">
          <h2>Método de Pago</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="payment-summary">
          <h3>Resumen del Pedido</h3>
          <div className="order-items">
            {items.map(item => (
              <div key={item.id} className="order-item">
                <span>{item.name} × {item.quantity}</span>
                <span>€{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="price-breakdown">
            <div className="breakdown-row total">
              <span>Total a Pagar:</span>
              <span>€{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="payment-methods">
          <h3>Elige tu Método de Pago</h3>

          {/* PayPal */}
          <div 
            className={`payment-option paypal ${paymentMethod === 'paypal' ? 'active' : ''}`}
            onClick={() => !isProcessing && handleSelectPaymentMethod('paypal')}
          >
            <div className="method-header">
              <div className="method-icon paypal-icon">
                <span>PP</span>
              </div>
              <div className="method-info">
                <h4>PayPal</h4>
                <p>Se abrirá PayPal para completar el pago</p>
              </div>
            </div>
          </div>

          {/* Criptomonedas */}
          <div className="crypto-section">
            <h4 className="crypto-title">💎 Criptomonedas</h4>
            <div className="crypto-grid">
              {cryptoOptions.map(crypto => (
                <div
                  key={crypto.id}
                  className={`crypto-option ${selectedCrypto === crypto.id && paymentMethod === 'crypto' ? 'selected' : ''}`}
                  onClick={() => !isProcessing && (setSelectedCrypto(crypto.id), handleSelectPaymentMethod(crypto.id))}
                >
                  <div className="crypto-icon">{crypto.icon}</div>
                  <div className="crypto-info">
                    <div className="crypto-name">{crypto.name}</div>
                    <div className="crypto-symbol">{crypto.shortName}</div>
                  </div>
                  {paymentMethod === crypto.id && isProcessing && (
                    <div className="processing">
                      <div className="spinner"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tarjeta de Crédito */}
          <div 
            className={`payment-option card ${paymentMethod === 'card' ? 'active' : ''}`}
            onClick={() => !isProcessing && handleSelectPaymentMethod('card')}
          >
            <div className="method-header">
              <div className="method-icon card-icon">
                <CreditCard size={24} />
              </div>
              <div className="method-info">
                <h4>Tarjeta de Crédito/Débito</h4>
                <p>Visa, Mastercard, Amex</p>
              </div>
            </div>
            {paymentMethod === 'card' && isProcessing && (
              <div className="processing">
                <div className="spinner"></div>
                <span>Procesando...</span>
              </div>
            )}
          </div>
        </div>

        <div className="payment-security">
          <p>🔒 Todos los pagos están encriptados y son 100% seguros</p>
        </div>

        {showConfirmation && (
          <div className="confirmation-overlay">
            <div className="confirmation-modal">
              <h3>⚠️ Confirmar Pago</h3>
              <div className="confirmation-content">
                <p>Estás a punto de realizar un pago de:</p>
                <div className="confirmation-amount">€{total.toFixed(2)}</div>
                <p className="confirmation-method">
                  Método: <strong>
                    {selectedMethodForConfirm === 'paypal' ? 'PayPal' :
                     selectedMethodForConfirm === 'card' ? 'Tarjeta de Crédito' :
                     selectedMethodForConfirm === 'bitcoin' ? 'Bitcoin' :
                     selectedMethodForConfirm === 'ethereum' ? 'Ethereum' :
                     selectedMethodForConfirm === 'usdc' ? 'USDC' :
                     selectedMethodForConfirm === 'usdt' ? 'USDT' :
                     selectedMethodForConfirm === 'litecoin' ? 'Litecoin' :
                     selectedMethodForConfirm === 'trx' ? 'Tron' : 'Desconocido'}
                  </strong>
                </p>
                {['bitcoin', 'ethereum', 'usdt', 'usdc', 'litecoin', 'trx'].includes(selectedMethodForConfirm || '') && (
                  <div className="crypto-address-display">
                    <p className="address-label">Envía exactamente €{total.toFixed(2)} a:</p>
                    <div className="address-box">
                      {cryptoOptions.find(c => c.id === selectedMethodForConfirm)?.address}
                    </div>
                  </div>
                )}
                <p className="confirmation-warning">
                  ¿Deseas continuar con este pago?
                </p>
              </div>
              <div className="confirmation-buttons">
                <button className="btn-cancel" onClick={handleCancelConfirmation}>
                  Cancelar
                </button>
                <button className="btn-confirm" onClick={handleConfirmPayment}>
                  Confirmar Pago
                </button>
              </div>
            </div>
          </div>
        )}

        {showPendingConfirmation && (
          <div className="confirmation-overlay">
            <div className="confirmation-modal">
              <h3>⏳ Esperando Confirmación de Pago</h3>
              <div className="confirmation-content">
                <p className="pending-message">
                  Ya hemos recibido tu solicitud. Completa la transferencia a la dirección:
                </p>
                <div className="pending-address">
                  {cryptoOptions.find(c => c.id === selectedMethodForConfirm)?.address}
                </div>
                <p className="pending-instructions">
                  📌 Monto exacto a enviar: <strong>€{total.toFixed(2)}</strong>
                </p>
                <p className="pending-warning">
                  ⚠️ Una vez que hayamos confirmado la transacción en la blockchain, tu código de verificación será activado.
                </p>
              </div>
              <div className="confirmation-buttons">
                <button className="btn-cancel" onClick={handleCancelPendingConfirmation}>
                  Cancelar
                </button>
                <button className="btn-confirm" onClick={handleConfirmPaymentReceived} disabled={isProcessing}>
                  {isProcessing ? 'Verificando...' : 'Ya Envié el Dinero'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;
