import { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import './ContactModal.css';

const InternshipModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
    whatsappNumber: '',
    interestedDomain: '',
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
            _subject: "New Internship Application",
            name: formData.name,
            email: formData.email,
            contactNumber: formData.contactNumber,
            whatsappNumber: formData.whatsappNumber,
            interestedDomain: formData.interestedDomain,
            message: formData.message,
            _captcha: "false" 
        })
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || "Failed to send application");
      }
      
      setIsSuccess(true);
      // Reset form data
      setFormData({ 
        name: '', 
        email: '', 
        contactNumber: '', 
        whatsappNumber: '', 
        interestedDomain: '', 
        message: '' 
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error sending your application. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setIsSuccess(false), 300);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content glass" onClick={e => e.stopPropagation()} style={{ maxHeight: '90vh', overflowY: 'auto' }}>
        <button className="modal-close-btn" onClick={handleClose}>
          <X size={24} />
        </button>
        
        {isSuccess ? (
          <div className="modal-success-state">
            <CheckCircle2 size={64} className="text-primary success-icon" />
            <h3>Success!</h3>
            <p>Your internship application has been submitted successfully! Our team will contact you soon.</p>
            <button className="btn btn-primary mt-4" onClick={handleClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <h2>Internship Application</h2>
            <p className="modal-subtitle">Join us to kickstart your career. Please fill out the details below.</p>
            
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
                <label htmlFor="whatsappNumber">WhatsApp Number</label>
                <input 
                  type="tel" 
                  id="whatsappNumber" 
                  name="whatsappNumber"
                  value={formData.whatsappNumber}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="interestedDomain">Interested Domain</label>
                <select 
                  id="interestedDomain" 
                  name="interestedDomain"
                  value={formData.interestedDomain}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select a domain</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Machine Learning">Machine Learning</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Web Development">Web Development</option>
                  <option value="App Development">App Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Anything you want to say?</label>
                <textarea 
                  id="message" 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us why you'd be a great fit!"
                  rows={3}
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
                    <span>Submit Application</span>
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

export default InternshipModal;
