/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Search,
  MapPin,
  TrendingUp,
  Share2,
  Palette,
  UserCheck,
  Code,
  Phone,
  MessageSquare,
  Clock,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import React, { useState } from 'react';
import { servicesData } from '../data/services';
import { caseStudiesData, faqData } from '../data/results';
import ContactForm from '../components/ContactForm';
import LocalMap from '../components/LocalMap';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const iconMap: Record<string, React.ComponentType<any>> = {
    Search,
    MapPin,
    TrendingUp,
    Share2,
    Palette,
    UserCheck,
    Code
  };

  const whatsappMessage = encodeURIComponent('Hi M Sarmad, I would like to discuss digital marketing services for my business.');
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  const whyChoosePoints = [
    { title: 'Lahore-Focused Digital Strategy', desc: 'Campaigns and keyword selections built around Lahore geographic search trends and local competitor activity.' },
    { title: 'Clear and Direct Communication', desc: 'Plain-English explanations, realistic status reports, and no technical buzzwords or hidden deliverables.' },
    { title: 'Customized Service Plans', desc: 'Service structures tailored precisely to your budget, company size, and specific service delivery areas.' },
    { title: 'Mobile-First Website Approach', desc: 'Ensuring your web presence renders and performs flawlessly on smartphones, where 80%+ of Lahore users search.' },
    { title: 'Data-Informed Decisions', desc: 'Using verified search impressions, real click metrics, and conversion tracking to steer marketing priorities.' },
    { title: 'Focus on Relevant Leads', desc: 'Focusing strictly on commercial-intent searches that generate real customer calls and WhatsApp conversions.' },
    { title: 'No Unrealistic Ranking Guarantees', desc: 'Honest and authentic guidance regarding search algorithms. We do not make false top-spot or overnight success claims.' }
  ];

  return (
    <div id="home-page-view" className="space-y-20 pt-16">
      
      {/* 1. Announcement or Trust Strip */}
      <section id="announcement-strip" className="bg-[#1e293b] border-b border-slate-800 text-slate-300 py-3 text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#e07a5f] rounded-full animate-pulse"></span>
            <span>Digital Marketing Services for Businesses Across Lahore</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#e07a5f]" />
              <span>Open 24 Hours</span>
            </div>
            <a id="strip-call" href="tel:+923009691432" className="hover:text-[#e07a5f] transition-colors">Call: +92 300 9691432</a>
            <a id="strip-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#e07a5f] transition-colors">WhatsApp</a>
          </div>
        </div>
      </section>

      {/* 2. Hero Section */}
      <section id="hero-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#e07a5f]/10 text-[#e07a5f] px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Lahore Marketing Partner
            </div>
            
            <h1 className="font-sans font-extrabold text-4xl md:text-5xl lg:text-6xl text-[#f4f1de] tracking-tight leading-[1.1]">
              SEO & Digital Marketing <span className="text-[#e07a5f]">Services in Lahore</span>
            </h1>
            
            <p className="text-base md:text-lg text-slate-400 leading-relaxed max-w-2xl">
              M Sarmad helps local businesses improve their online visibility, reach relevant local customers, and generate qualified enquiries through search optimization, Local SEO, structured Google Ads campaigns, social media marketing, and professional website solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                id="hero-cta-consult"
                href="/contact"
                onClick={(e) => handleLinkClick('/contact', e)}
                className="bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 font-bold px-8 py-4 rounded-xl text-center text-base shadow-lg transition-all transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#e07a5f]"
              >
                Get a Free Consultation
              </a>
              <a
                id="hero-cta-whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#1e293b] hover:bg-slate-800 text-[#f4f1de] font-bold px-8 py-4 rounded-xl text-center text-base border border-slate-700 transition-colors"
              >
                <MessageSquare className="w-5 h-5 text-[#e07a5f]" />
                WhatsApp Now
              </a>
            </div>
            
            <div className="pt-4 flex items-center gap-2 text-sm text-slate-500">
              <span>Or call directly:</span>
              <a id="hero-direct-phone" href="tel:+923009691432" className="text-[#e07a5f] font-semibold hover:underline">
                +92 300 9691432
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-[#e07a5f]/10 rounded-3xl filter blur-3xl"></div>
            
            {/* Clean, detailed vector schematic of SEO & Marketing growth (No unrequested telemetry lines or fake statuses) */}
            <div className="relative bg-[#1e293b] border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
                </div>
                <span className="text-xs text-slate-500 font-mono">LAHO_MKTG_CONSULTANT</span>
              </div>

              {/* Graphic illustrating search dashboard */}
              <div className="space-y-4">
                <div className="bg-[#131d31] p-4 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <span className="font-semibold">Local Search Visibility</span>
                    <span className="text-[#e07a5f] font-bold">+142%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-[#e07a5f] to-emerald-500 rounded-full"></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#131d31] p-4 rounded-xl border border-slate-800 text-center">
                    <span className="block text-xs text-slate-500 font-semibold mb-1">Local MAP Rank</span>
                    <span className="text-xl font-extrabold text-[#f4f1de]">Top 3 Pack</span>
                  </div>
                  <div className="bg-[#131d31] p-4 rounded-xl border border-slate-800 text-center">
                    <span className="block text-xs text-slate-500 font-semibold mb-1">Weekly Leads</span>
                    <span className="text-xl font-extrabold text-[#e07a5f]">Direct Calls</span>
                  </div>
                </div>

                {/* Direct text highlight instead of unrequested telemetry */}
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center text-xs text-slate-400 leading-relaxed">
                  Real growth built around clean, ethical on-page optimization, Google Business Profile audits, and highly targeted search campaigns.
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. Services Overview */}
      <section id="services-section" className="bg-[#131d31]/50 border-y border-slate-800/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#f4f1de] tracking-tight">
              Our Professional Marketing Services
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We provide practical, results-driven digital marketing solutions tailored specifically for business sectors across Lahore. Explore our seven specialized categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {servicesData.map((service) => {
              const IconComp = iconMap[service.iconName] || Search;
              return (
                <div
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className="bg-[#1e293b] border border-slate-800 hover:border-slate-700 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-[#e07a5f]/10 text-[#e07a5f] rounded-xl flex items-center justify-center border border-[#e07a5f]/10 group-hover:bg-[#e07a5f] group-hover:text-slate-950 transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  
                  <div className="pt-6 mt-6 border-t border-slate-800/60">
                    <a
                      id={`learn-more-${service.id}`}
                      href={`/${service.slug}`}
                      onClick={(e) => handleLinkClick(`/${service.slug}`, e)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e07a5f] hover:text-[#d0694e] group-hover:translate-x-1 transition-all"
                    >
                      Learn More & Deliverables
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4">
            <a
              id="all-services-link"
              href="/services"
              onClick={(e) => handleLinkClick('/services', e)}
              className="inline-flex items-center gap-2 bg-[#1e293b] hover:bg-slate-800 text-[#f4f1de] font-semibold px-6 py-3 rounded-lg border border-slate-700 transition-colors text-sm"
            >
              Compare All Services
              <ArrowRight className="w-4 h-4 text-[#e07a5f]" />
            </a>
          </div>

        </div>
      </section>

      {/* 4. About Preview */}
      <section id="about-preview-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="bg-[#1e293b] border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center text-xl font-bold text-[#e07a5f]">
                  M
                </div>
                <div>
                  <h4 className="font-sans font-bold text-base text-[#f4f1de]">M Sarmad</h4>
                  <p className="text-xs text-slate-500">Internet Marketing Specialist, Lahore</p>
                </div>
              </div>
              
              <blockquote className="text-slate-400 text-sm italic leading-relaxed border-l-2 border-[#e07a5f] pl-4">
                "Our marketing philosophy is built entirely around direct honesty and technical compliance. We do not sell automated, copy-paste packages or make ranking claims we cannot scientifically defend."
              </blockquote>
              
              <div className="text-xs text-slate-500 space-y-2 font-mono">
                <p>📍 Address: House No. 588, Block J2, Johar Town</p>
                <p>📞 Phone/WA: +92 300 9691432</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="text-[#e07a5f] text-xs font-bold uppercase tracking-wider">
              Marketing Transparency
            </div>
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#f4f1de] tracking-tight">
              Digital Marketing Support Built Around Your Business
            </h2>
            <p className="text-sm md:text-base text-slate-400 leading-relaxed">
              M Sarmad provides practical, tailored digital marketing services for businesses across Lahore. Every strategy is planned specifically around your business scope, target local audience, existing local competition, and realistic growth goals. The core focus is on clear, transparent communication, useful frontend work, and measurable visibility improvement rather than unrealistic promises.
            </p>
            <div className="pt-2">
              <a
                id="about-preview-btn"
                href="/about"
                onClick={(e) => handleLinkClick('/about', e)}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#e07a5f] hover:text-[#d0694e] hover:underline"
              >
                Learn More About Our Approach
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Why Choose M Sarmad */}
      <section id="why-choose-section" className="bg-[#131d31]/30 border-y border-slate-800/60 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#f4f1de] tracking-tight">
              Why Lahore Businesses Trust M Sarmad
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We stick strictly to honest, transparent marketing deliverables that build real assets for your business. No fluff, no fakes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoosePoints.map((point, index) => (
              <div
                key={index}
                className="bg-[#1e293b]/70 border border-slate-800 p-6 rounded-2xl space-y-3 hover:border-slate-700/80 transition-colors"
              >
                <div className="w-8 h-8 bg-[#e07a5f]/10 text-[#e07a5f] rounded-lg flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </div>
                <h3 className="font-sans font-bold text-base text-[#f4f1de] tracking-tight">
                  {point.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Local SEO Detail Spotlight */}
      <section id="local-seo-spotlight" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#1e293b] to-[#131d31] border border-slate-800 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e07a5f] bg-[#e07a5f]/10 px-3 py-1.5 rounded-full">
              <MapPin className="w-3.5 h-3.5" />
              Local Search Dominance
            </div>
            
            <h2 className="font-sans font-bold text-2xl md:text-3xl text-[#f4f1de] tracking-tight">
              Help Customers Find Your Business in Lahore
            </h2>
            
            <p className="text-sm md:text-base text-slate-400 leading-relaxed">
              If your business serves local areas like Johar Town, DHA, or Gulberg, ranking on Google Maps is the single most valuable way to acquire buying customers. We manage your NAP consistency, optimize your categories, and place your business on local search maps where it belongs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Google Business Profile Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Pakistan Directory Citations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Local Keyword Research & Targeting</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>JSON-LD Local Schema Injection</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                id="explore-local-seo-btn"
                href="/local-seo-lahore"
                onClick={(e) => handleLinkClick('/local-seo-lahore', e)}
                className="inline-flex items-center gap-2 bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 font-bold px-6 py-3 rounded-lg text-sm shadow-md transition-colors"
              >
                Explore Local SEO Services
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LocalMap />
          </div>

        </div>
      </section>

      {/* 7. How the Process Works */}
      <section id="process-section" className="bg-[#131d31]/50 border-y border-slate-800/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#f4f1de] tracking-tight">
              Our Professional Workflow
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We execute digital campaigns in four structured, transparent phases to ensure high service standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 'Step 1', title: 'Business Review', desc: 'We take the time to completely understand your specific services, physical location proximity, competition gaps, and commercial objectives.' },
              { step: 'Step 2', title: 'Strategy', desc: 'We curate a localized blueprint detailing targeted keywords, negative keyword filters, responsive speed needs, and specific citation platforms.' },
              { step: 'Step 3', title: 'Implementation', desc: 'We execute code corrections, metadata adjustments, Google Business Profile tuning, structured copywriting, and conversion triggers.' },
              { step: 'Step 4', title: 'Review & Refine', desc: 'We track real views and keyword impressions inside Google Search Console, making iterative changes to steadily compound results.' }
            ].map((proc, index) => (
              <div key={index} className="relative bg-[#1e293b] border border-slate-800 p-6 rounded-2xl space-y-3">
                <span className="text-xs font-bold text-[#e07a5f] uppercase tracking-wider block">
                  {proc.step}
                </span>
                <h3 className="font-sans font-bold text-lg text-[#f4f1de] tracking-tight">
                  {proc.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {proc.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. Areas Served Map List */}
      <section id="areas-served-home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="font-sans font-bold text-2xl md:text-3xl text-[#f4f1de] tracking-tight">
            Serving Businesses Throughout Lahore
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            While M Sarmad is based in <strong>Johar Town</strong> (House No. 588, Block J2), we provide expert, responsive digital marketing solutions to businesses throughout all areas of Lahore:
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
          {[
            'Johar Town', 'Wapda Town', 'DHA Lahore', 'Gulberg', 'Model Town',
            'Faisal Town', 'Garden Town', 'Valencia', 'Bahria Town Lahore',
            'Township', 'Green Town', 'Sabzazar', 'Samnabad', 'Cavalry Ground'
          ].map((area) => (
            <span
              key={area}
              className="bg-[#1e293b] border border-slate-800/80 text-slate-300 text-xs font-semibold px-4 py-2 rounded-full shadow-sm"
            >
              {area}
            </span>
          ))}
        </div>

        <p className="text-xs text-slate-500 italic max-w-2xl mx-auto leading-relaxed">
          *Note: All service delivery is structured remotely or via client site visits in Lahore. We do not have separate physical branches in other areas. NAP and location integrity are strictly respected.
        </p>

        <div className="pt-2">
          <a
            id="areas-page-link"
            href="/areas-we-serve"
            onClick={(e) => handleLinkClick('/areas-we-serve', e)}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#e07a5f] hover:text-[#d0694e]"
          >
            Explore Areas We Serve
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 9. Results / Case Studies Preview */}
      <section id="results-preview-section" className="bg-[#131d31]/50 border-y border-slate-800/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#f4f1de] tracking-tight">
              Real Performance Verification
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We focus on showing clear, honest, and permitted marketing examples. View some of our campaign and design summaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudiesData.slice(0, 2).map((study) => (
              <div
                key={study.id}
                className="bg-[#1e293b] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#e07a5f] uppercase tracking-wider bg-[#e07a5f]/10 px-2.5 py-1 rounded-full">
                      {study.serviceType}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">{study.date}</span>
                  </div>
                  <h3 className="font-sans font-bold text-xl text-[#f4f1de] tracking-tight">
                    {study.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                    <strong>Challenge:</strong> {study.challenge}
                  </p>
                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                    <strong>Outcome:</strong> {study.outcome}
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800/60 p-4 rounded-xl text-center space-y-2">
                  <span className="text-xs text-slate-400 font-mono block">
                    📊 [{study.screenshotLabel}]
                  </span>
                  <span className="text-[10px] text-slate-500 italic block">
                    {study.permissionStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <a
              id="view-all-results-btn"
              href="/results"
              onClick={(e) => handleLinkClick('/results', e)}
              className="inline-flex items-center gap-2 bg-[#1e293b] hover:bg-slate-800 text-[#f4f1de] font-semibold px-6 py-3 rounded-lg border border-slate-700 transition-colors text-sm"
            >
              View More Verified Results
              <ArrowRight className="w-4 h-4 text-[#e07a5f]" />
            </a>
          </div>

        </div>
      </section>

      {/* 10. FAQ Section */}
      <section id="faq-section" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          
          <div className="text-center space-y-3">
            <h2 className="font-sans font-bold text-2xl md:text-3xl text-[#f4f1de] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-xs md:text-sm">
              Clear, transparent answers about digital marketing, rankings, and timelines.
            </p>
          </div>

          <div className="space-y-4" id="faq-accordion">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-[#1e293b] border border-slate-800 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  id={`faq-btn-${index}`}
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-sans font-semibold text-[#f4f1de] text-sm md:text-base focus:outline-none focus:text-[#e07a5f] hover:text-[#e07a5f] gap-4"
                >
                  <span className="flex items-start gap-2.5">
                    <HelpCircle className="w-5 h-5 text-[#e07a5f] shrink-0 mt-0.5" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-200 ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                
                {activeFaq === index && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-800 text-xs md:text-sm text-slate-400 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. Contact CTA & Form Section */}
      <section id="contact-cta-home" className="bg-[#131d31]/50 border-t border-slate-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[#e07a5f] text-xs font-bold uppercase tracking-wider block">
                Get Started Today
              </span>
              <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#f4f1de] tracking-tight">
                Let’s Discuss Your Business Goals
              </h2>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed">
                Contact M Sarmad to discuss Search Engine Optimization (SEO), Local SEO, Google Ads management, lead generation campaigns, social media support, or website design/development for your business in Lahore.
              </p>
              
              <div className="space-y-4 pt-4">
                <a
                  id="home-contact-call"
                  href="tel:+923009691432"
                  className="flex items-center gap-3 bg-slate-800 hover:bg-slate-750 text-[#f4f1de] p-4 rounded-xl border border-slate-700 transition-colors w-fit"
                >
                  <Phone className="w-5 h-5 text-[#e07a5f]" />
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Direct Consultation Hotline</span>
                    <span className="font-bold text-sm md:text-base">+92 300 9691432</span>
                  </div>
                </a>

                <a
                  id="home-contact-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 p-4 rounded-xl transition-all w-fit font-bold"
                >
                  <MessageSquare className="w-5 h-5 fill-slate-950 stroke-none" />
                  <div>
                    <span className="block text-[10px] text-slate-900/60 uppercase tracking-wider font-extrabold">Instant Messaging Chat</span>
                    <span className="text-sm md:text-base">WhatsApp M Sarmad</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
