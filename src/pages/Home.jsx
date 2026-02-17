import React from 'react';
import FeaturedCategories from '../components/FeaturedCategories';
import NewArrivals from '../components/NewArrivals';
import LuxuryBanner from '../components/LuxuryBanner';
import BrandStory from '../components/BrandStory';
import Testimonials from '../components/Testimonials';
import '../styles/Home.css';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="hero-content text-center">
                    <h1 className="fade-in-up">Timeless Elegance. <br /> Crafted to Shine.</h1>
                    <p className="fade-in-up delay-1">Discover the finest collection of luxury jewellery designed for the modern era.</p>
                    <div className="hero-buttons fade-in-up delay-2">
                        <button className="btn-primary">Shop Collection</button>
                        <button className="btn-secondary">Explore New Arrivals</button>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <FeaturedCategories />

            {/* Brand Story */}
            <BrandStory />

            {/* New Arrivals */}
            <NewArrivals />

            {/* Luxury Promo Banner */}
            <LuxuryBanner />

            {/* Testimonials */}
            <Testimonials />
        </div>
    );
};

export default Home;
