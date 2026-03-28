import React, { useState, useEffect } from 'react';
import { getContact, createMessage } from '../api';
import { FaWhatsapp, FaInstagram, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

function Contact() {
  const [contact, setContact] = useState({
    whatsapp: '+91 98765 43210',
    instagram: '@piksora',
    email: 'hello@piksora.com',
    address: '123 Creative Street, Design District',
    workingHours: 'Mon - Fri: 9AM - 6PM'
  });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getContact()
      .then(res => setContact(res.data))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await createMessage(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Let's <span>Connect</span></h2>
            <p>
              Ready to transform your brand? Get in touch with us and let's create
              something extraordinary together.
            </p>
            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-method-icon">
                  <FaWhatsapp />
                </div>
                <div className="contact-method-content">
                  <h4>WhatsApp</h4>
                  <a href={`https://wa.me/${contact.whatsapp?.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                    {contact.whatsapp}
                  </a>
                </div>
              </div>
              <div className="contact-method">
                <div className="contact-method-icon">
                  <FaInstagram />
                </div>
                <div className="contact-method-content">
                  <h4>Instagram</h4>
                  <a href={`https://instagram.com/${contact.instagram?.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
                    {contact.instagram}
                  </a>
                </div>
              </div>
              <div className="contact-method">
                <div className="contact-method-icon">
                  <FaEnvelope />
                </div>
                <div className="contact-method-content">
                  <h4>Email</h4>
                  <a href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="contact-method">
                <div className="contact-method-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact-method-content">
                  <h4>Address</h4>
                  <span style={{ color: 'var(--gray-300)', fontSize: '0.95rem' }}>{contact.address}</span>
                </div>
              </div>
              <div className="contact-method">
                <div className="contact-method-icon">
                  <FaClock />
                </div>
                <div className="contact-method-content">
                  <h4>Working Hours</h4>
                  <span style={{ color: 'var(--gray-300)', fontSize: '0.95rem' }}>{contact.workingHours}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h3>Send us a Message</h3>
            {submitted && (
              <div style={{
                padding: '15px',
                borderRadius: '8px',
                marginBottom: '20px',
                background: 'rgba(40, 167, 69, 0.2)',
                border: '1px solid #28a745',
                color: '#28a745'
              }}>
                Message sent successfully! We'll get back to you soon.
              </div>
            )}
            {error && (
              <div style={{
                padding: '15px',
                borderRadius: '8px',
                marginBottom: '20px',
                background: 'rgba(220, 53, 69, 0.2)',
                border: '1px solid #dc3545',
                color: '#dc3545'
              }}>
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="How can we help?"
                  required
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
