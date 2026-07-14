/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertTriangle, MessageSquare } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessName: '',
    service: '',
    websiteUrl: '',
    message: '',
    consent: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const servicesList = [
    { label: 'Select Service Needed...', value: '' },
    { label: 'SEO - Search Engine Optimization', value: 'SEO' },
    { label: 'Local SEO Services', value: 'Local SEO' },
    { label: 'Google Ads Management', value: 'Google Ads Management' },
    { label: 'Social Media Marketing', value: 'Social Media Marketing' },
    { label: 'Website Design', value: 'Website Design' },
    { label: 'Lead Generation', value: 'Lead Generation' },
    { label: 'Website Development', value: 'Website Development' },
    { label: 'Other Digital Services', value: 'Other' }
  ];

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required.';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone Number is required.';
    } else if (!/^\+?[\d\s-]{7,15}$/.test(formData.phone)) {
      tempErrors.phone = 'Please enter a valid phone number (e.g., +923009691432).';
    }
    if (!formData.businessName.trim()) tempErrors.businessName = 'Business Name is required.';
    if (!formData.service) tempErrors.service = 'Please select a service.';
    if (!formData.message.trim()) tempErrors.message = 'Please enter a short message about your business goals.';
    if (!formData.consent) tempErrors.consent = 'You must consent to be contacted regarding your business enquiry.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Form is validated, prepare WhatsApp Message payload
      const formattedMsg = `*M Sarmad Business Enquiry*
---------------------------
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Business Name:* ${formData.businessName}
*Service Requested:* ${formData.service}
*Current Website:* ${formData.websiteUrl || 'Not provided'}
*Message:* ${formData.message}`;

      const encodedMessage = encodeURIComponent(formattedMsg);
      const whatsappUrl = `https://wa.me/923009691432?text=${encodedMessage}`;

      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      
      setIsSubmitted(true);
    }
  };

  return (
    <div id="contact-form-container" className="bg-[#1e293b] rounded-2xl border border-slate-800 p-6 md:p-8 shadow-xl">
      {isSubmitted ? (
        <div id="form-success-card" className="text-center py-12 space-y-6">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="font-sans font-bold text-2xl text-[#f4f1de]">Enquiry Prepared Successfully!</h3>
          <p className="text-slate-400 max-w-md mx-auto text-sm leading-relaxed">
            Your custom business enquiry has been formatted and redirected to WhatsApp. Please ensure you click <strong>"Send"</strong> inside WhatsApp to establish contact with M Sarmad.
          </p>
          <div className="bg-slate-900 p-4 rounded-lg text-left text-xs text-slate-400 font-mono border border-slate-800 overflow-x-auto whitespace-pre-wrap max-w-md mx-auto">
            {`*M Sarmad Business Enquiry*\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Business:* ${formData.businessName}\n*Service:* ${formData.service}`}
          </div>
          <button
            id="form-reset-btn"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                name: '',
                phone: '',
                businessName: '',
                service: '',
                websiteUrl: '',
                message: '',
                consent: false
              });
            }}
            className="text-[#e07a5f] hover:text-[#d0694e] font-semibold text-sm transition-colors block mx-auto underline"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form id="enquiry-whatsapp-form" onSubmit={handleSubmit} className="space-y-5">
          <h2 className="font-sans font-bold text-2xl text-[#f4f1de] mb-2 tracking-tight">
            Send an Enquiry via WhatsApp
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Fill in the form fields. Upon clicking submit, a pre-formatted message containing your details will open directly in WhatsApp.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label htmlFor="form-name" className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-1.5">
                Full Name *
              </label>
              <input
                id="form-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Muhammad Ali"
                className={`w-full bg-[#131d31] border text-slate-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#e07a5f] placeholder-slate-600 transition-colors ${
                  errors.name ? 'border-red-500/50' : 'border-slate-800'
                }`}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {errors.name}</p>}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="form-phone" className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-1.5">
                Phone Number *
              </label>
              <input
                id="form-phone"
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +92 300 1234567"
                className={`w-full bg-[#131d31] border text-slate-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#e07a5f] placeholder-slate-600 transition-colors ${
                  errors.phone ? 'border-red-500/50' : 'border-slate-800'
                }`}
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Business Name */}
            <div>
              <label htmlFor="form-businessName" className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-1.5">
                Business Name *
              </label>
              <input
                id="form-businessName"
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="e.g. Lahore Traders"
                className={`w-full bg-[#131d31] border text-slate-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#e07a5f] placeholder-slate-600 transition-colors ${
                  errors.businessName ? 'border-red-500/50' : 'border-slate-800'
                }`}
              />
              {errors.businessName && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {errors.businessName}</p>}
            </div>

            {/* Service Selection */}
            <div>
              <label htmlFor="form-service" className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-1.5">
                Service Required *
              </label>
              <select
                id="form-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`w-full bg-[#131d31] border text-slate-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#e07a5f] transition-colors ${
                  errors.service ? 'border-red-500/50' : 'border-slate-800'
                }`}
              >
                {servicesList.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.service && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {errors.service}</p>}
            </div>
          </div>

          {/* Website URL (Optional) */}
          <div>
            <label htmlFor="form-websiteUrl" className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-1.5">
              Current Website URL <span className="text-slate-500 italic">(optional)</span>
            </label>
            <input
              id="form-websiteUrl"
              type="text"
              name="websiteUrl"
              value={formData.websiteUrl}
              onChange={handleChange}
              placeholder="e.g. https://mybusiness.com.pk"
              className="w-full bg-[#131d31] border border-slate-800 text-slate-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#e07a5f] placeholder-slate-600"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="form-message" className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-1.5">
              Brief Business Description / Marketing Goals *
            </label>
            <textarea
              id="form-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your services and what you hope to achieve with marketing..."
              className={`w-full bg-[#131d31] border text-slate-200 px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#e07a5f] placeholder-slate-600 transition-colors resize-none ${
                errors.message ? 'border-red-500/50' : 'border-slate-800'
              }`}
            ></textarea>
            {errors.message && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {errors.message}</p>}
          </div>

          {/* Consent Checkbox */}
          <div className="flex items-start gap-2.5">
            <input
              id="form-consent"
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              className="mt-1 border border-slate-800 text-[#e07a5f] rounded focus:ring-[#e07a5f]"
            />
            <label htmlFor="form-consent" className="text-xs text-slate-400 leading-relaxed cursor-pointer select-none">
              I agree to provide my business details to M Sarmad and request a consultation. I understand that submitting this form will prepare a WhatsApp message. *
            </label>
          </div>
          {errors.consent && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {errors.consent}</p>}

          {/* Submit Button */}
          <button
            id="form-submit-btn"
            type="submit"
            className="w-full bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 font-bold py-3.5 px-4 rounded-lg text-sm transition-all transform hover:scale-[1.01] flex items-center justify-center gap-2 shadow-lg"
          >
            <MessageSquare className="w-4 h-4 fill-slate-950 stroke-none" />
            Submit and Send on WhatsApp
          </button>

          <p className="text-center text-[10px] text-slate-500">
            *Spam protection active. Only complete submissions can prepare the WhatsApp message link.
          </p>
        </form>
      )}
    </div>
  );
}
