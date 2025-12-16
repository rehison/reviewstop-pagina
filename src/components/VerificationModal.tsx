import React from 'react';
import { CheckCircle, Copy, X } from 'lucide-react';
import './VerificationModal.css';

interface VerificationModalProps {
  orderId: string;
  verificationCode: string;
  amount: number;
  method: string;
  paymentAddress?: string;
  onClose: () => void;
}

const VerificationModal: React.FC<VerificationModalProps> = ({
  orderId,
  verificationCode,
  amount,
  method,
  paymentAddress,
  onClose
}) => {
  const handleCopyCode = () => {
    navigator.clipboard.writeText(verificationCode);
  };

  const handleCopyAddress = () => {
    if (paymentAddress) {
      navigator.clipboard.writeText(paymentAddress);
    }
  };

  const getMethodName = (method: string) => {
    const names: {[key: string]: string} = {
      'paypal': 'PayPal',
      'bitcoin': 'Bitcoin (BTC)',
      'ethereum': 'Ethereum (ETH)',
      'usdt': 'Tether (USDT)',
      'usdc': 'USD Coin (USDC)',
      'litecoin': 'Litecoin (LTC)',
      'trx': 'Tron (TRX)',
      'card': 'Tarjeta de Crédito'
    };
    return names[method] || method;
  };

  return (
    <div className="verification-overlay">
      <div className="verification-modal">
        <button className="verification-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="verification-success">
          <CheckCircle size={80} color="#d4af37" />
          <h2>¡Pago Verificado!</h2>
          <p className="verification-subtitle">Tu pago ha sido procesado exitosamente</p>
        </div>

        <div className="verification-details">
          <div className="detail-item">
            <label>ID de Orden:</label>
            <div className="detail-value with-copy">
              <span>{orderId}</span>
              <button className="copy-btn" onClick={() => navigator.clipboard.writeText(orderId)}>
                <Copy size={16} />
              </button>
            </div>
          </div>

          <div className="detail-item">
            <label>Código de Verificación:</label>
            <div className="detail-value with-copy verification-code">
              <span>{verificationCode}</span>
              <button className="copy-btn" onClick={handleCopyCode}>
                <Copy size={16} />
              </button>
            </div>
            <small>Guarda este código, lo necesitarás para recibir tus reseñas</small>
          </div>

          <div className="detail-item">
            <label>Monto Pagado:</label>
            <div className="detail-value">€{amount.toFixed(2)}</div>
          </div>

          <div className="detail-item">
            <label>Método de Pago:</label>
            <div className="detail-value">{getMethodName(method)}</div>
          </div>

          {paymentAddress && (
            <div className="detail-item">
              <label>Dirección de Envío:</label>
              <div className="detail-value with-copy address-value">
                <span>{paymentAddress}</span>
                <button className="copy-btn" onClick={handleCopyAddress}>
                  <Copy size={16} />
                </button>
              </div>
              <small>Confirma que esta es la dirección donde recibiste el pago</small>
            </div>
          )}
        </div>

        <div className="verification-actions">
          <button className="btn-close-verification" onClick={onClose}>
            Continuar
          </button>
        </div>

        <div className="verification-message">
          <p>✅ Tu compra está verificada. Pronto recibirás las reseñas en tu correo electrónico.</p>
          <p>📧 Si tienes dudas, contacta a: rtop39690@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default VerificationModal;
