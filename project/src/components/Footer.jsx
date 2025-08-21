import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Salon Info */}
            <div className="footer-section">
              <h3>Sonia Beauty Salon</h3>
              <p>Your trusted beauty destination for over 20 years. We specialize in comprehensive beauty services for men, women, and children.</p>
              <div className="footer-social">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  📘 Facebook
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  📷 Instagram
                </a>
                <a href="https://google.com/maps" target="_blank" rel="noopener noreferrer" className="social-link">
                  🗺️ Google Maps
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><a href="/#special-offers">Special Offers</a></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/reservation">Book Appointment</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h4>Our Services</h4>
              <ul className="footer-links">
                <li>Hair Care & Styling</li>
                <li>Facial Treatments</li>
                <li>Waxing Services</li>
                <li>Threading</li>
                <li>Henna & Makeup</li>
                <li>Bridal Packages</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h4>Contact Information</h4>
              <div className="contact-info">
                <p>📍 438 US-206 #9, Hillsborough Township, NJ 08844</p>
                <p>📞 (732) 287-1234</p>
                <p>📧 info@soniabeautysalonnj.com</p>
              </div>
              <div className="business-hours">
                <h5>Business Hours</h5>
                <p>Monday - Sunday: 10:00 AM - 7:00 PM</p>
                <p>Open 7 days a week!</p>
              </div>
            </div>
          </div>

          {/* Special Offers */}
          <div className="footer-offers">
            <h4>Special Offers</h4>
            <div className="offers-list">
              <a href="/#special-offers" className="offer-item">
                <span className="offer-badge">New Client</span>
                <p>20% off your first service</p>
              </a>
              <a href="/#special-offers" className="offer-item">
                <span className="offer-badge">Seasonal</span>
                <p>Winter specials on facials</p>
              </a>
              <a href="/#special-offers" className="offer-item">
                <span className="offer-badge">Bridal</span>
                <p>Complete bridal packages</p>
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p>&copy; 2024 Sonia Beauty Salon. All rights reserved.</p>
              <div className="footer-bottom-links">
                <Link to="/privacy">Privacy Policy</Link>
                <Link to="/terms">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
