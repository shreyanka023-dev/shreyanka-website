import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Send, 
  Copy, 
  Check, 
  MessageSquare, 
  Sparkles, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { contactData } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      errors.message = 'Please provide a message.';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long.';
    }
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate brief asynchronous submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      // Reset success state after 7 seconds
      setTimeout(() => setFormSubmitted(false), 7000);
    }, 600);
  };

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section id="contact" className="section-padding contact-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Mail size={14} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">
            {contactData.heading}
          </h2>
          <p className="section-subtitle">
            {contactData.subheading}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="contact-grid">
          {/* Left Column: Direct Contact Information */}
          <div className="contact-info-panel glass-card">
            <h3 className="panel-title">Direct Contact Information</h3>
            <p className="panel-description">
              Feel free to reach out directly via email or phone for collaborative project discussions or student inquiries.
            </p>

            <div className="contact-channels">
              {/* Email Channel */}
              <div className="channel-item glass-card">
                <div className="channel-icon-box bg-cyan">
                  <Mail size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Email Address</span>
                  <a href={`mailto:${contactData.email}`} className="channel-value">
                    {contactData.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-action-btn"
                  onClick={() => handleCopy(contactData.email, 'email')}
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <Check size={16} className="text-emerald" />
                  ) : (
                    <Copy size={16} />
                  )}
                  <span className="tooltip">{copiedField === 'email' ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              {/* Phone Channel */}
              <div className="channel-item glass-card">
                <div className="channel-icon-box bg-purple">
                  <Phone size={22} />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Phone Number</span>
                  <a href={`tel:${contactData.phone}`} className="channel-value">
                    {contactData.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-action-btn"
                  onClick={() => handleCopy(contactData.phone, 'phone')}
                  title="Copy phone to clipboard"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <Check size={16} className="text-emerald" />
                  ) : (
                    <Copy size={16} />
                  )}
                  <span className="tooltip">{copiedField === 'phone' ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Availability Notice */}
            <div className="availability-card">
              <div className="status-ping-wrapper">
                <span className="status-dot-sm" />
              </div>
              <p className="availability-text">
                {contactData.statusNote}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="contact-form-panel glass-card">
            <h3 className="panel-title">Send a Direct Message</h3>

            {formSubmitted ? (
              <div className="form-success-banner">
                <CheckCircle2 size={36} className="success-icon" />
                <h4 className="success-title">Message Sent Successfully!</h4>
                <p className="success-text">
                  Thank you for reaching out. Your message has been prepared and received on the client interface.
                </p>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => setFormSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact-form">
                <div className="form-row">
                  {/* Name Input */}
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name <span className="req-star">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Alex Smith"
                      className={`form-input ${formErrors.name ? 'input-error' : ''}`}
                      disabled={isSubmitting}
                      required
                    />
                    {formErrors.name && (
                      <span className="error-message">
                        <AlertCircle size={13} />
                        <span>{formErrors.name}</span>
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      Your Email <span className="req-star">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. alex@example.com"
                      className={`form-input ${formErrors.email ? 'input-error' : ''}`}
                      disabled={isSubmitting}
                      required
                    />
                    {formErrors.email && (
                      <span className="error-message">
                        <AlertCircle size={13} />
                        <span>{formErrors.email}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div className="form-group">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject <span className="optional-label">(Optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Project inquiry / AI collaboration"
                    className="form-input"
                    disabled={isSubmitting}
                  />
                </div>

                {/* Message Input */}
                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    Message <span className="req-star">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Hello Shreyanka, I would like to connect regarding..."
                    className={`form-input form-textarea ${formErrors.message ? 'input-error' : ''}`}
                    disabled={isSubmitting}
                    required
                  />
                  {formErrors.message && (
                    <span className="error-message">
                      <AlertCircle size={13} />
                      <span>{formErrors.message}</span>
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn-primary form-submit-btn"
                  disabled={isSubmitting}
                >
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
