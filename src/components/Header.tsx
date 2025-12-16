import React from 'react';
import { ShoppingCart, LogOut, User, BarChart3 } from 'lucide-react';
import './Header.css';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onLoginClick: () => void;
  user?: {name: string; email: string; isAdmin?: boolean} | null;
  onLogout: () => void;
  onDashboardClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, onLoginClick, user, onLogout, onDashboardClick }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>ReviewsTop</h1>
          <p>Reseñas Profesionales</p>
        </div>
        <nav className="nav">
          <ul>
            <li><a href="#pricing">Planes</a></li>
            <li><a href="#features">Características</a></li>
            <li><a href="#testimonials">Testimonios</a></li>
            <li><a href="#contact">Contacto</a></li>
          </ul>
        </nav>
        <div className="header-actions">
          <button className="cart-btn" onClick={onCartClick}>
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          {user ? (
            <div className="user-menu">
              <button className="user-btn">
                <User size={20} />
                <span>{user.name}</span>
              </button>
              {user.isAdmin && (
                <button className="dashboard-btn" onClick={onDashboardClick} title="Panel de Admin">
                  <BarChart3 size={18} />
                  Dashboard
                </button>
              )}
              <button className="logout-btn" onClick={onLogout}>
                <LogOut size={18} />
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <button className="login-btn" onClick={onLoginClick}>
              Iniciar Sesión
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
