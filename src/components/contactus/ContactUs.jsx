import React, { useState } from 'react';
import { 
  Headphones, Users, ShieldCheck, Gem, 
  MapPin, Phone, Mail, Clock, ArrowRight, 
  ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Loader2 
} from 'lucide-react';
import { useContactDetails } from '../../utils/contactDetails';
import { sendContactEmail } from '../../utils/emailjsService';
import { useJsonLd } from '../../utils/useJsonLd';
import { usePageMeta } from '../../utils/usePageMeta';
import './ContactUs.css';

const STORE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'Superlight',
  image: 'https://www.superlight.ae/Superlight-Logo-01.svg',
  '@id': '',
  url: 'https://www.superlight.ae/',
  telephone: '+971 42955679',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Superlight Electricals, Rafi Centre, Naif',
    addressLocality: 'Dubai',
    postalCode: '',
    addressCountry: 'AE'
  }
};

const renderMultiline = (text = '') =>
  text.split('\n').map((line, idx, arr) => (
    <React.Fragment key={idx}>
      {line}
      {idx < arr.length - 1 && <br />}
    </React.Fragment>
  ));

const ContactUs = () => {
  const contactDetails = useContactDetails();
  useJsonLd('store-schema', STORE_SCHEMA);

  // meta title and description
  usePageMeta(
    'Contact Super Light – Electrical Supplier in Dubai',
    'Contact Super Light in Dubai for electrical supplies, LED lighting, cables, switches and quote enquiries. Call or email our team for product support.'
  )
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (feedback.type) setFeedback({ type: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFeedback({ type: 'error', message: 'Please fill in all required fields marked with *' });
      return;
    }

    setLoading(true);
    setFeedback({ type: '', message: '' });

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim() || 'General Inquiry',
      message: formData.message.trim()
    };

    try {
      const [apiSettled, emailSettled] = await Promise.allSettled([
        fetch('/api/inquiries', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }).then(async (res) => {
          const data = await res.json();
          if (!res.ok || !data.success) {
            throw new Error(data.message || 'Failed to save inquiry.');
          }
          return data;
        }),
        sendContactEmail({
          ...payload,
          toEmail: contactDetails.email
        })
      ]);

      const apiSucceeded = apiSettled.status === 'fulfilled';
      const emailSucceeded =
        emailSettled.status === 'fulfilled' && emailSettled.value?.sent === true;
      const emailSkipped =
        emailSettled.status === 'fulfilled' && emailSettled.value?.skipped === true;

      if (!apiSucceeded) {
        console.error('Inquiry API error:', apiSettled.reason);
      }
      if (emailSettled.status === 'rejected') {
        console.error('EmailJS error:', emailSettled.reason);
      } else if (emailSkipped) {
        console.warn('EmailJS is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env.');
      }

      if (apiSucceeded || emailSucceeded) {
        const successMessage = apiSucceeded
          ? apiSettled.value.message || 'Thank you! Your message has been sent successfully. Our team will contact you shortly.'
          : 'Thank you! Your message has been sent successfully. Our team will contact you shortly.';

        setFeedback({
          type: 'success',
          message: successMessage
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        const errorMessage =
          apiSettled.reason?.message ||
          emailSettled.reason?.text ||
          emailSettled.reason?.message ||
          'Failed to send message. Please try again later.';
        setFeedback({
          type: 'error',
          message: errorMessage
        });
      }
    } catch (err) {
      console.error('Inquiry submission error:', err);
      setFeedback({
        type: 'error',
        message: 'Unable to connect to the server. Please check your internet connection and try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const brands = [
    { name: "DeWalt", src: "/logo/DeWalt_Logo.svg" },
    { name: "Ducab", src: "/logo/Ducab.png" },
    { name: "Fluke", src: "/logo/Fluke_Logo2.webp" },
    { name: "Legrand", src: "/logo/Legrand.png" },
    { name: "Schneider Electric", src: "/logo/Schneider Electric.png" },
    { name: "Belden", src: "/logo/belden.png" },
    { name: "Makita", src: "/logo/makitha.png" },
    { name: "Osram", src: "/logo/osram.png" },
    { name: "Philips", src: "/logo/philips.png" }
  ];

  return (
    <div className="contact-page">
      {/* Hero Banner */}
      <div className="contact-hero">
        <div className="contact-hero-bg">
          <img src="/Modern Superlight Showroom Exterior.png" alt="Superlight Showroom" className="hero-showroom-img" />
          <div className="hero-gradient-overlay"></div>
        </div>
        <div className="container contact-hero-inner">
          <div className="contact-hero-content">
            <span className="hero-tag">GET IN TOUCH</span>
            <h1>Contact <span>Us</span></h1>
            <p>We will answer any questions you may have about our products, services, online sales, or partnership opportunities. Our team is here to assist you.</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container contact-features">
        <div className="feature-card">
          <div className="icon-wrap"><Headphones size={24} strokeWidth={1.5} /></div>
          <div className="feature-text">
            <h2>Quick Response</h2>
            <p>We value your time and ensure prompt replies</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="icon-wrap"><Users size={24} strokeWidth={1.5} /></div>
          <div className="feature-text">
            <h2>Expert Support</h2>
            <p>Our team is ready to assist you</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="icon-wrap"><ShieldCheck size={24} strokeWidth={1.5} /></div>
          <div className="feature-text">
            <h2>Reliable Service</h2>
            <p>Trusted support for all your requirements</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="icon-wrap"><Gem size={24} strokeWidth={1.5} /></div>
          <div className="feature-text">
            <h2>Partnership Opportunities</h2>
            <p>Let's grow together</p>
          </div>
        </div>
      </div>

      {/* Main Content (Contact Details & Form) */}
      <div className="container contact-main">
        <div className="contact-details-col">
          <h2>Our <span>Contact Details</span></h2>
          <p className="section-subtitle">You can reach us through the following channels. We are always happy to assist you.</p>
          
          <div className="detail-item">
            <div className="icon-wrap"><MapPin size={24} strokeWidth={1.5} /></div>
            <div className="detail-text">
               <h3>Address</h3>
               <p>
                 {contactDetails.map_url ? (
                   <a 
                     href={contactDetails.map_url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     style={{ color: 'inherit', textDecoration: 'none' }}
                     title="View on Google Maps"
                   >
                     {renderMultiline(contactDetails.address)}
                   </a>
                 ) : (
                   renderMultiline(contactDetails.address)
                 )}
               </p>
            </div>
          </div>
          
          <div className="detail-item">
            <div className="icon-wrap"><Phone size={24} strokeWidth={1.5} /></div>
            <div className="detail-text">
               <h3>Phone</h3>
               <p>{renderMultiline(contactDetails.phone)}</p>
            </div>
          </div>

          <div className="detail-item">
            <div className="icon-wrap"><Mail size={24} strokeWidth={1.5} /></div>
            <div className="detail-text">
               <h3>Email</h3>
               <p>{contactDetails.email}</p>
            </div>
          </div>

          <div className="detail-item">
            <div className="icon-wrap"><Clock size={24} strokeWidth={1.5} /></div>
            <div className="detail-text">
               <h3>Working Hours</h3>
               <p>
                 {renderMultiline(contactDetails.working_hours)}
                 {contactDetails.working_hours_note && (
                   <>
                     <br />
                     <span style={{fontSize: '0.85rem', color: '#475569'}}>{contactDetails.working_hours_note}</span>
                   </>
                 )}
               </p>
            </div>
          </div>
        </div>

        <div className="contact-form-col">
           <h2>Send Us a <span>Message</span></h2>
           <p className="section-subtitle">Fill out the form and our team will get back to you as soon as possible.</p>
           
           <form className="contact-form" onSubmit={handleSubmit}>
             {feedback.message && (
               <div className={`contact-feedback-box ${feedback.type}`}>
                 {feedback.type === 'success' ? (
                   <CheckCircle2 size={20} className="feedback-icon" />
                 ) : (
                   <AlertCircle size={20} className="feedback-icon" />
                 )}
                 <span>{feedback.message}</span>
               </div>
             )}

             <div className="form-row">
                <div className="form-group">
                   <label htmlFor="contact-name">Your Name <span>*</span></label>
                   <input 
                     id="contact-name"
                     type="text" 
                     name="name" 
                     value={formData.name} 
                     onChange={handleChange} 
                     placeholder="Enter your name" 
                     required 
                   />
                </div>
                <div className="form-group">
                   <label htmlFor="contact-email">Your Email <span>*</span></label>
                   <input 
                     id="contact-email"
                     type="email" 
                     name="email" 
                     value={formData.email} 
                     onChange={handleChange} 
                     placeholder="Enter your email" 
                     required 
                   />
                </div>
             </div>
             
             <div className="form-row">
                <div className="form-group">
                   <label htmlFor="contact-phone">Phone Number</label>
                   <input 
                     id="contact-phone"
                     type="tel" 
                     name="phone" 
                     value={formData.phone} 
                     onChange={handleChange} 
                     placeholder="Enter your phone number" 
                   />
                </div>
                <div className="form-group">
                   <label htmlFor="contact-subject">Subject <span>*</span></label>
                   <select 
                     id="contact-subject"
                     name="subject" 
                     value={formData.subject} 
                     onChange={handleChange} 
                     required
                   >
                     <option value="" disabled>Select a subject</option>
                     <option value="General Inquiry">General Inquiry</option>
                     <option value="Sales & Quotations">Sales & Quotations</option>
                     <option value="Technical Support">Technical Support</option>
                     <option value="Partnership Opportunities">Partnership Opportunities</option>
                     <option value="Bulk Order Inquiry">Bulk Order Inquiry</option>
                   </select>
                </div>
             </div>

             <div className="form-group full-width">
                <label htmlFor="contact-message">Your Message <span>*</span></label>
                <textarea 
                  id="contact-message"
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  placeholder="Type your message here..." 
                  rows="5" 
                  required
                ></textarea>
             </div>

             <button type="submit" className="submit-btn" disabled={loading}>
               {loading ? (
                 <>
                   <Loader2 size={18} className="btn-spinner" />
                   <span>Sending Message...</span>
                 </>
               ) : (
                 <>
                   <span>Send Message</span>
                   <ArrowRight size={18} />
                 </>
               )}
             </button>
           </form>
        </div>
      </div>

      {/* Map Section */}
      <div className="contact-map-container container">
        <div className="map-wrapper">
           <iframe 
             src="https://www.google.com/maps/embed?origin=mfe&pb=!1m12!1m8!1m3!1d3607.9490367609778!2d55.3097326!3d25.2722962!3m2!1i1024!2i768!4f13.1!2m1!1sSuperlight+Electrical!6i17" 
             width="100%" 
             height="450" 
             style={{ border: 0 }} 
             allowFullScreen="" 
             loading="lazy" 
             referrerPolicy="no-referrer-when-downgrade"
             title="Superlight Electrical Location Map"
           ></iframe>
        </div>
      </div>

      {/* Brands Section */}
      <div className="container contact-brands">
         <h2>Our <span>Associated Brands</span></h2>
         <p className="brands-subtitle">We work with leading global brands to provide high-quality electrical and sanitary products.</p>
         
         <div className="brands-carousel-wrapper">
            <div className="brands-list marquee-track">
               {[...brands, ...brands].map((brand, i) => (
                 <div key={i} className="brand-logo-card">
                   <img src={brand.src} alt={brand.name} className="brand-logo-img" />
                 </div>
               ))}
            </div>
         </div>
      </div>



      {/* Immediate Assistance Banner */}
      <div className="immediate-assistance">
         <div className="container ia-content">
            <div className="ia-text">
               <h2>Need Immediate <span>Assistance?</span></h2>
               <p>Call us now or send an email — our team is always ready to support you.</p>
            </div>
            <div className="ia-buttons">
               <button className="ia-btn" onClick={() => { const p = (contactDetails.phones && contactDetails.phones[0]) || contactDetails.phone; if (p) window.location.href = `tel:${p.replace(/\s+/g, '')}`; }}><Phone size={18} /> {(contactDetails.phones && contactDetails.phones[0]) || contactDetails.phone}</button>
               <button className="ia-btn" onClick={() => { if (contactDetails.email) window.location.href = `mailto:${contactDetails.email}`; }}><Mail size={18} /> {contactDetails.email}</button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ContactUs;
