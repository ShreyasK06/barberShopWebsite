import React from 'react';
import { Link } from 'react-router-dom';
import aboutImg from '../assets/about.jpg';

const About = () => (
  <div className="about-page">
    {/* Hero Section */}
    <div className="about-hero">
      <div className="container">
        <h1>About Sonia Beauty Salon</h1>
        <p>Your trusted beauty destination for over 20 years</p>
      </div>
    </div>

    {/* Main Content */}
    <div className="about-content">
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <img src={aboutImg} alt="About Sonia Beauty Salon" />
          </div>
          <div className="about-text">
            <h2>Welcome to Sonia Beauty Salon</h2>
            <p>Sonia Beauty Salon has been serving the community for over 20 years, offering a comprehensive range of beauty services in a friendly and professional setting. We are a full-service unisex salon specializing in men, women, and children's haircuts.</p>
            
            <h3>Our Mission</h3>
            <p>We are dedicated to providing a luxurious and relaxing experience for every guest, using quality hair products that guarantee long-lasting results. Our team of experienced professionals is committed to helping you look and feel your best.</p>

            <h3>Why Choose Us?</h3>
            <ul className="about-features">
              <li>✅ Over 20 years of experience in cutting, coloring, and styling</li>
              <li>✅ Quality products that guarantee long-lasting results</li>
              <li>✅ Allergy-free waxing products for sensitive skin</li>
              <li>✅ Specialized treatments for all skin and hair types</li>
              <li>✅ Professional makeup services for special occasions</li>
              <li>✅ Painless and quick waxing services</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    {/* Expertise Section */}
    <div className="expertise-section">
      <div className="container">
        <h2>Our Expertise</h2>
        <div className="expertise-grid">
          <div className="expertise-item">
            <div className="expertise-icon">💇‍♀️</div>
            <h3>Hair Care</h3>
            <p>Our full range of hair care includes maintenance and styling - hair cutting and styling, Keratin treatments, Japanese straightening, coloring, highlights, and root touch-ups. We specialize in party, prom, wedding, and special occasion styling.</p>
          </div>
          <div className="expertise-item">
            <div className="expertise-icon">🧴</div>
            <h3>Facial Treatments</h3>
            <p>We offer specialized facials to rejuvenate your skin, including regular facials and deep massage facials such as herbal, micro-dermabrasion, Galvanic treatments, and much more.</p>
          </div>
          <div className="expertise-item">
            <div className="expertise-icon">🕯️</div>
            <h3>Waxing Services</h3>
            <p>Full body waxing including Brazilian and bikini line waxing available. We use allergy-free products and our waxing is painless and quick. Soothing lotion is applied after every treatment.</p>
          </div>
          <div className="expertise-item">
            <div className="expertise-icon">🧵</div>
            <h3>Threading</h3>
            <p>Threading is an alternative to waxing, especially for facial hair. We can thread your eyebrows to your complete satisfaction, and full face threading is also available.</p>
          </div>
        </div>
      </div>
    </div>

    {/* Special Services */}
    <div className="special-services">
      <div className="container">
        <h2>Special Services</h2>
        <div className="special-grid">
          <div className="special-item">
            <h3>Henna Services</h3>
            <p>Whether you feel like having a henna tattoo or want to have a henna party, you've come to the right place. Henna tattoos are temporary tattoos that can be designed and applied to your specifications.</p>
          </div>
          <div className="special-item">
            <h3>Bridal Packages</h3>
            <p>Complete beauty packages for your special day, including hair styling, makeup, and all the treatments you need to look stunning on your wedding day.</p>
          </div>
          <div className="special-item">
            <h3>Party Packages</h3>
            <p>Group styling packages for parties, proms, and special occasions. Perfect for groups who want to look their best together.</p>
          </div>
        </div>
      </div>
    </div>

    {/* Call to Action */}
    <div className="about-cta">
      <div className="container">
        <h2>Experience the Difference</h2>
        <p>Book your appointment today and discover why we've been trusted by our community for over 20 years</p>
        <div className="cta-buttons">
          <Link to="/reservation" className="btn-primary">Book Appointment</Link>
          <Link to="/services" className="btn-secondary">View Services</Link>
        </div>
      </div>
    </div>
  </div>
);

export default About;
