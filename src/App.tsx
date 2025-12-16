import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import PricingPlans from './components/PricingPlans';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import WhatsAppButton from './components/WhatsAppButton';

interface User {
  name: string;
  email: string;
  isAdmin?: boolean;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

function App() {
  useEffect(() => {
    console.log('App mounted');
  }, []);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);

  const handleAddToCart = (plan: {id: string; name: string; price: number; reviews: number}) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === plan.id);
      if (existing) {
        return prev.map(item => 
          item.id === plan.id ? {...item, quantity: item.quantity + 1} : item
        );
      }
      return [...prev, {id: plan.id, name: plan.name, price: plan.price, quantity: 1}];
    });
    // Mostrar el carrito después de agregar
    setShowCart(true);
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(prev => {
      const updated = prev.map(item =>
        item.id === itemId ? {...item, quantity: item.quantity - 1} : item
      );
      return updated.filter(item => item.quantity > 0);
    });
  };

  const handleCloseCart = () => {
    setShowCart(false);
  };

  const handleOpenCart = () => {
    setShowCart(!showCart);
  };

  const handleOpenLogin = () => {
    setShowLogin(true);
  };

  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
    setShowLogin(false);
    // Si es admin, abrir el dashboard
    if (userData.isAdmin) {
      setShowDashboard(true);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCartItems([]);
    setShowDashboard(false);
  };

  return (
    <div className="app">
      <Header 
        cartCount={cartItems.length} 
        onCartClick={handleOpenCart}
        onLoginClick={handleOpenLogin}
        user={user}
        onLogout={handleLogout}
        onDashboardClick={() => setShowDashboard(true)}
      />
      
      <WhatsAppButton />
      
      {showCart && <Cart items={cartItems} onClose={handleCloseCart} onRemoveItem={handleRemoveFromCart} />}
      {showLogin && <Login onClose={() => setShowLogin(false)} onLoginSuccess={handleLoginSuccess} />}
      {showDashboard && user?.isAdmin && <Dashboard user={user} onClose={() => setShowDashboard(false)} />}
      
      {!showCart && !showDashboard && (
        <>
          <Hero />
          <PricingPlans onSelectPlan={handleAddToCart} />
          <Features />
          <Testimonials />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
