/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageSquare, Clock, MapPin, Map, ShieldAlert } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import LocalMap from '../components/LocalMap';

export default function Contact() {
  const whatsappMessage = encodeURIComponent('Hi M Sarmad, I would like to discuss digital marketing services for my business.');
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <div id="contact-page-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
      
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-8 space-y-4">
        <div className="text-[#e07a5f] text-xs font-bold uppercase tracking-wider">
          Get in Touch
        </div>
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#f4f1de] tracking-tight leading-tight">
          Contact M Sarmad
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
          Attract localized search queries and double your customer calls today. Get in touch via Direct Call, WhatsApp messaging, or fill out the enquiry form below.
        </p>
      </div>

      {/* Main Form & details split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact details & Map */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="bg-[#1e293b] border border-slate-800 p-6 rounded-2xl space-y-6">
            <h2 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight border-b border-slate-800 pb-3">
              Business Information
            </h2>

            <div className="space-y-4 text-xs md:text-sm text-slate-300">
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#e07a5f] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500 font-semibold text-[10px] uppercase tracking-wider">Physical Office Address</span>
                  <p className="font-medium mt-0.5">House No. 588, Block J2, Phase 2, Johar Town, Lahore, 54782, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#e07a5f] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500 font-semibold text-[10px] uppercase tracking-wider">Direct Phone Line</span>
                  <a href="tel:+923009691432" className="font-bold text-[#e07a5f] hover:underline block mt-0.5">
                    +92 300 9691432
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#e07a5f] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500 font-semibold text-[10px] uppercase tracking-wider">WhatsApp Consultation</span>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#e07a5f] hover:underline block mt-0.5">
                    +92 300 9691432
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#e07a5f] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500 font-semibold text-[10px] uppercase tracking-wider">Consultation Hours</span>
                  <p className="font-medium block mt-0.5">Open 24 Hours, Seven Days a Week</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Map className="w-5 h-5 text-[#e07a5f] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500 font-semibold text-[10px] uppercase tracking-wider">Primary Target Area</span>
                  <p className="font-medium block mt-0.5">Entire Lahore, Punjab, Pakistan</p>
                </div>
              </div>

            </div>

            <div className="border-t border-slate-800/80 pt-4">
              <p className="text-[10px] text-slate-500 leading-relaxed italic">
                *We do not list a business email to prevent automated spam. Please contact us via phone or WhatsApp. All messages are answered promptly by M Sarmad.
              </p>
            </div>
          </div>

          <LocalMap />
          
        </div>

        {/* Enquiry form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

      </div>

    </div>
  );
}
