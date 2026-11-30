import React, { useState } from 'react';
import { useContact } from '../../hooks/useContact';
import { FaPaperPlane, FaSpinner, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const { sendMessage, loading, status, error } = useContact();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await sendMessage({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: `Portfolio Contact from ${formData.name}`,
      message: formData.message,
    });

    if (success) {
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
  };

  return (
    <form className="contact-form-container" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="contact-name" className="form-label">Name *</label>
        <input
          id="contact-name"
          type="text"
          className="form-input"
          placeholder="Enter your name "
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-email" className="form-label">Email *</label>
        <input
          id="contact-email"
          type="email"
          className="form-input"
          placeholder="your.email@example.com"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-phone" className="form-label">Phone (Optional)</label>
        <input
          id="contact-phone"
          type="tel"
          className="form-input"
          placeholder="+91 xxxxxxxxxx"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-message" className="form-label">Message *</label>
        <textarea
          id="contact-message"
          rows="5"
          className="form-textarea"
          placeholder="Write your message here..."
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        ></textarea>
      </div>

      <button
        type="submit"
        className="contact-submit-btn"
        disabled={loading}
      >
        <span className="liquid-btn-wave" aria-hidden="true" />
        <span className="liquid-btn-content">
          {loading ? (
            <>
              <FaSpinner className="animate-spin text-lg" /> Sending...
            </>
          ) : (
            <>
              <FaPaperPlane /> Send Message
            </>
          )}
        </span>
      </button>

      {status && (
        <div className="form-status-alert success" role="status">
          <FaCheckCircle /> <span>{status}</span>
        </div>
      )}

      {error && (
        <div className="form-status-alert error" role="alert">
          <FaExclamationCircle /> <span>{error}</span>
        </div>
      )}
    </form>
  );
};

export default ContactForm;
