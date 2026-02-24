import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, LogOut, Menu, X } from 'lucide-react';
import { useCart } from '../hooks/useCart.jsx';
import { useAuth } from '../hooks/useAuth.jsx';
import './Navbar.css';

const Navbar = () => {
    const { cartCount } = useCart();
    const { user, logout, isAuthenticated } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <nav className="navbar glass">
            <div className="container nav-content">
                <Link to="/" className="nav-logo lux-font">
                    <span>ShopNext</span>
                </Link>

                <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    <Link to="/catalog" className="nav-item" onClick={() => setIsMenuOpen(false)}>Catalog</Link>
                    <a href="#" className="nav-item">Collections</a>
                    <a href="#" className="nav-item">Bespoke</a>
                    {isMenuOpen && (
                        <div className="mobile-only-actions">
                            {isAuthenticated ? (
                                <button onClick={logout} className="nav-item">Logout</button>
                            ) : (
                                <Link to="/login" className="nav-item">Login</Link>
                            )}
                        </div>
                    )}
                </div>

                <div className="nav-actions">
                    <button className="icon-btn search-trigger">
                        <Search size={20} />
                    </button>

                    <Link to="/cart" className="icon-btn cart-btn">
                        <ShoppingBag size={20} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>

                    {isAuthenticated ? (
                        <div className="user-profile">
                            <button className="icon-btn user-trigger">
                                <User size={20} />
                            </button>
                            <div className="user-dropdown glass">
                                <p>Mme/M. {user.name}</p>
                                <button onClick={logout} className="logout-btn">
                                    <LogOut size={16} /> <span>Sign Out</span>
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="icon-btn">
                            <User size={20} />
                        </Link>
                    )}

                    <button className="icon-btn mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
