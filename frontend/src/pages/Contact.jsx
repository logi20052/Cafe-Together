import { useState } from 'react';
import { submitContact } from '../api/api.js';
import { LocationIcon } from '../components/Icons.jsx';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success'|'error', message: string }
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await submitContact(formData);
      if (response.success) {
        setSubmitStatus({ type: 'success', message: response.message });
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setSubmitStatus({ type: 'error', message: response.message || 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: error.response?.data?.message || 'Failed to send message. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const cafeAddress = '123 Coffee Street, Bandra West, Mumbai 400050';
  // Use Google Maps Embed URL without API key (uses /maps/embed/v1/place with key removed)
  // Falls back to standard maps URL if embed doesn't work
  const googleMapsEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.5!2d72.8258!3d19.0544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c97f34605c4b%3A0x5d8d1f7a7b8e7f1a!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra%20400050!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`;
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(cafeAddress)}`;

  return (
    <div className="contact-page">
      <div className="container">
        <div className="about-header">
          <h1>Contact Us</h1>
          <p>
            We'd love to hear from you! Have a question, feedback, or just want
            to say hello? Drop us a message.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Visit Our Cafe</h2>
            <div className="info-card">
              <LocationIcon size={20} />
              <div>
                <h3>Address</h3>
                <p>{cafeAddress}</p>
              </div>
            </div>
            <div className="info-card">
              <LocationIcon size={20} />
              <div>
                <h3>Email</h3>
                <p>cafetogether@gmail.com</p>
              </div>
            </div>
            <div className="info-card">
              <LocationIcon size={20} />
              <div>
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>
            <div className="info-card">
              <LocationIcon size={20} />
              <div>
                <h3>Opening Hours</h3>
                <p>Monday – Sunday: 9:00 AM – 10:00 PM</p>
              </div>
            </div>

            <div className="contact-map">
              <h3>Find Us</h3>
              <div className="map-container">
                <iframe
                  title="Cafe TogetherLocation"
                  src={googleMapsEmbedUrl}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline directions-btn"
              >
                <LocationIcon size={16} /> Get Directions
              </a>
            </div>
          </div>

          <div className="contact-form-container">
            <h2>Send a Message</h2>
            {submitStatus && (
              <div className={`alert alert-${submitStatus.type}`}>
                {submitStatus.type === 'success' ? '✓ ' : '✕ '}
                {submitStatus.message}
              </div>
            )}
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={`form-control ${errors.name ? 'error' : ''}`}
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitted}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`form-control ${errors.email ? 'error' : ''}`}
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitted}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="form-control"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isSubmitted}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className={`form-control ${errors.subject ? 'error' : ''}`}
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  disabled={isSubmitted}
                />
                {errors.subject && <span className="error-message">{errors.subject}</span>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className={`form-control ${errors.message ? 'error' : ''}`}
                  rows="5"
                  placeholder="Tell us more..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitted}
                />
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={isSubmitting || isSubmitted}
              >
                {isSubmitting ? 'Sending...' : isSubmitted ? 'Message Sent!' : 'Send Message'}
              </button>
              {isSubmitted && (
                <button
                  type="button"
                  className="btn btn-outline w-100"
                  onClick={() => setIsSubmitted(false)}
                  style={{ marginTop: '1rem' }}
                >
                  Send Another Message
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;