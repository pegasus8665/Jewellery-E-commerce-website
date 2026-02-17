import React from 'react';
import '../styles/BrandStory.css';

const BrandStory = () => {
    return (
        <section className="brand-story-section section-padding">
            <div className="container brand-story-container">
                <div className="brand-story-image">
                    <img src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2669&auto=format&fit=crop" alt="Jewellery Making" />
                </div>
                <div className="brand-story-content">
                    <h2 className="section-title text-left">The Art of Perfection</h2>
                    <p>
                        At ÉLÉGANCE, we believe that jewellery is more than just an accessory; it is an expression of individuality and a celebration of life's most precious moments.
                    </p>
                    <p>
                        Our master craftsmen dedicate countless hours to perfecting each piece, ensuring that every facet of every diamond reflects the brilliance of the person wearing it.
                    </p>
                    <button className="btn-secondary">Read Our Story</button>
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
