/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MessageSquare, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';

interface AboutProps {
  onNavigate: (path: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappMessage = encodeURIComponent('Hi M Sarmad, I would like to discuss digital marketing services for my business.');
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <div id="about-page-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
      
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-8 space-y-4">
        <div className="text-[#e07a5f] text-xs font-bold uppercase tracking-wider">
          Who We Are
        </div>
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#f4f1de] tracking-tight">
          About M Sarmad
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
          An internet marketing service helping businesses across Lahore strengthen their local online presence, rank in search results, and generate qualified enquiries.
        </p>
      </div>

      {/* Main Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-sans font-bold text-2xl text-[#f4f1de] tracking-tight">
            Our Business Overview
          </h2>
          <p className="text-sm md:text-base text-slate-400 leading-relaxed">
            M Sarmad is an independent internet marketing service located in the heart of Johar Town, Lahore. We provide practical digital marketing and Search Engine Optimization (SEO) services designed around the specific commercial objectives of Lahore businesses.
          </p>
          <p className="text-sm md:text-base text-slate-400 leading-relaxed">
            Our service list includes organic SEO audit and execution, Local SEO (Google Maps Pack optimization), structured Google Ads campaign planning, Social Media organic page management, high-converting Website Design, custom Lead Generation pipelines, and clean Website Development.
          </p>
          
          <h3 className="font-sans font-bold text-lg text-[#f4f1de] tracking-tight pt-2">
            Who Our Services Are For
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Our services are built for local business owners, service firms, clinic operators, educational institutes, local retail showrooms, and professional practitioners in Lahore who require a steady flow of local client calls and qualified website enquiries.
          </p>
        </div>

        <div className="lg:col-span-5 bg-[#1e293b] border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-[#e07a5f] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            Verified NAP Details
          </div>
          
          <div className="space-y-4 text-sm text-slate-300">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#e07a5f] shrink-0 mt-0.5" />
              <div>
                <span className="block text-slate-500 text-xs font-semibold">Verified Physical Location</span>
                <p className="text-xs md:text-sm">House No. 588, Block J2, Phase 2, Johar Town, Lahore, 54782, Pakistan</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#e07a5f] shrink-0 mt-0.5" />
              <div>
                <span className="block text-slate-500 text-xs font-semibold">Direct Voice Line</span>
                <p className="font-bold text-xs md:text-sm">+92 300 9691432</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageSquare className="w-4 h-4 text-[#e07a5f] shrink-0 mt-0.5" />
              <div>
                <span className="block text-slate-500 text-xs font-semibold">WhatsApp Enquiry Support</span>
                <p className="font-bold text-xs md:text-sm">Available 24 Hours</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-4 text-xs text-slate-500 italic leading-relaxed">
            *We are fully committed to NAP (Name, Address, Phone) consistency. We serve the entire Lahore region through authentic and verified service processes.
          </div>
        </div>

      </div>

      {/* Our Marketing Philosophy */}
      <div className="bg-[#131d31]/50 border border-slate-800 rounded-3xl p-8 space-y-6">
        <h2 className="font-sans font-bold text-2xl text-[#f4f1de] tracking-tight text-center">
          Our Approach to Digital Marketing
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          <div className="space-y-3">
            <div className="w-10 h-10 bg-[#e07a5f]/10 text-[#e07a5f] rounded-lg flex items-center justify-center font-bold">
              1
            </div>
            <h4 className="font-sans font-bold text-base text-[#f4f1de]">Direct & Clear Communication</h4>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              We explain search parameters in simple, transparent English. We do not hide behind complicated jargon or technical acronyms.
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="w-10 h-10 bg-[#e07a5f]/10 text-[#e07a5f] rounded-lg flex items-center justify-center font-bold">
              2
            </div>
            <h4 className="font-sans font-bold text-base text-[#f4f1de]">Customized Service Planning</h4>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              We structure campaign strategies directly around your target audience neighborhoods, local budget parameters, and business scope.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 bg-[#e07a5f]/10 text-[#e07a5f] rounded-lg flex items-center justify-center font-bold">
              3
            </div>
            <h4 className="font-sans font-bold text-base text-[#f4f1de]">No Fake Claims or Guarantees</h4>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              We do not guarantee top Google positioning. We implement high-standard on-page and technical optimizations that systematically build authority.
            </p>
          </div>
        </div>
      </div>

      {/* Commitments list */}
      <div className="space-y-6 max-w-3xl">
        <h2 className="font-sans font-bold text-2xl text-[#f4f1de] tracking-tight">
          Commitment to Lahore Business Growth
        </h2>
        <p className="text-sm md:text-base text-slate-400 leading-relaxed">
          Local search optimization is not a static setup—it requires continuous refinement, citation checks, and search relevance monitoring. We are committed to:
        </p>

        <ul className="space-y-3 text-xs md:text-sm text-slate-300">
          <li className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>Honoring business confidentiality and maintaining security standards on client ad accounts.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>Adhering strictly to Google Search and Google Business Profile webmaster guidelines.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>Structuring mobile-first designs optimized for local networks and cell data load speeds.</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <span>Providing actual Google Search Console data logs to verify campaign visibility.</span>
          </li>
        </ul>
      </div>

      {/* CTA Section */}
      <div className="border-t border-slate-800 pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-sans font-bold text-xl text-[#f4f1de]">Ready to improve your local reach?</h3>
          <p className="text-xs md:text-sm text-slate-500">Discuss digital campaigns with M Sarmad today.</p>
        </div>
        <div className="flex gap-4">
          <a
            id="about-call-now"
            href="tel:+923009691432"
            className="bg-slate-800 text-[#f4f1de] hover:bg-slate-750 px-5 py-3 rounded-lg text-xs md:text-sm font-semibold border border-slate-700"
          >
            Call: +92 300 9691432
          </a>
          <a
            id="about-whatsapp-now"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 px-5 py-3 rounded-lg text-xs md:text-sm font-bold shadow-md"
          >
            WhatsApp Message
          </a>
        </div>
      </div>

    </div>
  );
}
