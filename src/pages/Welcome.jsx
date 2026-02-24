import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Globe } from 'lucide-react';
import './Welcome.css';

const WelcomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="welcome-container">
            <section className="hero-section">
                <div className="hero-content animate-lux">
                    <div className="hero-badge">Premier Collections 2026</div>
                    <h1 className="hero-title">Experience Pure <br /><span>Luxury Shopping</span></h1>
                    <p className="hero-subtitle">
                        Discover a curated world of high-end essentials, crafted for those who <br />
                        appreciate the finer details of modern life.
                    </p>
                    <div className="hero-btns">
                        <button className="btn-luxury" onClick={() => navigate('/catalog')}>
                            Enter Catalog <ArrowRight size={18} />
                        </button>
                        <button className="btn-outline" onClick={() => navigate('/login')}>
                            Account Login
                        </button>
                    </div>
                </div>

                <div className="hero-gradient-overlay"></div>
            </section>

            <section className="features-showcase container">
                <div className="feature-card glass animate-lux" style={{ animationDelay: '0.2s' }}>
                    <Globe className="f-icon" size={32} />
                    <h3>Global Curation</h3>
                    <p>Hand-picked products from the world's most prestigious designers.</p>
                </div>
                <div className="feature-card glass animate-lux" style={{ animationDelay: '0.4s' }}>
                    <ShieldCheck className="f-icon" size={32} />
                    <h3>Secure Assets</h3>
                    <p>Protected transactions with top-tier encryption technology.</p>
                </div>
                <div className="feature-card glass animate-lux" style={{ animationDelay: '0.6s' }}>
                    <Star className="f-icon" size={32} />
                    <h3>Priority Exclusives</h3>
                    <p>Early access to limited releases and bespoke services.</p>
                </div>
            </section>

            <section className="brand-statement container">
                <h2 className="lux-font">Refining Tomorrow</h2>
                <p>
                    ShopNext isn't just a store; it's a movement towards intentional consumption
                    and aesthetic perfection. We believe every object should tell a story of
                    craftsmanship and enduring value.
                </p>
            </section>
        </div>
    );
};

export default WelcomePage;
