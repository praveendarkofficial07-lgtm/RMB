import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, AlertTriangle } from 'lucide-react';
import { business } from '../data/business';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Home Interior',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate frontend submission success state
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'Home Interior',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Business Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-brand-accent mb-4 block">
                GET IN TOUCH
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal leading-tight mb-8">
                Let's Discuss Your Space.
              </h2>
              <p className="text-sm md:text-base text-brand-charcoal/70 font-light leading-relaxed mb-12">
                Have an interior or window project in Chennai? Reach out to schedule measurements or request a detailed estimate.
              </p>
            </div>

            {/* Address and Info Cards */}
            <div className="space-y-8 border-t border-brand-beige pt-8">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="text-brand-accent mt-1">
                  <MapPin size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-charcoal uppercase tracking-wider mb-1">
                    OFFICE ADDRESS
                  </h4>
                  <p className="text-xs md:text-sm text-brand-charcoal/80 font-light leading-relaxed">
                    {business.address}
                  </p>
                </div>
              </div>

              {/* Contact numbers */}
              <div className="flex items-start gap-4">
                <div className="text-brand-accent mt-1">
                  <Phone size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-charcoal uppercase tracking-wider mb-1">
                    TELEPHONE
                  </h4>
                  <p className="text-xs md:text-sm text-brand-charcoal/80 font-light">
                    {business.phone ? business.phone : "Number pending configuration"}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="text-brand-accent mt-1">
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-charcoal uppercase tracking-wider mb-1">
                    EMAIL ENQUIRIES
                  </h4>
                  <p className="text-xs md:text-sm text-brand-charcoal/80 font-light">
                    {business.email ? business.email : "Email pending configuration"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form Panel */}
          <div className="lg:col-span-7">
            <div className="bg-brand-secondary/30 border border-brand-beige p-8 md:p-10 shadow-sm relative min-h-[450px] flex flex-col justify-center">
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-brand-charcoal/70 font-semibold mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full bg-white border px-4 py-3 text-sm focus:outline-none transition-colors duration-300 ${
                        errors.name ? 'border-red-400 focus:border-red-400' : 'border-brand-beige focus:border-brand-accent'
                      }`}
                      placeholder="Your Name"
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertTriangle size={10} /> {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Phone & Email Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-[10px] uppercase tracking-widest text-brand-charcoal/70 font-semibold mb-2">
                        Phone Number *
                      </label>
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full bg-white border px-4 py-3 text-sm focus:outline-none transition-colors duration-300 ${
                          errors.phone ? 'border-red-400 focus:border-red-400' : 'border-brand-beige focus:border-brand-accent'
                        }`}
                        placeholder="e.g. +91 98765 43210"
                      />
                      {errors.phone && (
                        <span className="text-[10px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertTriangle size={10} /> {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-brand-charcoal/70 font-semibold mb-2">
                        Email Address
                      </label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full bg-white border px-4 py-3 text-sm focus:outline-none transition-colors duration-300 ${
                          errors.email ? 'border-red-400 focus:border-red-400' : 'border-brand-beige focus:border-brand-accent'
                        }`}
                        placeholder="email@example.com (Optional)"
                      />
                      {errors.email && (
                        <span className="text-[10px] text-red-500 mt-1 flex items-center gap-1">
                          <AlertTriangle size={10} /> {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label htmlFor="service" className="block text-[10px] uppercase tracking-widest text-brand-charcoal/70 font-semibold mb-2">
                      Service Required
                    </label>
                    <select 
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-white border border-brand-beige px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors duration-300"
                    >
                      <option value="Home Interior">Home Interior</option>
                      <option value="Window / Frame Work">Window / Frame Work</option>
                      <option value="Custom Interior Work">Custom Interior Work</option>
                      <option value="Other">Other / Finishing</option>
                    </select>
                  </div>

                  {/* Message Input */}
                  <div>
                    <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-brand-charcoal/70 font-semibold mb-2">
                      Project Requirements *
                    </label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full bg-white border px-4 py-3 text-sm focus:outline-none transition-colors duration-300 ${
                        errors.message ? 'border-red-400 focus:border-red-400' : 'border-brand-beige focus:border-brand-accent'
                      }`}
                      placeholder="Describe what your space needs..."
                    />
                    {errors.message && (
                      <span className="text-[10px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertTriangle size={10} /> {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      className="w-full bg-brand-charcoal hover:bg-brand-accent text-white text-xs font-semibold uppercase tracking-widest py-4 transition-all duration-300 shadow-md"
                    >
                      Request a Consultation
                    </button>
                  </div>
                </form>
              ) : (
                /* Success Presentation Mode */
                <div className="text-center py-8 reveal-fade-up">
                  <div className="w-16 h-16 flex items-center justify-center bg-white text-brand-accent border border-brand-beige rounded-full mx-auto mb-6 shadow-sm">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-serif text-2xl font-light text-brand-charcoal mb-3">
                    Thank You, {formData.name}.
                  </h3>
                  <p className="text-sm text-brand-charcoal/75 font-light leading-relaxed max-w-md mx-auto mb-8">
                    Your enquiry for <strong>{formData.service}</strong> has been simulated successfully. We've prepared this interface to connect to a real backend / email API later.
                  </p>
                  <button
                    onClick={handleReset}
                    className="border border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white px-8 py-3 text-xs font-semibold uppercase tracking-widest transition-all duration-300"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
