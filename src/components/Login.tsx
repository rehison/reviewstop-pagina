import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import './Login.css';

interface LoginProps {
  onClose: () => void;
  onLoginSuccess: (user: {name: string; email: string; isAdmin?: boolean}) => void;
}

const Login: React.FC<LoginProps> = ({ onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Credenciales admin
  const ADMIN_EMAIL = 'admin@reviewstop.com';
  const ADMIN_PASSWORD = 'Admin123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validación básica
    if (!email || !password) {
      setError('Por favor completa todos los campos');
      setLoading(false);
      return;
    }

    if (email.length < 5 || !email.includes('@')) {
      setError('Email inválido');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setLoading(false);
      return;
    }

    if (!isLogin && !name) {
      setError('Por favor ingresa tu nombre');
      setLoading(false);
      return;
    }

    // Verificar si es admin
    const isAdmin = email === ADMIN_EMAIL && password === ADMIN_PASSWORD;

    if (isLogin && !isAdmin && email === ADMIN_EMAIL && password !== ADMIN_PASSWORD) {
      setError('Credenciales de admin inválidas');
      setLoading(false);
      return;
    }

    // Simular autenticación
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({
        name: name || email.split('@')[0],
        email: email,
        isAdmin: isAdmin
      });
      onClose();
    }, 1500);
  };

  return (
    <div className="login-overlay">
      <div className="login-container">
        <button className="login-close" onClick={onClose}>✕</button>
        
        <div className="login-header">
          <h2>{isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}</h2>
          <p>{isLogin ? 'Bienvenido a ReviewsTop' : 'Únete a ReviewsTop hoy'}</p>
        </div>

        {isLogin && (
          <div className="admin-hint">
            <AlertCircle size={16} />
            <span>Admin: admin@reviewstop.com / Admin123456</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Nombre Completo</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <div className="input-wrapper">
              <Mail size={18} />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <div className="input-wrapper">
              <Lock size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? (
              <>
                <div className="spinner"></div>
                Procesando...
              </>
            ) : (
              <>
                {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="login-divider">O</div>

        <div className="login-social">
          <button className="social-btn google" type="button">Google</button>
          <button className="social-btn facebook" type="button">Facebook</button>
        </div>

        <div className="login-toggle">
          <span>{isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}</span>
          <button
            type="button"
            className="toggle-link"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
          >
            {isLogin ? 'Registrarse' : 'Iniciar Sesión'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
