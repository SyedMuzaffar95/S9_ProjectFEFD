import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart.jsx';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useNotification } from '../hooks/useNotification.jsx';
import './CartPage.css';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const { push } = useNotification();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty container fade-in">
                <div className="empty-content glass animate-lux">
                    <ShoppingBag size={64} className="f-icon" />
                    <h2 className="lux-font">Your collection is empty</h2>
                    <p>Explore our catalog to find your next masterpiece.</p>
                    <button className="btn-luxury" onClick={() => navigate('/catalog')}>
                        Return to Catalog
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page container fade-in">
            <header className="cart-header">
                <h1 className="lux-font animate-lux">Privée Collection</h1>
                <p className="animate-lux" style={{ animationDelay: '0.1s' }}>Review your selected items before proceeding to acquisition.</p>
            </header>

            <div className="cart-layout">
                <div className="cart-items animate-lux" style={{ animationDelay: '0.2s' }}>
                    {cartItems.map((item) => (
                        <div key={item.id} className="cart-item glass">
                            <div className="item-img-box">
                                <img src={item.thumbnail || item.image} alt={item.title} />
                            </div>
                            <div className="item-details">
                                <div className="item-main-info">
                                    <h3>{item.title}</h3>
                                    <p className="item-category">{item.category}</p>
                                </div>
                                <div className="item-controls">
                                    <div className="qty-picker">
                                        <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                                    </div>
                                    <div className="item-price">${(item.price * item.quantity).toFixed(2)}</div>
                                    <button className="remove-btn" onClick={() => { removeFromCart(item.id); push('Removed from cart', 'info'); }}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <aside className="order-summary animate-lux" style={{ animationDelay: '0.3s' }}>
                    <div className="summary-card glass lux-border">
                        <h3 className="lux-font">Acquisition Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Delivery</span>
                            <span className="free">Bespoke Complimentary</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total Value</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="btn-luxury full-width" onClick={() => navigate('/checkout')}>
                            Proceed to acquisition <ArrowRight size={18} />
                        </button>
                        <div className="secure-note">
                            <p>Transactions are encrypted and secured.</p>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default CartPage;
