import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../hooks/useCart.jsx';
import { useNotification } from '../hooks/useNotification.jsx';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { push } = useNotification();

    return (
        <div className="product-card glass lux-border animate-lux">
            <div className="product-image-container">
                <img src={product.thumbnail || product.image} alt={product.title} className="product-image" />
                <div className="product-category-badge">{product.category}</div>
            </div>

            <div className="product-info">
                <h3 className="product-title">{product.title}</h3>

                <div className="product-meta">
                    <div className="product-rating">
                        <span>★ {product.rating}</span>
                    </div>
                    <div className="product-price">${product.price}</div>
                </div>

                <div className="product-actions">
                    <Link to={`/product/${product.id}`} className="view-detail-btn">
                        Details
                    </Link>
                    <button className="add-cart-btn" onClick={() => { addToCart(product); push('Added to cart', 'success'); }}>
                        <ShoppingCart size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
