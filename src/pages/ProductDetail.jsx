import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { products } from '../data/mockData';
import '../styles/ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');

    useEffect(() => {
        // In a real app, fetch product by ID. 
        // Here we find it in mock data (or default to first product if not found)
        const foundProduct = products.find(p => p.id === parseInt(id)) || products[0];
        setProduct(foundProduct);
    }, [id]);

    if (!product) return <div className="loading">Loading...</div>;

    return (
        <div className="product-detail-page section-padding">
            <div className="container product-detail-container">

                {/* Product Images */}
                <div className="product-gallery">
                    <div className="main-image-container">
                        <img src={product.image} alt={product.name} className="main-image" />
                    </div>
                    <div className="thumbnail-list">
                        {/* Mock thumbnails - just reusing main image for demo */}
                        {[1, 2, 3].map((item, index) => (
                            <div key={index} className="thumbnail">
                                <img src={product.image} alt="Thumbnail" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="product-info-section">
                    <div className="product-breadcrumb">
                        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.category}
                    </div>

                    <h1 className="detail-title">{product.name}</h1>

                    <div className="rating">
                        <div className="stars">
                            <Star size={16} fill="#D4AF37" color="#D4AF37" />
                            <Star size={16} fill="#D4AF37" color="#D4AF37" />
                            <Star size={16} fill="#D4AF37" color="#D4AF37" />
                            <Star size={16} fill="#D4AF37" color="#D4AF37" />
                            <Star size={16} fill="#D4AF37" color="#D4AF37" />
                        </div>
                        <span>(12 Reviews)</span>
                    </div>

                    <div className="detail-price">${product.price.toLocaleString()}</div>

                    <p className="product-description">
                        Experience the epitome of luxury with this exquisite piece.
                        Meticulously crafted to perfection, it features premium materials and
                        a timeless design that radiates elegance. Perfect for special occasions
                        or adding a touch of glamour to your everyday style.
                    </p>

                    <div className="product-options">
                        {product.category === 'Rings' && (
                            <div className="option-group">
                                <label>Size:</label>
                                <select
                                    value={selectedSize}
                                    onChange={(e) => setSelectedSize(e.target.value)}
                                    className="size-select"
                                >
                                    <option value="">Select Size</option>
                                    <option value="5">5</option>
                                    <option value="6">6</option>
                                    <option value="7">7</option>
                                    <option value="8">8</option>
                                </select>
                            </div>
                        )}
                    </div>

                    <div className="action-buttons">
                        <button className="btn-primary add-to-cart-btn">
                            <ShoppingBag size={18} /> Add to Cart
                        </button>
                        <button className="btn-secondary buy-now-btn">Buy Now</button>
                    </div>

                    <div className="trust-badges">
                        <div className="trust-item">
                            <Truck size={20} />
                            <span>Free Shipping</span>
                        </div>
                        <div className="trust-item">
                            <Shield size={20} />
                            <span>Certified Authentic</span>
                        </div>
                        <div className="trust-item">
                            <RotateCcw size={20} />
                            <span>30-Day Returns</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
