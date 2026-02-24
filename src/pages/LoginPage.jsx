import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Mail, Lock, LogIn, ArrowLeft } from 'lucide-react';
import './Login.css';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple simulation
        login({ email, name: email.split('@')[0] });
        navigate('/catalog');
    };

    return (
        <div className="login-page">
            <div className="login-overlay"></div>

            <button className="back-home-btn" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
            </button>

            <div className="login-card-wrapper animate-lux">
                <div className="login-card glass lux-border">
                    <header className="login-header">
                        <h2 className="lux-font">Welcome Back</h2>
                        <p>Enter your credentials to access your private collection.</p>
                    </header>

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="input-group-lux">
                            <label>Institutional Email</label>
                            <div className="input-wrapper">
                                <Mail className="input-icon" size={18} />
                                <input
                                    type="email"
                                    placeholder="name@domain.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="input-group-lux">
                            <label>Member Password</label>
                            <div className="input-wrapper">
                                <Lock className="input-icon" size={18} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="login-options">
                            <label className="checkbox-lux">
                                <input type="checkbox" />
                                <span>Keep me logged in</span>
                            </label>
                            <a href="#" className="forgot-link">Forgot?</a>
                        </div>

                        <button type="submit" className="btn-luxury full-width">
                            <span>Sign In</span>
                            <LogIn size={18} />
                        </button>
                    </form>

                    <footer className="login-footer">
                        <p>New to the collection? <a href="#">Request Access</a></p>
                    </footer>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
