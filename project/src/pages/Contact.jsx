import React from 'react';

const Contact = () => {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with us for appointments, inquiries, or just to say hello!</p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="contact-content">
        <div className="container">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Phone</h3>
                <p>(732) 287-1234</p>
                <p>(732) 287-5678</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <h3>Email</h3>
                <p>info@soniabeautysalonnj.com</p>
                <p>appointments@soniabeautysalonnj.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Address</h3>
                <p>438 US-206 #9</p>
                <p>Hillsborough Township, NJ 08844</p>
                <p>United States</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🕒</div>
              <div>
                <h3>Business Hours</h3>
                <p><strong>Monday - Sunday:</strong> 10:00 AM - 7:00 PM</p>
                <p>Open 7 days a week for your convenience!</p>
              </div>
            </div>

            <div className="social-links">
              <h3>Follow Us</h3>
              <div className="social-icons">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  📘 Facebook
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  📷 Instagram
                </a>
                <a href="https://google.com/maps" target="_blank" rel="noopener noreferrer" className="social-icon">
                  🗺️ Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-section">
        <div className="container">
          <h2>Find Us</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-content">
                <h3>📍 Our Location</h3>
                <p>438 US-206 #9, Hillsborough Township, NJ 08844</p>
                <p>We're conveniently located on US Route 206 in Hillsborough Township</p>
                <a href="https://google.com/maps" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How do I book an appointment?</h3>
              <p>You can book an appointment by calling us, using our online booking system, or visiting us in person. We recommend booking in advance, especially for weekends and special occasions.</p>
            </div>
            <div className="faq-item">
              <h3>What is your cancellation policy?</h3>
              <p>We require 24 hours notice for cancellations. Late cancellations may be subject to a fee. Please call us as soon as possible if you need to reschedule.</p>
            </div>
            <div className="faq-item">
              <h3>Do you accept walk-ins?</h3>
              <p>Yes, we do accept walk-ins based on availability. However, we recommend booking an appointment to ensure you get the time slot you prefer.</p>
            </div>
            <div className="faq-item">
              <h3>What forms of payment do you accept?</h3>
              <p>We accept cash, credit cards, and debit cards. We also offer gift certificates that make perfect presents for your loved ones.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
