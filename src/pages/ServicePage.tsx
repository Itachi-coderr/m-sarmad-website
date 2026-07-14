/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ChevronRight,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  Phone,
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { servicesData } from '../data/services';

interface ServicePageProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function ServicePage({ currentPath, onNavigate }: ServicePageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Derive the active service from path slug
  const slug = currentPath.replace('/', '');
  const service = servicesData.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h1 className="text-2xl font-bold text-[#f4f1de]">Service Not Found</h1>
        <p className="text-slate-400">The requested service page does not exist.</p>
        <button
          onClick={() => onNavigate('/services')}
          className="bg-[#e07a5f] text-slate-950 font-bold px-4 py-2 rounded-lg text-sm"
        >
          View All Services
        </button>
      </div>
    );
  }

  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find 2 related services to link at the bottom
  const relatedServices = servicesData
    .filter(s => s.id !== service.id)
    .slice(0, 2);

  const whatsappMessage = encodeURIComponent(`Hi M Sarmad, I would like to discuss ${service.title} for my business.`);
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <div id={`service-detail-${service.id}`} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
      
      {/* 1. Breadcrumb Navigation */}
      <nav id="service-breadcrumbs" className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
        <a id="bc-home" href="/" onClick={(e) => handleLinkClick('/', e)} className="hover:text-[#e07a5f]">
          Home
        </a>
        <ChevronRight className="w-3.5 h-3.5" />
        <a id="bc-services" href="/services" onClick={(e) => handleLinkClick('/services', e)} className="hover:text-[#e07a5f]">
          Services
        </a>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-300 truncate">{service.title}</span>
      </nav>

      {/* 2. Page Header / SEO H1 / Opening Paragraph */}
      <div className="space-y-4 max-w-4xl border-b border-slate-800 pb-8">
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#f4f1de] tracking-tight leading-tight">
          {service.title}
        </h1>
        <p className="text-slate-400 text-base md:text-lg leading-relaxed">
          {service.longDescription}
        </p>
      </div>

      {/* Who it is for & Problems Addressed Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Who this service is for */}
        <div className="bg-[#1e293b] border border-slate-800 p-6 md:p-8 rounded-2xl space-y-4">
          <h2 className="font-sans font-bold text-lg text-[#f4f1de] tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#e07a5f] rounded"></span>
            Who Our {service.id.toUpperCase()} Service Is For
          </h2>
          <ul className="space-y-3 text-xs md:text-sm text-slate-400">
            {service.whoItIsFor.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#e07a5f] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Problems it helps address */}
        <div className="bg-[#1e293b] border border-slate-800 p-6 md:p-8 rounded-2xl space-y-4">
          <h2 className="font-sans font-bold text-lg text-[#f4f1de] tracking-tight flex items-center gap-2">
            <span className="w-1.5 h-6 bg-red-500 rounded"></span>
            Common Business Obstacles We Help Address
          </h2>
          <ul className="space-y-3 text-xs md:text-sm text-slate-400">
            {service.problemsSolved.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Deliverables & Benefits Double Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pt-4">
        
        {/* Deliverables List */}
        <div className="space-y-4">
          <h2 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
            Our Primary Deliverables
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Every campaign setup is completed with specific, transparent, and documented physical deliverables:
          </p>
          <ul className="space-y-3 text-xs md:text-sm text-slate-300">
            {service.deliverables.map((item, index) => (
              <li key={index} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-[#e07a5f] rounded-full shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Benefits List */}
        <div className="space-y-4">
          <h2 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
            Primary Benefits for Your Business
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Establishing clean digital assets leads to direct long-term compounding improvements:
          </p>
          <ul className="space-y-3 text-xs md:text-sm text-slate-300">
            {service.benefits.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0 mt-2"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Step-by-Step Process */}
      <div className="bg-[#131d31]/50 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="font-sans font-bold text-xl md:text-2xl text-[#f4f1de] tracking-tight">
            Our Strategy & Execution Process
          </h2>
          <p className="text-xs text-slate-400">
            How we take your campaign from an initial business review to verified search optimization:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-2">
          {service.processSteps.map((step, idx) => (
            <div key={idx} className="bg-[#1e293b]/70 border border-slate-800/80 p-5 rounded-xl space-y-2">
              <span className="text-xs font-bold text-[#e07a5f] uppercase font-mono block">
                Phase 0{idx + 1}
              </span>
              <h4 className="font-sans font-bold text-sm text-[#f4f1de] tracking-tight">
                {step.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose M Sarmad honest block */}
      <div className="space-y-4 max-w-3xl">
        <h2 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
          Why Partner with M Sarmad for {service.title}?
        </h2>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Unlike larger agencies with automated, hands-off reporting channels, M Sarmad delivers customized, hands-on optimization services directly linked to your physical address coordinates and commercial audience intent. We prioritize NAP (Name, Address, Phone) consistency, technical coding standards, and honest visibility analytics that let you audit results directly inside Google Search Console.
        </p>
      </div>

      {/* Service specific FAQs accordion */}
      <div className="space-y-6">
        <h2 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
          Service Questions & FAQs
        </h2>
        
        <div className="space-y-3" id="service-faqs">
          {service.faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#1e293b] border border-slate-800 rounded-lg overflow-hidden"
            >
              <button
                id={`service-faq-btn-${index}`}
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left font-sans font-semibold text-[#f4f1de] text-xs md:text-sm hover:text-[#e07a5f] focus:outline-none"
              >
                <span className="flex items-start gap-2.5">
                  <HelpCircle className="w-4 h-4 text-[#e07a5f] shrink-0 mt-0.5" />
                  {faq.question}
                </span>
                <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
              </button>

              {activeFaq === index && (
                <div className="p-4 bg-[#1a2333]/40 border-t border-slate-800/80 text-xs text-slate-400 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Strong contact CTA */}
      <div className="bg-gradient-to-r from-[#1e293b] to-[#131d31] border border-slate-800 rounded-3xl p-8 text-center space-y-6">
        <h2 className="font-sans font-bold text-2xl text-[#f4f1de] tracking-tight max-w-xl mx-auto">
          Need Targeted Visibility for Your Business in Lahore?
        </h2>
        <p className="text-xs md:text-sm text-slate-400 max-w-lg mx-auto">
          Attract localized search queries and double your customer calls today. Get a tailored pricing overview matching your actual service scope.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            id="service-cta-call"
            href="tel:+923009691432"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-750 text-[#f4f1de] px-6 py-3 rounded-lg text-xs md:text-sm font-semibold border border-slate-700"
          >
            <Phone className="w-4 h-4 text-[#e07a5f]" />
            Call: +92 300 9691432
          </a>
          <a
            id="service-cta-whatsapp"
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

      {/* Related Services Links (Internal Linking) */}
      <div className="border-t border-slate-800 pt-12 space-y-6">
        <h3 className="font-sans font-bold text-base text-slate-400">
          Other Digital Services We Provide
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedServices.map((rel) => (
            <a
              key={rel.id}
              id={`rel-service-link-${rel.id}`}
              href={`/${rel.slug}`}
              onClick={(e) => handleLinkClick(`/${rel.slug}`, e)}
              className="bg-[#1e293b]/50 border border-slate-850 hover:border-slate-800 p-5 rounded-xl block group transition-colors"
            >
              <h4 className="font-sans font-bold text-sm text-[#f4f1de] group-hover:text-[#e07a5f] transition-colors flex items-center gap-1.5">
                {rel.title}
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </h4>
              <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                {rel.shortDescription}
              </p>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
