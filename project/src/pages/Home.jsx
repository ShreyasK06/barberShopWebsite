import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <div className="home-page">
    {/* Hero Section */}
    <div className="page home luxury-hero">
      <div className="hero-overlay">
        <div className="container">
          <h1 className="luxury-title">Welcome to Sonia Beauty Salon</h1>
          <p className="luxury-subtitle">Full Service Unisex Beauty Salon - Experience beauty and relaxation in a modern, high-class environment.</p>
          <div className="hero-buttons">
            <Link to="/reservation" className="btn-primary">Book Appointment</Link>
            <Link to="/services" className="btn-secondary">View Services</Link>
          </div>
        </div>
      </div>
    </div>

    {/* Special Offers Section */}
    <div className="special-offers" id="special-offers">
      <div className="container">
        <h2>Special Offers</h2>
        <div className="offers-grid">
          <div className="offer-card">
            <div className="offer-badge">New Client</div>
            <h3>First Visit Discount</h3>
            <p>20% off your first service</p>
            <Link to="/reservation" className="btn-offer">Book Now</Link>
          </div>
          <div className="offer-card">
            <div className="offer-badge">Seasonal</div>
            <h3>Winter Specials</h3>
            <p>Special deals on facials and hair treatments</p>
            <Link to="/services" className="btn-offer">Learn More</Link>
          </div>
          <div className="offer-card">
            <div className="offer-badge">Package</div>
            <h3>Bridal Packages</h3>
            <p>Complete beauty packages for your special day</p>
            <Link to="/services" className="btn-offer">View Packages</Link>
          </div>
        </div>
      </div>
    </div>

    {/* Featured Services */}
    <div className="featured-services">
      <div className="container">
        <h2>Our Specialties</h2>
        <div className="services-highlight">
          <div className="service-highlight">
            <div className="service-icon">💇‍♀️</div>
            <h3>Hair Care</h3>
            <p>Professional cuts, styling, coloring, and treatments with over 20 years of experience. We use quality hair products that give guaranteed and long-lasting results.</p>
          </div>
          <div className="service-highlight">
            <div className="service-icon">🧴</div>
            <h3>Facials</h3>
            <p>Rejuvenating facials including herbal, micro-dermabrasion, and Galvanic treatments. Specialized facials to rejuvenate your skin.</p>
          </div>
          <div className="service-highlight">
            <div className="service-icon">🧵</div>
            <h3>Threading</h3>
            <p>Precise facial hair removal and eyebrow threading for perfect arches. Alternative to waxing especially for facial hair.</p>
          </div>
          <div className="service-highlight">
            <div className="service-icon">🕯️</div>
            <h3>Waxing</h3>
            <p>Gentle full-body waxing including Brazilian and bikini line with allergy-free products. Painless and quick waxing services.</p>
          </div>
        </div>
      </div>
    </div>

    {/* Call to Action */}
    <div className="cta-section">
      <div className="container">
        <h2>Ready to Transform Your Look?</h2>
        <p>Book your appointment today and experience the difference</p>
        <Link to="/reservation" className="btn-primary">Book Now</Link>
      </div>
    </div>
  </div>
);

export default Home;
