import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const Reservation = () => {
  const [form, setForm] = useState({ 
    name: '', 
    email: '',
    phone: '',
    date: '', 
    time: '', 
    service: '',
    stylist: '',
    notes: ''
  });
  const [message, setMessage] = useState('');
  const location = useLocation();

  const serviceOptions = [
    { category: 'Hair Services', services: [
      'Kids Hair Cut',
      'Men Hair Cut',
      'Women Hair Cut',
      'Hot Oil Treatment',
      'Deep Conditioning',
      'Full Head Color',
      'Color Touchup',
      'Highlights (Partial)',
      'Full Head Highlights',
      'Perm',
      'Japanese Hair Straightening/Keratin',
      'Blow Dry'
    ]},
    { category: 'Facial Services', services: [
      'Shahnaz Herbal Facial',
      'Gold Facial',
      'Acne Facial',
      'Fruit Facial',
      'Galvanic Facial',
      'Chocolate Facial',
      'Diamond Facial',
      'Fresh Fruit Facial',
      'Pearl Facial',
      'Microdermabrasion Basic',
      'Microdermabrasion with Crystal',
      'Microdermabrasion with Gold Leaf',
      'Body Bleach',
      'Body Scrub',
      'Fruit Face Bleach',
      'Oxy Bleach'
    ]},
    { category: 'Threading Services', services: [
      'Eyebrow Threading',
      'Upper Lip Threading',
      'Chin Threading',
      'Forehead Threading',
      'Sides Threading',
      'Men\'s Eyebrows',
      'Full Face Threading'
    ]},
    { category: 'Waxing Services', services: [
      'Eyebrow Waxing',
      'Full Face Waxing',
      'Full Arm Waxing',
      'Half Arm Waxing',
      'Under Arm Waxing',
      'Full Legs Waxing',
      'Half Legs Waxing',
      'Stomach Waxing',
      'Back Waxing',
      'Bikini Line Waxing',
      'Brazilian Waxing'
    ]},
    { category: 'Special Services', services: [
      'Henna Tattoos',
      'Henna for Hair'
    ]}
  ];

  const timeSlots = [
    '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
    '6:00 PM', '6:30 PM'
  ];

  const stylists = [
    'Any Stylist',
    'Sonia (Owner)',
    'Maria',
    'Jennifer',
    'Sarah'
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const state = location && location.state;
    if (state && state.preselectedService) {
      setForm(prev => ({ ...prev, service: state.preselectedService }));
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    // Basic validation
    if (!form.name || !form.email || !form.date || !form.time || !form.service) {
      setMessage('Please fill in all required fields.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Reservation submitted successfully! We will confirm your appointment shortly.');
        setForm({ 
          name: '', 
          email: '',
          phone: '',
          date: '', 
          time: '', 
          service: '',
          stylist: '',
          notes: ''
        });
      } else {
        setMessage(data.error || 'Error submitting reservation.');
      }
    } catch {
      setMessage('Server error. Please try again later or call us directly.');
    }
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="reservation-page">
      {/* Hero Section */}
      <div className="reservation-hero">
        <div className="container">
          <h1>Book Your Appointment</h1>
          <p>Schedule your beauty service with our experienced professionals</p>
        </div>
      </div>

      {/* Booking Form */}
      <div className="reservation-content">
        <div className="container">
          <div className="booking-grid">
            <div className="booking-form-container">
              <h2>Make a Reservation</h2>
              <form onSubmit={handleSubmit} className="reservation-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input 
                      name="name" 
                      value={form.name} 
                      onChange={handleChange} 
                      placeholder="Enter your full name" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input 
                      name="email" 
                      type="email"
                      value={form.email} 
                      onChange={handleChange} 
                      placeholder="Enter your email" 
                      required 
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                      name="phone" 
                      type="tel"
                      value={form.phone} 
                      onChange={handleChange} 
                      placeholder="Enter your phone number" 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="stylist">Preferred Stylist</label>
                    <select name="stylist" value={form.stylist} onChange={handleChange}>
                      {stylists.map((stylist, index) => (
                        <option key={index} value={stylist}>{stylist}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date">Preferred Date *</label>
                    <input 
                      name="date" 
                      type="date" 
                      value={form.date} 
                      onChange={handleChange} 
                      min={today}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="time">Preferred Time *</label>
                    <select name="time" value={form.time} onChange={handleChange} required>
                      <option value="">Select a time</option>
                      {timeSlots.map((time, index) => (
                        <option key={index} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service *</label>
                  <select name="service" value={form.service} onChange={handleChange} required>
                    <option value="">Select a service</option>
                    {serviceOptions.map((category, categoryIndex) => (
                      <optgroup key={categoryIndex} label={category.category}>
                        {category.services.map((service, serviceIndex) => (
                          <option key={serviceIndex} value={service}>{service}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Special Requests or Notes</label>
                  <textarea 
                    name="notes" 
                    value={form.notes} 
                    onChange={handleChange} 
                    placeholder="Any special requests, allergies, or additional information..."
                    rows="4"
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary">Book Appointment</button>
              </form>
              
              {message && (
                <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                  {message}
                </div>
              )}
            </div>

            <div className="booking-info">
              <h2>Booking Information</h2>
              
              <div className="info-section">
                <h3>📅 Business Hours</h3>
                <ul>
                  <li><strong>Monday - Sunday:</strong> 10:00 AM - 7:00 PM</li>
                  <li><strong>Open 7 days a week!</strong></li>
                </ul>
              </div>

              <div className="info-section">
                <h3>📞 Need Help?</h3>
                <p>Call us directly for immediate assistance:</p>
                <p><strong>(732) 287-1234</strong></p>
                <p><strong>(732) 287-5678</strong></p>
              </div>

              <div className="info-section">
                <h3>💡 Booking Tips</h3>
                <ul>
                  <li>Book at least 24 hours in advance</li>
                  <li>Weekends fill up quickly - book early!</li>
                  <li>For bridal packages, book 2-3 weeks ahead</li>
                  <li>Arrive 10 minutes before your appointment</li>
                </ul>
              </div>

              <div className="info-section">
                <h3>🎁 Special Offers</h3>
                <ul>
                  <li>20% off for first-time clients</li>
                  <li>Winter specials on facials</li>
                  <li>Bridal package discounts</li>
                  <li>Referral rewards program</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
