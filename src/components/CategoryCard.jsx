import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CategoryCard.css';

const CategoryCard = ({ title, image, link }) => {
    return (
        <div className="category-card">
            <Link to={link}>
                <div className="category-image" style={{ backgroundImage: `url(${image})` }}>
                    <div className="category-overlay"></div>
                </div>
                <div className="category-content">
                    <h3>{title}</h3>
                    <span className="shop-link">Shop Now</span>
                </div>
            </Link>
        </div>
    );
};

export default CategoryCard;
