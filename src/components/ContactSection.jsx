import './ContactSection.css';
import { FaPhone, FaMapMarker, FaWhatsapp as FaWhatsappBrand } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding contact">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">Get in touch with us for reservations, event bookings, or any inquiries.</p>

        <div className="contact-grid">
          <div className="contact-info glass-card">
            <h3>Contact Information</h3>
            <div className="info-item">
              <FaMapMarker className="info-icon text-gold" />
              <div>
                <h4>Address</h4>
                <p>The Blue Haven<br/>(25°34'52.9"N 84°42'43.3"E)</p>
              </div>
            </div>
            <div className="info-item">
              <FaPhone className="info-icon text-gold" />
              <div>
                <h4>Phone & WhatsApp</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>
            <div className="info-item">
              <MdEmail className="info-icon text-gold" />
              <div>
                <h4>Email</h4>
                <p>reservations@thebluehaven.com</p>
              </div>
            </div>

            <div className="contact-actions">
              <p className="contact-cta-text">For all inquiries and bookings, please contact us via:</p>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="btn btn-outline whatsapp-btn">
                <FaWhatsappBrand /> Message on WhatsApp
              </a>
              <a href="mailto:reservations@thebluehaven.com" className="btn btn-primary">
                <MdEmail /> Send an Email
              </a>
              <a href="tel:+919876543210" className="btn btn-outline">
                <FaPhone /> Call Now
              </a>
            </div>
          </div>

          <div className="contact-map glass-card">
            <iframe 
              src="https://maps.google.com/maps?q=25.581361,84.712028&hl=en&z=15&output=embed" 
              width="100%" 
              height="100%" 
              style={{border: 0, minHeight: '400px', borderRadius: '8px'}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="The Blue Haven Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
