import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart.jsx';
import { CreditCard, Smartphone, CheckCircle, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';
import './Checkout.css';

const CheckoutPage = () => {
    const { cartTotal, clearCart } = useCart();
    const [method, setMethod] = useState('card');
    const [loading, setLoading] = useState(false);
    const [completed, setCompleted] = useState(false);
    const navigate = useNavigate();

    const handleAcquisition = (e) => {
        e.preventDefault();
        // forward to payment page for actual transaction simulation
        navigate('/payment', { state: { cartTotal } });
    };

    return (
        <div className="checkout-page container fade-in">
            <header className="checkout-header">
                <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={18} /> Back</button>
                <h1 className="lux-font animate-lux">Financial Orchestration</h1>
            </header>

            <div className="checkout-layout">
                <form className="checkout-form glass lux-border animate-lux" onSubmit={handleAcquisition}>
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
                            <div className="card-fields animate-fade">
                                <div className="input-group-lux">
                                    <label>Cardholder Name</label>
                                    <input type="text" placeholder="ASHER DE VALOIS" required />
                                </div>
                                <div className="input-group-lux">
                                    <label>Card Identity Number</label>
                                    <input type="text" placeholder="•••• •••• •••• ••••" required />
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
                            <div className="upi-fields animate-fade">
                                <div className="upi-qr-box glass">
                                    <div className="qr-sim">QR SCANNER SIMULATION</div>
                                    <p>Scan to verify with global UPI standards</p>
                                </div>
                                <div className="separator"><span>OR</span></div>
                                <div className="input-group-lux">
                                    <label>Virtual Payment Address (VPA)</label>
                                    <input type="text" placeholder="member@private.bank" required />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="acquisition-summary">
                        <div className="total-due">
                            <span>Value Due for Settlement</span>
                            <span className="amount">${cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="btn-luxury full-width" disabled={loading}>
                            {loading ? <Loader2 className="spinner" size={20} /> : 'Finalize Settlement'}
                        </button>
                    </div>

                    <div className="security-footer">
                        <ShieldCheck size={16} />
                        <span>Encrypted via 256-bit AES Standards</span>
                    </div>
                </form>

                <aside className="checkout-sidebar animate-lux" style={{ animationDelay: '0.2s' }}>
                    <div className="luxury-perks glass">
                        <h4 className="lux-font">Privilege Assurance</h4>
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

export default CheckoutPage;
