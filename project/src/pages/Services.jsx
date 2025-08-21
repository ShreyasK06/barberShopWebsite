import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const serviceCategories = [
  {
    title: 'Hair Services',
    icon: '💇‍♀️',
    services: [
      { name: 'Kids Hair Cut', price: '$8.00 and up', desc: 'Professional haircuts for children with care and attention to detail.' },
      { name: 'Men Hair Cut', price: '$10.00 and up', desc: 'Classic and modern men\'s haircuts with styling expertise.' },
      { name: 'Women Hair Cut', price: '$18.00 and up', desc: 'Professional cuts and styling for all hair types with over 20 years of experience.' },
      { name: 'Hot Oil Treatment', price: '$25.00 and up', desc: 'Nourishing hot oil treatment for dry and damaged hair.' },
      { name: 'Deep Conditioning', price: '$25.00 and up', desc: 'Intensive conditioning treatment for hair repair and moisture.' },
      { name: 'Full Head Color', price: '$50.00 and up', desc: 'Complete hair coloring with quality products for long-lasting results.' },
      { name: 'Color Touchup', price: '$40.00 and up', desc: 'Root touch-up and color maintenance services.' },
      { name: 'Highlights (Partial)', price: '$60.00 and up', desc: 'Partial highlighting for dimension and style.' },
      { name: 'Full Head Highlights', price: '$85.00 and up', desc: 'Complete highlighting for dramatic color transformation.' },
      { name: 'Perm', price: '$80.00 and up', desc: 'Professional perming services for curly and wavy styles.' },
      { name: 'Japanese Hair Straightening/Keratin', price: '$250.00 and up', desc: 'Advanced straightening and smoothing treatments.' },
      { name: 'Blow Dry', price: '$25.00 and up', desc: 'Professional blow drying and styling services.' }
    ]
  },
  {
    title: 'Facial Services',
    icon: '🧴',
    services: [
      { name: 'Shahnaz Herbal Facial', price: '$35.00 and up', desc: 'Natural herbal facial using Shahnaz products for skin rejuvenation.' },
      { name: 'Gold Facial', price: '$45.00 and up', desc: 'Luxurious gold facial treatment for anti-aging benefits.' },
      { name: 'Acne Facial', price: '$50.00 and up', desc: 'Specialized treatment for acne-prone skin with deep cleansing.' },
      { name: 'Fruit Facial', price: '$55.00 and up', desc: 'Natural fruit-based facial for brightening and nourishment.' },
      { name: 'Galvanic Facial', price: '$60.00 and up', desc: 'Advanced electrotherapy facial for skin rejuvenation.' },
      { name: 'Chocolate Facial', price: '$75.00 and up', desc: 'Indulgent chocolate facial with antioxidant benefits.' },
      { name: 'Diamond Facial', price: '$75.00 and up', desc: 'Premium diamond facial for ultimate skin refinement.' },
      { name: 'Fresh Fruit Facial', price: '$75.00 and up', desc: 'Fresh fruit extracts for natural skin brightening.' },
      { name: 'Pearl Facial', price: '$75.00 and up', desc: 'Pearl powder facial for skin lightening and radiance.' },
      { name: 'Microdermabrasion Basic', price: '$50.00 and up', desc: 'Basic exfoliation treatment for skin renewal.' },
      { name: 'Microdermabrasion with Crystal', price: '$99.00 and up', desc: 'Advanced crystal microdermabrasion for deep exfoliation.' },
      { name: 'Microdermabrasion with Gold Leaf', price: '$125.00 and up', desc: 'Premium gold leaf microdermabrasion treatment.' },
      { name: 'Body Bleach', price: '$100.00 and up', desc: 'Full body skin lightening treatment.' },
      { name: 'Body Scrub', price: '$125.00 and up', desc: 'Exfoliating body scrub for smooth, glowing skin.' },
      { name: 'Fruit Face Bleach', price: '$20.00 and up', desc: 'Natural fruit-based face bleaching treatment.' },
      { name: 'Oxy Bleach', price: '$20.00 and up', desc: 'Oxygen-based face bleaching for skin lightening.' }
    ]
  },
  {
    title: 'Threading Services',
    icon: '🧵',
    services: [
      { name: 'Eyebrow Threading', price: '$4.00 and up', desc: 'Precise eyebrow threading to your complete satisfaction.' },
      { name: 'Upper Lip Threading', price: '$3.00 and up', desc: 'Gentle upper lip hair removal by threading.' },
      { name: 'Chin Threading', price: '$5.00 and up', desc: 'Chin area hair removal by threading.' },
      { name: 'Forehead Threading', price: '$5.00 and up', desc: 'Forehead area threading for clean look.' },
      { name: 'Sides Threading', price: '$6.00 and up', desc: 'Sideburn area threading for facial hair removal.' },
      { name: 'Men\'s Eyebrows', price: '$6.00 and up', desc: 'Specialized eyebrow threading for men.' },
      { name: 'Full Face Threading', price: '$20.00 and up', desc: 'Complete facial hair threading available.' }
    ]
  },
  {
    title: 'Waxing Services',
    icon: '🕯️',
    services: [
      { name: 'Eyebrow Waxing', price: '$4.00 and up', desc: 'Precise eyebrow shaping and hair removal with allergy-free products.' },
      { name: 'Full Face Waxing', price: '$20.00 and up', desc: 'Complete facial hair removal including cheeks and chin.' },
      { name: 'Full Arm Waxing', price: '$18.00 and up', desc: 'Complete arm hair removal for smooth skin.' },
      { name: 'Half Arm Waxing', price: '$14.00 and up', desc: 'Partial arm waxing from elbow to wrist.' },
      { name: 'Under Arm Waxing', price: '$8.00 and up', desc: 'Underarm hair removal for smooth skin.' },
      { name: 'Full Legs Waxing', price: '$25.00 and up', desc: 'Complete leg hair removal for smooth legs.' },
      { name: 'Half Legs Waxing', price: '$18.00 and up', desc: 'Partial leg waxing from knee to ankle.' },
      { name: 'Stomach Waxing', price: '$15.00 and up', desc: 'Stomach area hair removal.' },
      { name: 'Back Waxing', price: '$15.00 and up', desc: 'Back area hair removal for men and women.' },
      { name: 'Bikini Line Waxing', price: '$10.00 and up', desc: 'Bikini area hair removal with soothing lotion applied.' },
      { name: 'Brazilian Waxing', price: '$35.00 and up', desc: 'Complete bikini area waxing with allergy-free products.' }
    ]
  },
  {
    title: 'Special Services',
    icon: '✨',
    services: [
      { name: 'Henna Tattoos', price: '$25.00 and up', desc: 'Temporary henna designs and tattoos that can be designed and applied to your specifications.' },
      { name: 'Henna for Hair', price: '$25.00 and up', desc: 'Natural henna hair coloring and conditioning treatment.' }
    ]
  }
];

