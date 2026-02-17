import React from 'react';
import BrandStory from '../components/BrandStory';
import '../styles/Home.css'; // Reusing for hero section style

const About = () => {
    return (
        <div className="about-page">
            <div className="hero-section" style={{ height: '50vh', backgroundImage: 'url(https://images.unsplash.com/photo-1615655406736-b37c4fabf923?q=80)' }}>
                <div className="hero-overlay"></div>
                <div className="hero-content text-center">
                    <h1>Our Legacy</h1>
                </div>
            </div>

            <BrandStory />

            <section className="container section-padding text-center">
                <h2 className="section-title">Craftsmanship</h2>
                <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.8' }}>
                    Every piece of jewellery at ÉLÉGANCE is a testament to our commitment to perfection.
                    From the sourcing of the rarest gemstones to the intricate detailing of the setting,
                    our artisans pour their heart and soul into creating masterpieces that transcend time.
                </p>
            </section>
        </div>
    );
};

export default About;
