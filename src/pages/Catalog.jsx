import React, { useState, useMemo, useEffect } from 'react';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, Loader2, AlertCircle } from 'lucide-react';
import './Catalog.css';

const Catalog = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        const fetch = async () => {
            try {
                setLoading(true);
                const data = await getProducts();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    const categories = useMemo(() => {
        const cats = new Set(products.map(p => p.category));
        return ['all', ...Array.from(cats)];
    }, [products]);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [products, searchTerm, selectedCategory]);

    if (loading) {
        return (
            <div className="status-container fade-in">
                <Loader2 className="spinner" size={48} />
                <p className="lux-font">Curating the finest selection...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="status-container error fade-in">
                <AlertCircle size={48} />
                <p>Something went wrong: {error}</p>
                <button onClick={() => window.location.reload()} className="retry-btn">Reconnect</button>
            </div>
        );
    }

    return (
        <div className="catalog-page container fade-in">
            <header className="catalog-header">
                <h1 className="catalog-title lux-font animate-lux">The Global Atelier</h1>
                <p className="catalog-subtitle animate-lux" style={{ animationDelay: '0.1s' }}>Explore rare finds and modern essentials from across the globe.</p>

                <div className="controls-row animate-lux" style={{ animationDelay: '0.2s' }}>
                    <div className="search-wrapper glass">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search the collection..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    <div className="filter-wrapper glass">
                        <SlidersHorizontal className="filter-icon" size={20} />
                        <select
                            className="category-select"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>
                                    {cat.replace(/-/g, ' ')}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </header>

            <div className="product-grid">
                {filteredProducts.map((product, index) => (
                    <div key={product.id} className="animate-lux" style={{ animationDelay: `${0.1 + (index * 0.05)}s` }}>
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="no-results glass fade-in">
                    <h3 className="lux-font">No matches found in our records</h3>
                    <p>Please adjust your parameters for alternative options.</p>
                </div>
            )}
        </div>
    );
};

export default Catalog;
