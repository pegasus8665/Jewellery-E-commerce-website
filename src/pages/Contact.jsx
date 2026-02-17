import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
    return (
        <div className="contact-page section-padding">
            <div className="container">
                <h1 className="page-title text-center" style={{ marginBottom: '3rem' }}>Contact Us</h1>

                <div className="contact-container">
                    <div className="contact-info">
                        <h2 className="contact-subtitle">Get in Touch</h2>
                        <p className="contact-intro">
                            We are here to assist you with any inquiries regarding our collections,
                            services, or your recent orders.
                        </p>

                        <div className="info-item">
                            <MapPin size={24} className="info-icon" />
                            <div>
                                <h5>Boutique</h5>
                                <p>123 Luxury Lane, Paris<br />France, 75001</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Phone size={24} className="info-icon" />
                            <div>
                                <h5>Phone</h5>
                                <p>+1 (800) 123-4567<br />+33 1 23 45 67 89</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Mail size={24} className="info-icon" />
                            <div>
                                <h5>Email</h5>
                                <p>concierge@elegance.com<br />press@elegance.com</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Clock size={24} className="info-icon" />
                            <div>
                                <h5>Opening Hours</h5>
                                <p>Mon - Sat: 10am - 7pm<br />Sun: Closed</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <h2 className="contact-subtitle">Send a Message</h2>
                        <form className="contact-form">
                            <div className="form-group">
                                <input type="text" placeholder="Your Name" required />
                            </div>
                            <div className="form-group">
                                <input type="email" placeholder="Your Email" required />
                            </div>
                            <div className="form-group">
                                <input type="text" placeholder="Subject" />
                            </div>
                            <div className="form-group">
                                <textarea placeholder="Your Message" rows="5" required></textarea>
                            </div>
                            <button type="submit" className="btn-primary">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
