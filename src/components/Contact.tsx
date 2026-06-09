import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, CheckCircle, ChevronDown, Send, MessageSquare } from 'lucide-react';
import { Inquiry } from '../types';

interface ContactProps {
  prefilledService: string;
  onClearPrefilledService: () => void;
}

export default function Contact({ prefilledService, onClearPrefilledService }: ContactProps) {
  // Controlled fields state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');

  // Validation feedback state
  const [errors, setErrors] = useState<Partial<Record<keyof Inquiry, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<Inquiry | null>(null);

  // Sync pre-selected service triggers (when choosing Learn More -> Book Consult)
  useEffect(() => {
    if (prefilledService) {
      setService(prefilledService);
    }
  }, [prefilledService]);

  const validate = (): boolean => {
    const tempErrors: Partial<Record<keyof Inquiry, string>> = {};
    let isValid = true;

    // Name checking
    if (!name.trim()) {
      tempErrors.name = 'Full Name is required.';
      isValid = false;
    } else if (name.trim().length < 3) {
      tempErrors.name = 'Name must be at least 3 characters.';
      isValid = false;
    }

    // Indian phone layout check (10 digits, optional country code)
    const phoneClean = phone.replace(/[^\d]/g, '');
    if (!phone.trim()) {
      tempErrors.phone = 'Contact Phone Number is required.';
      isValid = false;
    } else if (phoneClean.length < 10) {
      tempErrors.phone = 'Please specify a valid 10-digit mobile number.';
      isValid = false;
    }

    // Email address formatting check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = 'Email Address is required.';
      isValid = false;
    } else if (!emailRegex.test(email)) {
      tempErrors.email = 'Please specify a valid email syntax.';
      isValid = false;
    }

    // Service index checking
    if (!service) {
      tempErrors.service = 'Please select an architectural track.';
      isValid = false;
    }

    // Message check
    if (!message.trim()) {
      tempErrors.message = 'Please share some details about your home layout.';
      isValid = false;
    } else if (message.trim().length < 10) {
      tempErrors.message = 'Please share more notes (at least 10 characters).';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitting(true);
      const newInquiry: Inquiry = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        service,
        message: message.trim(),
        date: new Date().toISOString()
      };

      // Mock submitting server sequence
      setTimeout(() => {
        // Save to LocalStorage for offline-persistence demonstrator (durable client data)
        try {
          const currentInquiriesString = localStorage.getItem('dream_interiors_inquiries');
          const currentInquiriesList = currentInquiriesString ? JSON.parse(currentInquiriesString) : [];
          currentInquiriesList.push(newInquiry);
          localStorage.setItem('dream_interiors_inquiries', JSON.stringify(currentInquiriesList));
        } catch (err) {
          console.error('Storage parsing error: ', err);
        }

        setSubmittedData(newInquiry);
        setIsSubmitted(true);
        setSubmitting(false);

        // Reset fields
        setName('');
        setPhone('');
        setEmail('');
        setService('');
        setMessage('');
        setErrors({});
        onClearPrefilledService();
      }, 900);
    }
  };

  const servicesList = [
    'Modular Kitchen Design',
    'Wardrobe Design',
    'False Ceiling Design',
    'Bespoke Furniture Works',
    'Bespoke Plumbing Works',
    'Luxury Painting Services',
    'Home Renovation Works',
    'Complete Home Interior Solutions',
    'Other General Consultations'
  ];

  return (
    <section className="py-20 bg-neutral-50" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Grid */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-gold uppercase tracking-widest text-xs font-semibold block font-mono">
            GET FREE ARCHITECTURAL ADVICE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal tracking-tight">
            Contact My Dream Interiors
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto rounded-full"></div>
          <p className="text-neutral-500 text-sm md:text-base">
            Reach out to our main design studio in Balanagar or fill our inquiry sheet below. Let us coordinate a free material walk and initial design consultation.
          </p>
        </div>

        {/* Master layout panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-mesh">
          
          {/* Coordinates and Google Maps column (Cols 1 to 5) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between" id="contact-coordinates">
            
            <div className="bg-white p-6 md:p-8 rounded-lg border border-neutral-150 shadow-sm space-y-6 flex-1">
              <h3 className="font-serif text-xl font-bold text-charcoal border-b pb-3 border-neutral-100">
                Design Studio
              </h3>

              {/* Coordinates */}
              <div className="space-y-5 text-sm mr-2 text-neutral-600">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="text-gold mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-charcoal text-xs uppercase tracking-wider block mb-0.5">Corporate Studio ADDRESS</h4>
                    <p>Road No. 3, Shobana Colony, Balanagar, Hyderabad - 500042</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="text-gold mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-charcoal text-xs uppercase tracking-wider block mb-0.5">CUSTOMER SERVICE</h4>
                    <a href="tel:+919989412422" className="hover:text-gold hover:underline font-semibold text-charcoal">
                      +91 9989412422
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="text-gold mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-charcoal text-xs uppercase tracking-wider block mb-0.5">EMAIL CORRESPONDENCE</h4>
                    <a href="mailto:info@mydreaminteriors.com" className="hover:text-gold hover:underline font-semibold text-charcoal">
                      info@mydreaminteriors.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Instant Connect Row */}
              <div className="pt-4 border-t border-neutral-100 flex flex-wrap gap-2">
                <a
                  href="https://wa.me/919989412422?text=Hi%252520My%252520Dream%252520Interiors,%252520I%252520require%252520instant%252520consultation."
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 border border-emerald-500 hover:bg-emerald-50 text-emerald-600 rounded text-xs font-bold transition-colors cursor-pointer"
                  id="contact-wa-btn"
                >
                  <MessageSquare size={14} className="stroke-[2.5]" />
                  <span>Send WhatsApp</span>
                </a>
                <a
                  href="tel:+919989412422"
                  className="flex items-center space-x-2 px-4 py-2 bg-neutral-900 border border-neutral-800 hover:bg-black text-gold rounded text-xs font-bold transition-all cursor-pointer"
                  id="contact-call-btn"
                >
                  <Phone size={14} />
                  <span>Direct Call</span>
                </a>
              </div>
            </div>

            {/* Google map iframe wrapper with premium gold highlight framing */}
            <div className="relative rounded-lg overflow-hidden border border-neutral-200 shadow h-64 lg:h-72" id="contact-map">
              <iframe
                title="My Dream Interiors location in Balanagar Hyderabad"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.352467140889!2d78.441995!3d17.4667237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90fed287cf89%3A0xe54e60742fffa58a!2sShobana%20Colony%2C%20Balanagar%2C%20Hyderabad%2C%20Telangana%20500042!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-2 left-2 px-2.5 py-1 bg-black/75 rounded border border-gold/40 text-[10px] font-bold text-gold uppercase tracking-wider">
                📍 STUDIO LOCATOR
              </div>
            </div>

          </div>

          {/* Form container column (Cols 6 to 12) */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-neutral-150 p-6 md:p-8 shadow-sm flex flex-col justify-between" id="contact-form-box">
            
            {/* Success screen overlay inside card */}
            {isSubmitted && submittedData ? (
              <div className="py-8 text-center space-y-6 flex flex-col items-center justify-center h-full" id="contact-success-frame">
                <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <CheckCircle size={36} className="stroke-[2.5]" />
                </div>
                
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">
                  Inquiry Registered Successfully!
                </h3>
                <p className="text-neutral-500 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{submittedData.name}</strong>. Our lead designer is reviewing your request regarding <strong>{submittedData.service}</strong>. We will reach back to your hand-phone <strong>{submittedData.phone}</strong> shortly.
                </p>

                {/* Instant action block */}
                <div className="p-5 bg-gold-soft border border-gold/25 rounded-lg max-w-md w-full text-left space-y-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gold-dark block font-mono">
                    PRO TRICK - FAST TRACK REVIEW
                  </span>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Send a direct copy of your inquiry data to our executive WhatsApp portal to skip standard lines and schedule consultations instantly.
                  </p>
                  
                  <a
                    href={`https://wa.me/919989412422?text=Hi%252520My%252520Dream%252520Interiors,%252520I%252520just%252520filed%252520an%252520inquiry%252520online!%252520Name:%252520*${encodeURIComponent(submittedData.name)}*%252520|%252520Mobile:%252520*${encodeURIComponent(submittedData.phone)}*%25252520|%252520Service:%252520*${encodeURIComponent(submittedData.service)}*`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-neutral-900 rounded-full font-bold text-xs uppercase"
                    id="success-whatsapp-nudge"
                  >
                    <MessageSquare size={14} className="stroke-[2.5]" />
                    <span>Nudge executive on Whatsapp</span>
                  </a>
                </div>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setSubmittedData(null);
                  }}
                  className="text-xs text-neutral-400 hover:text-gold uppercase tracking-widest font-bold underline cursor-pointer"
                  id="success-back-form"
                >
                  File another response
                </button>
              </div>
            ) : (
              /* Regular controlled form HTML input */
              <form onSubmit={handleSubmit} className="space-y-5" id="inquiry-form" noValidate>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-bold text-charcoal">
                    Request a Free Quote
                  </h3>
                  <p className="text-xs text-neutral-400 leading-normal">
                    Submit your detail parameters and we will schedule an on-site design inspection complete with physical finish catalogs.
                  </p>
                </div>

                {/* Name */}
                <div className="space-y-1.5" id="form-field-name">
                  <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest block">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter Your Full Name"
                    className={`w-full px-4 py-3 bg-neutral-50 border focus:bg-white rounded text-sm transition-all focus:outline-none focus:ring-1 ${
                      errors.name ? 'border-red-500 focus:ring-red-500' : 'border-neutral-200 focus:border-gold focus:ring-gold'
                    }`}
                  />
                  {errors.name && <span className="text-[10px] text-red-500 font-medium block">{errors.name}</span>}
                </div>

                {/* Handphone and Email in grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="space-y-1.5" id="form-field-phone">
                    <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest block">WhatsApp Mobile</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9989412422"
                      className={`w-full px-4 py-3 bg-neutral-50 border focus:bg-white rounded text-sm transition-all focus:outline-none focus:ring-1 ${
                        errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-neutral-200 focus:border-gold focus:ring-gold'
                      }`}
                    />
                    {errors.phone && <span className="text-[10px] text-red-500 font-medium block">{errors.phone}</span>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5" id="form-field-email">
                    <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest block">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. client@example.com"
                      className={`w-full px-4 py-3 bg-neutral-50 border focus:bg-white rounded text-sm transition-all focus:outline-none focus:ring-1 ${
                        errors.email ? 'border-red-500 focus:ring-red-500' : 'border-neutral-200 focus:border-gold focus:ring-gold'
                      }`}
                    />
                    {errors.email && <span className="text-[10px] text-red-500 font-medium block">{errors.email}</span>}
                  </div>
                </div>

                {/* Select Service Track */}
                <div className="space-y-1.5" id="form-field-service">
                  <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest block">Desired Service</label>
                  <div className="relative">
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={`w-full appearance-none px-4 py-3 bg-neutral-50 border focus:bg-white rounded text-sm transition-all focus:outline-none focus:ring-1 cursor-pointer pr-10 ${
                        errors.service ? 'border-red-500 focus:ring-red-500' : 'border-neutral-200 focus:border-gold focus:ring-gold'
                      }`}
                    >
                      <option value="">Select Service Specialty Track...</option>
                      {servicesList.map((srv, i) => (
                        <option key={i} value={srv}>{srv}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-neutral-400">
                      <ChevronDown size={16} />
                    </div>
                  </div>
                  {errors.service && <span className="text-[10px] text-red-500 font-medium block">{errors.service}</span>}
                </div>

                {/* Message notes */}
                <div className="space-y-1.5" id="form-field-message">
                  <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest block">Requirement Details</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your design goals (e.g. 3BHK flat modular kitchen layout, sliding wardrobes works, false ceiling requirements and budget boundaries)..."
                    className={`w-full px-4 py-3 bg-neutral-50 border focus:bg-white rounded text-sm transition-all focus:outline-none focus:ring-1 resize-none ${
                      errors.message ? 'border-red-500 focus:ring-red-500' : 'border-neutral-200 focus:border-gold focus:ring-gold'
                    }`}
                  />
                  {errors.message && <span className="text-[10px] text-red-500 font-medium block">{errors.message}</span>}
                </div>

                {/* Privacy Terms Consent note */}
                <p className="text-[10px] text-neutral-400 leading-snug">
                  *By submitting this form details, you authorize My Dream Interiors and field coordinators to contact your hand-phone on Call or WhatsApp regarding custom layouts, estimates, and catalogs.
                </p>

                {/* Submit button with visual states */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-gold hover:bg-gold-hover disabled:bg-gold-hover/50 text-neutral-950 font-bold rounded flex items-center justify-center space-x-2.5 uppercase tracking-wider text-sm transition-all shadow-md shadow-gold/25 cursor-pointer"
                  id="inquiry-submit-btn"
                >
                  <Send size={15} />
                  <span>{submitting ? 'Transmitting details...' : 'Submit Inquiry Request'}</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