const Services = () => {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTopButton(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
  <div className="services-page">
    {/* Hero Section */}
    <div className="services-hero">
      <div className="container">
        <h1>Our Services</h1>
        <p>Comprehensive beauty services with over 20 years of experience. We use quality products that guarantee long-lasting results.</p>
      </div>
    </div>

    {/* Shortcuts to Categories */}
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div className="services-shortcuts">
        {serviceCategories.map((category, index) => (
          <a key={`shortcut-${index}`} href={`#cat-${index}`} className="shortcut-chip">
            <span className="chip-icon" aria-hidden="true">{category.icon}</span>
            <span className="chip-text">{category.title}</span>
          </a>
        ))}
      </div>
    </div>

    {/* Service Categories */}
    <div className="services-container">
      <div className="container">
        {serviceCategories.map((category, index) => (
          <div key={index} className="service-category" id={`cat-${index}`}>
            <div className="category-header">
              <div className="category-icon">{category.icon}</div>
              <h2>{category.title}</h2>
            </div>
            <div className="services-grid">
              {category.services.map((service, serviceIndex) => (
                <div key={serviceIndex} className="service-item">
                  <div className="service-header">
                    <h3>{service.name}</h3>
                    <span className="service-price">{service.price}</span>
                  </div>
                  <p>{service.desc}</p>
                  <div>
                    <Link
                      to="/reservation"
                      className="btn-book"
                      state={{ preselectedService: service.name }}
                    >
                      Book
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Special Offers */}
    <div className="services-offers">
      <div className="container">
        <h2>Special Offers & Packages</h2>
        <div className="offers-grid">
          <div className="offer-card">
            <h3>New Client Special</h3>
            <p>20% off your first service</p>
            <Link to="/reservation" className="btn-primary">Book Now</Link>
          </div>
          <div className="offer-card">
            <h3>Winter Specials</h3>
            <p>Special deals on facials and hair treatments</p>
            <Link to="/reservation" className="btn-primary">Book Now</Link>
          </div>
          <div className="offer-card">
            <h3>Bridal Package</h3>
            <p>Complete beauty package for your special day</p>
            <Link to="/reservation" className="btn-primary">Book Now</Link>
          </div>
        </div>
      </div>
    </div>

    {/* Call to Action */}
    <div className="services-cta">
      <div className="container">
        <h2>Ready to Book Your Service?</h2>
        <p>Contact us for detailed pricing and to schedule your appointment</p>
        <div className="cta-buttons">
          <Link to="/reservation" className="btn-primary">Book Appointment</Link>
          <Link to="/contact" className="btn-secondary">Contact Us</Link>
        </div>
      </div>
    </div>
    {/* Back to Top Button */}
    <button
      type="button"
      aria-label="Back to top"
      className={`back-to-top ${showTopButton ? 'visible' : ''}`}
      onClick={scrollToTop}
    >
      Go to top
    </button>
  </div>
  );
};

export default Services;
