import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye } from 'lucide-react';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                {product.isNew && <span className="badge new-badge">New</span>}

                <div className="product-actions">
                    <button aria-label="Quick View"><Eye size={20} /></button>
                    <button aria-label="Add to Cart"><ShoppingBag size={20} /></button>
                </div>
            </div>

            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name"><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
                <div className="product-price">${product.price.toLocaleString()}</div>
            </div>
        </div>
    );
};

export default ProductCard;
