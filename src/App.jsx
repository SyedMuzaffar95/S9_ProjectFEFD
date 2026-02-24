import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import WelcomePage from './pages/Welcome';
import LoginPage from './pages/LoginPage';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import './App.css';

function App() {
  const location = useLocation();
  const hideNavbar = ['/', '/login'].includes(location.pathname);

  return (
    <div className="app-wrapper">
      {!hideNavbar && <Navbar />}
      <main className={hideNavbar ? "full-screen" : "main-content"}>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Routes>
      </main>

      {!hideNavbar && (
        <footer className="app-footer">
          <div className="container footer-content">
            <p className="lux-font">&copy; 2026 ShopNext Artisans. All Rights Reserved.</p>
            <div className="footer-links">
              <a href="#">Privée Policy</a>
              <a href="#">Terms of Engagement</a>
              <a href="#">Concierge</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
