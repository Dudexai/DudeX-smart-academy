import { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import './ContactModal.css';

const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // FormSubmit requires Accept: application/json for AJAX requests
      const response = await fetch("https://formsubmit.co/ajax/team@dudexai.com", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            contactNumber: formData.contactNumber,
            message: formData.message,
            _captcha: "false" // Optional: disable captcha for smoother UX
        })
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || "Failed to send message");
      }
      
      setIsSuccess(true);
      // Reset form data
      setFormData({ name: '', email: '', contactNumber: '', message: '' });
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error sending your message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset success state after closing
    setTimeout(() => setIsSuccess(false), 300);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content glass" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={handleClose}>
          <X size={24} />
        </button>
        
        {isSuccess ? (
          <div className="modal-success-state">
            <CheckCircle2 size={64} className="text-primary success-icon" />
            <h3>Success!</h3>
            <p>The message has been sent successfully. The team will reach you soon.</p>
            <button className="btn btn-primary mt-4" onClick={handleClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <h2>Contact Us</h2>
            <p className="modal-subtitle">We'd love to hear from you. Fill out the form below.</p>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="contactNumber">Contact Number</label>
                <input 
                  type="tel" 
                  id="contactNumber" 
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Anything you want to say?</label>
                <textarea 
                  id="message" 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows={4}
                  required 
                />
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary submit-btn w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="loading-spinner"></span>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
