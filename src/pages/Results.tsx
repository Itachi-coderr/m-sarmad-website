/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MessageSquare, CheckCircle, Eye, ShieldAlert, ArrowRight } from 'lucide-react';
import { caseStudiesData } from '../data/results';

interface ResultsProps {
  onNavigate: (path: string) => void;
}

export default function Results({ onNavigate }: ResultsProps) {
  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappMessage = encodeURIComponent('Hi M Sarmad, I would like to discuss digital marketing services and results for my business.');
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <div id="results-page-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
      
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-8 space-y-4">
        <div className="text-[#e07a5f] text-xs font-bold uppercase tracking-wider">
          Proven Case Summaries
        </div>
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#f4f1de] tracking-tight leading-tight">
          Digital Marketing Work and Results
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
          We believe in direct honesty. Below are verified campaign structure layouts, process case reviews, and placeholder slots for active performance metrics and analytics graphs.
        </p>
      </div>

      {/* NDA / Integrity Statement */}
      <div className="bg-[#1e293b] border border-slate-800 p-6 rounded-2xl flex items-start gap-4 max-w-4xl">
        <ShieldAlert className="w-8 h-8 text-[#e07a5f] shrink-0 mt-0.5 animate-pulse" />
        <div className="space-y-1.5 text-xs md:text-sm text-slate-400">
          <h3 className="font-sans font-bold text-slate-300">Client Confidentiality & NDA Commitment</h3>
          <p className="leading-relaxed">
            Many Lahore businesses we assist operate under strict non-disclosure agreements (NDAs) to shield corporate metrics from competitors. To safeguard client privacy, we omit brand names and actual contact details. Real, unredacted Google Search Console and Google Ads dashboard screenshots can be displayed in physical meetings with client consent.
          </p>
        </div>
      </div>

      {/* Case studies list */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {caseStudiesData.map((study) => (
          <div
            key={study.id}
            id={`case-study-card-${study.id}`}
            className="bg-[#1e293b] border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#e07a5f] uppercase tracking-wider bg-[#e07a5f]/10 px-3 py-1 rounded-full">
                  {study.serviceType}
                </span>
                <span className="text-xs text-slate-500 font-mono">{study.date}</span>
              </div>
              
              <h2 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight leading-snug">
                {study.title}
              </h2>
              
              <div className="space-y-3 text-xs md:text-sm text-slate-400 leading-relaxed">
                <p>
                  <strong>Core Business Challenge:</strong> {study.challenge}
                </p>
                
                <div className="space-y-1.5 pt-2">
                  <span className="font-semibold text-slate-300">Work Completed:</span>
                  <ul className="space-y-1 pl-4 list-disc">
                    {study.workCompleted.map((work, index) => (
                      <li key={index}>{work}</li>
                    ))}
                  </ul>
                </div>
                
                <p className="pt-2">
                  <strong>Outcome & Observations:</strong> {study.outcome}
                </p>
              </div>
            </div>

            {/* Structured High-Contrast Placeholder slots */}
            <div className="space-y-2 pt-4 border-t border-slate-800/60">
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl text-center space-y-3">
                <div className="w-8 h-8 bg-slate-800/80 rounded-lg flex items-center justify-center text-[#e07a5f] mx-auto">
                  <Eye className="w-4 h-4" />
                </div>
                
                <span className="text-xs text-[#f4f1de] font-bold font-mono block">
                  [{study.screenshotLabel}]
                </span>
                
                <span className="text-[11px] text-slate-500 italic block leading-relaxed max-w-sm mx-auto">
                  “Verified project result can be added here. Upload an approved Search Console screenshot.”
                </span>
              </div>
              
              <p className="text-[10px] text-slate-500 text-center leading-relaxed">
                {study.permissionStatus}
              </p>
            </div>

          </div>
        ))}
      </div>

      {/* CTA section */}
      <div className="bg-[#131d31]/50 border border-slate-800 rounded-3xl p-8 text-center space-y-6">
        <h2 className="font-sans font-bold text-2xl text-[#f4f1de] tracking-tight max-w-xl mx-auto">
          Want Us to Review Your Current Marketing Performance?
        </h2>
        <p className="text-xs md:text-sm text-slate-400 max-w-lg mx-auto">
          We can run a completely free Local SEO audit or review your existing slow website pages to identify ranking issues. Let\'s schedule a talk.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            id="results-cta-call"
            href="tel:+923009691432"
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-750 text-[#f4f1de] px-6 py-3 rounded-lg text-xs md:text-sm font-semibold border border-slate-700"
          >
            <Phone className="w-4 h-4 text-[#e07a5f]" />
            Call +92 300 9691432
          </a>
          <a
            id="results-cta-whatsapp"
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
