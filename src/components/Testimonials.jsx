import React from 'react';
import { Star, Quote } from 'lucide-react';
import '../styles/Testimonials.css';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            name: 'Sophia Anderson',
            text: "The necklace I purchased for my wedding was absolutely stunning. It received so many compliments!",
            rating: 5
        },
        {
            id: 2,
            name: 'James Mitchell',
            text: "Exceptional quality and service. The packaging alone made the experience feel incredibly luxurious.",
            rating: 5
        },
        {
            id: 3,
            name: 'Elena Rodriguez',
            text: "I've never seen such brilliance in diamonds before. Truly a masterpiece of craftsmanship.",
            rating: 5
        }
    ];

    return (
        <section className="testimonials-section section-padding bg-secondary">
            <div className="container">
                <h2 className="section-title text-center">Client Impressions</h2>
                <div className="testimonials-grid">
                    {reviews.map(review => (
                        <div key={review.id} className="testimonial-card">
                            <Quote size={32} className="quote-icon" />
                            <p className="testimonial-text">"{review.text}"</p>
                            <div className="testimonial-rating">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="#D4AF37" color="#D4AF37" />
                                ))}
                            </div>
                            <h4 className="testimonial-author">- {review.name}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
