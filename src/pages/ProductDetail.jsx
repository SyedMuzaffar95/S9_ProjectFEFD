import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useCart } from '../hooks/useCart.jsx';
import { useNotification } from '../hooks/useNotification.jsx';
import { ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck, RefreshCcw, Loader2, AlertCircle } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { product, loading, error } = useProduct(id);
    const { addToCart } = useCart();
    const { push } = useNotification();

    if (loading) {
        return (
            <div className="status-container fade-in">
                <Loader2 className="spinner" size={48} />
                <p className="lux-font">Decoding craftsmanship...</p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="status-container error fade-in">
                <AlertCircle size={48} />
                <p>Could not retrieve product archives.</p>
                <button onClick={() => navigate('/catalog')} className="retry-btn">Return to Catalog</button>
            </div>
        );
    }

    return (
        <div className="product-detail-page container fade-in">
            <button onClick={() => navigate(-1)} className="back-btn">
                <ArrowLeft size={20} />
                <span>Return</span>
            </button>

            <div className="detail-layout">
                <div className="image-section glass lux-border animate-lux">
                    <img src={product.thumbnail || product.images[0]} alt={product.title} className="detail-image" />
                </div>

                <div className="info-section animate-lux" style={{ animationDelay: '0.2s' }}>
                    <div className="detail-category">{product.category.replace(/-/g, ' ')}</div>
                    <h1 className="detail-title lux-font">{product.title}</h1>
                    <p className="detail-brand">By House of {product.brand || 'ShopNext'}</p>

                    <div className="detail-rating">
                        <div className="stars">
                            <Star size={20} fill="var(--primary)" color="var(--primary)" />
                            <span className="rating-score">{product.rating}</span>
                        </div>
                        <span className="stock-label">Stock: {product.stock} Units</span>
                    </div>

                    <div className="detail-price-row">
                        <span className="detail-price">${product.price}</span>
                        {product.discountPercentage && (
                            <span className="discount-badge">-{product.discountPercentage}% Off</span>
                        )}
                    </div>

                    <p className="detail-description">{product.description}</p>

                    <div className="detail-actions">
                        <button className="btn-luxury" onClick={() => { addToCart(product); push('Added to cart', 'success'); navigate('/cart'); }}>
                            Acquire Now
                        </button>
                        <button className="add-to-cart-outline" onClick={() => { addToCart(product); push('Added to cart', 'success'); }}>
                            <ShoppingCart size={20} />
                            <span>Add to Collection</span>
                        </button>
                    </div>

                    <div className="features-grid">
                        <div className="feature-item">
                            <Truck size={20} className="feature-icon" />
                            <div>
                                <p className="feature-label">Atelier Delivery</p>
                                <p className="feature-desc">Global white-glove service</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <ShieldCheck size={20} className="feature-icon" />
                            <div>
                                <p className="feature-label">Authenticated</p>
                                <p className="feature-desc">100% genuine guaranteed</p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <RefreshCcw size={20} className="feature-icon" />
                            <div>
                                <p className="feature-label">Grace Period</p>
                                <p className="feature-desc">30-day effortless return</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
