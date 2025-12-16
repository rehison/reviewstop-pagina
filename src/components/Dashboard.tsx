import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, Eye } from 'lucide-react';
import './Dashboard.css';

interface DashboardProps {
  onClose: () => void;
  user?: { name: string; email: string; isAdmin?: boolean } | null;
}

interface Order {
  id: string;
  date: string;
  amount: number;
  method: string;
  items: Array<{name: string; price: number; quantity: number}>;
  status: string;
  clientName?: string;
  businessName?: string;
  businessLink?: string;
  verificationCode?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ onClose }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    // Cargar órdenes del localStorage
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders.sort((a: Order, b: Order) => b.date.localeCompare(a.date)));
  }, []);

  const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
  const totalOrders = orders.length;

  return (
    <div className="dashboard-overlay">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Órdenes de Clientes</h2>
          <button className="dashboard-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="admin-info">
          <p>Total de Órdenes: <strong>{totalOrders}</strong> | Ingresos: <strong>€{totalRevenue.toFixed(2)}</strong></p>
        </div>

        <div className="orders-section">
          {orders.length === 0 ? (
            <div className="no-orders">
              <ShoppingBag size={64} />
              <p>No hay órdenes registradas</p>
            </div>
          ) : (
            <div className="orders-table">
              <div className="table-header">
                <div className="col-id">ID</div>
                <div className="col-cliente">Cliente</div>
                <div className="col-local">Local/Negocio</div>
                <div className="col-monto">Monto</div>
                <div className="col-metodo">Método</div>
                <div className="col-estado">Estado</div>
                <div className="col-acciones">Acciones</div>
              </div>
              {orders.map(order => (
                <div key={order.id} className="table-row">
                  <div className="col-id">{order.id}</div>
                  <div className="col-cliente">{order.clientName || 'N/A'}</div>
                  <div className="col-local">{order.businessName || 'N/A'}</div>
                  <div className="col-monto">€{order.amount.toFixed(2)}</div>
                  <div className="col-metodo">{order.method || 'N/A'}</div>
                  <div className="col-estado">
                    <span className={`status-badge ${order.status}`}>
                      {order.status === 'pagado' ? 'Pagado' : 'Pendiente'}
                    </span>
                  </div>
                  <div className="col-acciones">
                    <button 
                      className="btn-view"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedOrder && (
          <div className="order-modal-overlay" onClick={() => setSelectedOrder(null)}>
            <div className="order-modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Detalles de la Orden</h3>
                <button className="modal-close" onClick={() => setSelectedOrder(null)}>
                  <X size={20} />
                </button>
              </div>
              <div className="modal-content">
                <div className="detail-group">
                  <label>ID de Orden:</label>
                  <p>{selectedOrder.id}</p>
                </div>

                <div className="detail-group">
                  <label>Nombre del Cliente:</label>
                  <p>{selectedOrder.clientName || 'N/A'}</p>
                </div>

                <div className="detail-group">
                  <label>Local/Negocio:</label>
                  <p>{selectedOrder.businessName || 'N/A'}</p>
                </div>

                <div className="detail-group">
                  <label>Link:</label>
                  <p>
                    {selectedOrder.businessLink ? (
                      <a href={selectedOrder.businessLink} target="_blank" rel="noopener noreferrer" className="link-btn">
                        Ir al enlace →
                      </a>
                    ) : 'N/A'}
                  </p>
                </div>

                <div className="detail-group">
                  <label>Monto:</label>
                  <p>€{selectedOrder.amount.toFixed(2)}</p>
                </div>

                <div className="detail-group">
                  <label>Método de Pago:</label>
                  <p>{selectedOrder.method || 'N/A'}</p>
                </div>

                <div className="detail-group">
                  <label>Fecha:</label>
                  <p>{selectedOrder.date}</p>
                </div>

                <div className="detail-group">
                  <label>Estado:</label>
                  <p>
                    <span className={`status-badge ${selectedOrder.status}`}>
                      {selectedOrder.status === 'pagado' ? 'Pagado' : 'Pendiente'}
                    </span>
                  </p>
                </div>

                <div className="detail-group">
                  <label>Código de Verificación:</label>
                  <p className="verification-code">{selectedOrder.verificationCode || 'N/A'}</p>
                </div>

                <div className="detail-group">
                  <label>Productos:</label>
                  <div className="products-list">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="product-item">
                        <span>{item.name} × {item.quantity}</span>
                        <span>€{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
