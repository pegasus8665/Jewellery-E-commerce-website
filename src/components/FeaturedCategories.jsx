import React from 'react';
import CategoryCard from './CategoryCard';
import { categories } from '../data/mockData';
import '../styles/FeaturedCategories.css';

const FeaturedCategories = () => {
    return (
        <section className="categories-section section-padding">
            <div className="container">
                <h2 className="section-title text-center">Shop by Category</h2>
                <div className="categories-grid">
                    {categories.map(category => (
                        <CategoryCard
                            key={category.id}
                            title={category.title}
                            image={category.image}
                            link={category.link}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedCategories;
