import React from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/mockData';
import '../styles/NewArrivals.css'; // Will repurpose FeaturedCategories CSS or create new one

const NewArrivals = () => {
    return (
        <section className="new-arrivals-section section-padding">
            <div className="container">
                <h2 className="section-title text-center">New Arrivals</h2>
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NewArrivals;
