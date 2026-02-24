import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart.jsx';
import { CreditCard, Smartphone, Loader2, CheckCircle, ShieldCheck } from 'lucide-react';
import './Checkout.css';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartTotal, clearCart } = useCart();
  const total = location.state?.cartTotal ?? cartTotal;

  const [method, setMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [orderRef, setOrderRef] = useState('');
  const [estimatedDelivery, setEstimatedDelivery] = useState('');

  const handlePay = (e) => {
    e.preventDefault();
    if (!total || total <= 0) {
      navigate('/catalog');
      return;
    }

    setLoading(true);
    // simulate transaction processing
    setTimeout(() => {
      setLoading(false);
      const ref = `SN-${Math.random().toString(36).slice(2,9).toUpperCase()}`;
      setOrderRef(ref);
      const days = Math.floor(Math.random() * 5) + 3; // 3-7 days
      const eta = new Date();
      eta.setDate(eta.getDate() + days);
      setEstimatedDelivery(eta.toDateString());
      clearCart();
      setCompleted(true);
    }, 1800);
  };

  if (completed) {
    return (
      <div className="checkout-success container fade-in">
        <div className="success-content glass animate-lux">
          <CheckCircle size={80} className="f-icon" />
          <h2 className="lux-font">Payment Confirmed</h2>
          <p>Your order has been placed successfully.</p>
          <div className="order-details">
            <p><strong>Reference:</strong> {orderRef}</p>
            <p><strong>Method:</strong> {method === 'card' ? 'Card' : 'UPI'}</p>
            <p><strong>Estimated Delivery:</strong> {estimatedDelivery}</p>
            <p className="order-amount">Amount Charged: ${total.toFixed(2)}</p>
          </div>
          <button className="btn-luxury" onClick={() => navigate('/')}>Return to Atelier</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page container fade-in">
      <header className="checkout-header">
        <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
        <h1 className="lux-font animate-lux">Secure Payment</h1>
      </header>

      <div className="checkout-layout">
        <form className="checkout-form glass lux-border animate-lux" onSubmit={handlePay}>
          <div className="payment-methods">
            <button
              type="button"
              className={`method-tab ${method === 'card' ? 'active' : ''}`}
              onClick={() => setMethod('card')}
            >
              <CreditCard size={20} />
              <span>International Credit</span>
            </button>
            <button
              type="button"
              className={`method-tab ${method === 'upi' ? 'active' : ''}`}
              onClick={() => setMethod('upi')}
            >
              <Smartphone size={20} />
              <span>Unified Payments (UPI)</span>
            </button>
          </div>

          <div className="method-content">
            {method === 'card' ? (
              <div className="card-fields">
                <div className="input-group-lux">
                  <label>Cardholder Name</label>
                  <input type="text" placeholder="ASHER DE VALOIS" required />
                </div>
                <div className="input-group-lux">
                  <label>Card Number</label>
                  <input type="text" placeholder="4242 4242 4242 4242" required />
                </div>
                <div className="input-row">
                  <div className="input-group-lux">
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM/YY" required />
                  </div>
                  <div className="input-group-lux">
                    <label>Security Code (CVV)</label>
                    <input type="password" placeholder="•••" required />
                  </div>
                </div>
              </div>
            ) : (
              <div className="upi-fields">
                <div className="input-group-lux">
                  <label>Virtual Payment Address (VPA)</label>
                  <input type="text" placeholder="member@bank" required />
                </div>
                <div className="upi-qr-box glass">
                  <div className="qr-sim">QR SCANNER SIMULATION</div>
                  <p>Scan to verify with UPI standards</p>
                </div>
              </div>
            )}
          </div>

          <div className="acquisition-summary">
            <div className="total-due">
              <span>Amount to be Charged</span>
              <span className="amount">${total.toFixed(2)}</span>
            </div>
            <button className="btn-luxury full-width" disabled={loading}>
              {loading ? <Loader2 className="spinner" size={18} /> : 'Pay Now'}
            </button>
          </div>

          <div className="security-footer">
            <ShieldCheck size={16} />
            <span>Encrypted via 256-bit AES Standards</span>
          </div>
        </form>

        <aside className="checkout-sidebar animate-lux" style={{ animationDelay: '0.2s' }}>
          <div className="luxury-perks glass">
            <h4 className="lux-font">Delivery Promise</h4>
            <ul>
              <li>White-glove global delivery</li>
              <li>Extended atelier warranty</li>
              <li>Complementary gift curation</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PaymentPage;
