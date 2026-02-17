import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">

                <div className="footer-section brand-section">
                    <h3>ÉLÉGANCE</h3>
                    <p>Timeless luxury crafted with precision. Our collections are designed to celebrate the beauty of the modern individual.</p>
                    <div className="social-icons">
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-section links-section">
                    <h4>Shop</h4>
                    <ul>
                        <li><Link to="/shop?category=rings">Rings</Link></li>
                        <li><Link to="/shop?category=necklaces">Necklaces</Link></li>
                        <li><Link to="/shop?category=earrings">Earrings</Link></li>
                        <li><Link to="/shop?category=bracelets">Bracelets</Link></li>
                        <li><Link to="/new-arrivals">New Arrivals</Link></li>
                    </ul>
                </div>

                <div className="footer-section links-section">
                    <h4>Information</h4>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/faq">FAQs</Link></li>
                        <li><Link to="/shipping">Shipping & Returns</Link></li>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                    </ul>
                </div>

                <div className="footer-section contact-section">
                    <h4>Contact Us</h4>
                    <ul>
                        <li><MapPin size={16} /> 123 Luxury Lane, Paris, France</li>
                        <li><Phone size={16} /> +1 (800) 123-4567</li>
                        <li><Mail size={16} /> concierge@elegance.com</li>
                    </ul>
                    <div className="newsletter">
                        <h5>Subscribe to our newsletter</h5>
                        <div className="newsletter-input">
                            <input type="email" placeholder="Your email address" />
                            <button>Subscribe</button>
                        </div>
                    </div>
                </div>

            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} ÉLÉGANCE. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
