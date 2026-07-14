/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, CheckCircle, ArrowRight, Phone, MessageSquare, AlertCircle } from 'lucide-react';
import LocalMap from '../components/LocalMap';

interface AreasWeServeProps {
  onNavigate: (path: string) => void;
}

export default function AreasWeServe({ onNavigate }: AreasWeServeProps) {
  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const neighborhoods = [
    { name: 'Johar Town', details: 'Our primary base of operations (House No. 588, Block J2). We offer immediate consultations and on-site strategy evaluations for local firms.' },
    { name: 'Wapda Town', details: 'Serving business consultancies, retail showrooms, and specialized contractors wanting high local maps search placements.' },
    { name: 'DHA Lahore', details: 'Optimizing high-end retail brands, professional law practices, real estate consultancies, and premium clinics in DHA Phases 1-8.' },
    { name: 'Gulberg', details: 'Providing high-speed search optimization, lead acquisition campaigns, and website design for corporate firms and agencies.' },
    { name: 'Model Town', details: 'Assisting traditional commercial firms, trading businesses, and educational institutes in expanding their organic search footprints.' },
    { name: 'Faisal Town', details: 'Developing custom lead generation forms and responsive website solutions for local medical providers and clinics.' },
    { name: 'Garden Town', details: 'Improving Google Business Profile authority and review counts for local restaurants, outlets, and professional academies.' },
    { name: 'Valencia', details: 'Managing localized search terms and targeted Google Ads search campaigns for home services and neighborhood outlets.' },
    { name: 'Bahria Town Lahore', details: 'Serving premium home developers, local dental hubs, design agencies, and commercial retail shops in Bahria Town sectors.' },
    { name: 'Township', 'details': 'Providing low-cost website design, local SEO audits, and social media posting calendars for neighborhood traders and retailers.' }
  ];

  const whatsappMessage = encodeURIComponent('Hi M Sarmad, I would like to discuss digital marketing services for my business in Lahore.');
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <div id="areas-we-serve-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
      
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-8 space-y-4">
        <div className="text-[#e07a5f] text-xs font-bold uppercase tracking-wider">
          Our Geographic Reach
        </div>
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#f4f1de] tracking-tight leading-tight">
          Digital Marketing Services Across Lahore
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
          M Sarmad provides high-performance Local SEO, Google Ads management, website design, and search optimization services to businesses throughout the entire Lahore area.
        </p>
      </div>

      {/* Local Office Clarity Statement */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#1e293b] border border-slate-800 rounded-3xl p-6 md:p-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-[#e07a5f] text-sm font-bold">
            <MapPin className="w-5 h-5" />
            Based in Johar Town, Serving the Entire City
          </div>
          <h2 className="font-sans font-bold text-xl md:text-2xl text-[#f4f1de] tracking-tight">
            Our Central Location & Business Approach
          </h2>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
            Our physical office is located at <strong>House No. 588, Block J2, Phase 2, Johar Town, Lahore, 54782, Pakistan</strong>.
          </p>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
            While we are physically situated in Johar Town, our digital services are delivered to clients throughout all towns and commercial sectors of Lahore. All meetings, planning phases, and audits are handled directly at your premises or securely through online collaboration channels.
          </p>
          <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl text-xs text-slate-500 italic">
            *Please note: We do not maintain physical branches or satellite offices in other areas. We are fully committed to NAP (Name, Address, Phone) integrity and do not list fake business locations.
          </div>
        </div>

        <div className="lg:col-span-5">
          <LocalMap />
        </div>
      </div>

      {/* Lahore business challenges and solutions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-4">
        
        <div className="space-y-6">
          <h3 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
            Specific Marketing Challenges for Lahore Businesses
          </h3>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
            The business market in Lahore is incredibly active and highly competitive. Traditional directories and physical banners are no longer enough to win clients. Common obstacles faced by Lahore local businesses include:
          </p>
          
          <ul className="space-y-3.5 text-xs md:text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <span><strong>Overwhelming map competition:</strong> Dozens of businesses compete for the same keyword in Local Search packs in key commercial areas like DHA or Gulberg.</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <span><strong>Outdated websites:</strong> Slow website speeds and poor mobile responsive elements frustrate prospective clients searching on their phones.</span>
            </li>
            <li className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <span><strong>Wasted ad spends:</strong> Poorly managed Google Ads campaigns that bid on non-commercial phrases, consuming budget without bringing in phone calls.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
            How M Sarmad Helps You Overcome Them
          </h3>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
            Our search campaigns and website developments are engineered specifically to solve localized visibility issues:
          </p>

          <ul className="space-y-3.5 text-xs md:text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>GBP optimization & Maps ranking:</strong> We audit local classifications, fix citation gaps, and place your profile in Google Local 3-Packs.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Lightweight frontend code:</strong> We build responsive web interfaces designed to load immediately on mobile devices across local Pakistani network connections.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Negative keyword shielding:</strong> We block non-intent searchers from clicking your Google Ads, ensuring your budget is saved for high-intent enquiries.</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Neighborhood specific list */}
      <div className="space-y-6">
        <h3 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight text-center">
          Detailed Neighborhood Coverage & Local Strategy
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {neighborhoods.map((zone, idx) => (
            <div key={idx} className="bg-[#1e293b]/50 border border-slate-850 p-6 rounded-2xl space-y-2">
              <h4 className="font-sans font-bold text-base text-[#f4f1de] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#e07a5f] rounded-full shrink-0"></span>
                {zone.name}
              </h4>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                {zone.details}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA section */}
      <div className="bg-gradient-to-r from-[#1e293b] to-[#131d31] border border-slate-800 rounded-3xl p-8 text-center space-y-6">
        <h2 className="font-sans font-bold text-2xl text-[#f4f1de] tracking-tight max-w-xl mx-auto">
          Need a Local SEO Marketing Partner in Lahore?
        </h2>
        <p className="text-xs md:text-sm text-slate-400 max-w-lg mx-auto">
          Get in touch with M Sarmad to schedule a physical review of your business premises or discuss search campaigns for your target areas.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            id="areas-cta-call"
            href="tel:+923009691432"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-750 text-[#f4f1de] px-6 py-3 rounded-lg text-xs md:text-sm font-semibold border border-slate-700"
          >
            <Phone className="w-4 h-4 text-[#e07a5f]" />
            Call Now: +92 300 9691432
          </a>
          <a
            id="areas-cta-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 px-6 py-3 rounded-lg text-xs md:text-sm font-bold shadow-md"
          >
            <MessageSquare className="w-4 h-4 fill-slate-950 stroke-none" />
            WhatsApp Now
          </a>
        </div>
      </div>

    </div>
  );
}
