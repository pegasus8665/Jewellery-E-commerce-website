import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { products } from '../data/mockData';
import '../styles/Shop.css';

const Shop = () => {
    // Mocking more products for the shop page
    const shopProducts = [
        ...products,
        { id: 5, name: 'Platinum Solitaire', price: 5500, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80', category: 'Rings', isNew: false },
        { id: 6, name: 'Vintage Pearl Necklace', price: 950, image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80', category: 'Necklaces', isNew: false },
        { id: 7, name: 'Diamond Hoop Earrings', price: 1800, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80', category: 'Earrings', isNew: true },
        { id: 8, name: 'Silver Charm Bracelet', price: 350, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80', category: 'Bracelets', isNew: false },
    ];

    return (
        <div className="shop-page section-padding">
            <div className="container">

                <div className="shop-header">
                    <h1 className="page-title">Shop All</h1>
                    <div className="shop-controls">
                        <span>Showing {shopProducts.length} results</span>
                        <select className="sort-select">
                            <option>Default Sorting</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Newest First</option>
                        </select>
                    </div>
                </div>

                <div className="shop-layout">
                    <FilterSidebar />

                    <div className="shop-products">
                        <div className="products-grid">
                            {shopProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        <div className="pagination">
                            <span className="page-number active">1</span>
                            <span className="page-number">2</span>
                            <span className="page-number">3</span>
                            <span className="page-next">Next</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;
