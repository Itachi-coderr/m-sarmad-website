/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MessageSquare, Clock, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About M Sarmad', path: '/about' },
    { name: 'Our Services Overview', path: '/services' },
    { name: 'Areas We Serve in Lahore', path: '/areas-we-serve' },
    { name: 'Case Studies & Results', path: '/results' },
    { name: 'Digital Marketing Blog', path: '/blog' },
    { name: 'Contact & Location Info', path: '/contact' }
  ];

  const serviceLinks = [
    { name: 'SEO Services', path: '/seo-services-lahore' },
    { name: 'Local SEO', path: '/local-seo-lahore' },
    { name: 'Google Ads Management', path: '/google-ads-management-lahore' },
    { name: 'Social Media Marketing', path: '/social-media-marketing-lahore' },
    { name: 'Website Design', path: '/website-design-lahore' },
    { name: 'Lead Generation', path: '/lead-generation-lahore' },
    { name: 'Website Development', path: '/website-development-lahore' }
  ];

  const whatsappMessage = encodeURIComponent('Hi M Sarmad, I would like to discuss digital marketing services for my business.');
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <footer id="main-footer" className="bg-[#0f172a] text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & Short Description */}
          <div className="space-y-4">
            <a
              id="footer-logo-link"
              href="/"
              onClick={(e) => handleLinkClick('/', e)}
              className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#e07a5f] rounded-lg p-1 w-fit"
            >
              <div className="w-10 h-10 bg-slate-950 rounded border border-slate-800 p-1 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M 68,26 C 65,22 55,20 44,24 33,28 26,38 31,48 35,56 46,55 58,58 70,61 74,70 70,78 66,86 52,90 40,86 28,82 24,72 26,64"
                    fill="none"
                    stroke="#f4f1de"
                    strokeWidth="11"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 35,58 L 50,30 L 70,58"
                    fill="none"
                    stroke="#e07a5f"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-semibold tracking-wider text-xs text-[#f4f1de] leading-none">
                  MUHAMMAD
                </span>
                <span className="font-sans font-bold tracking-widest text-base text-[#e07a5f] leading-tight">
                  SARMAD
                </span>
              </div>
            </a>
            
            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              We help businesses in Lahore strengthen their local online presence with expert Search Engine Optimization (SEO) and digital marketing campaigns focused on qualified leads.
            </p>
            
            <div className="flex items-center gap-2 text-xs font-semibold text-[#e07a5f] bg-[#e07a5f]/10 px-3 py-1.5 rounded-full w-fit">
              <Clock className="w-3.5 h-3.5" />
              Open 24 Hours, 7 Days a Week
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans font-semibold text-sm tracking-wider text-[#f4f1de] uppercase mb-4">
              Company Pages
            </h3>
            <ul id="footer-quick-links" className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    id={`footer-quick-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="hover:text-[#e07a5f] hover:underline transition-colors focus:outline-none focus:text-[#e07a5f]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Pages */}
          <div>
            <h3 className="font-sans font-semibold text-sm tracking-wider text-[#f4f1de] uppercase mb-4">
              Services We Provide
            </h3>
            <ul id="footer-service-links" className="space-y-2 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <a
                    id={`footer-service-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.path}
                    onClick={(e) => handleLinkClick(link.path, e)}
                    className="hover:text-[#e07a5f] hover:underline transition-colors focus:outline-none focus:text-[#e07a5f]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact Info */}
          <div className="space-y-4 text-sm text-slate-400">
            <h3 className="font-sans font-semibold text-sm tracking-wider text-[#f4f1de] uppercase mb-4">
              Contact Address
            </h3>
            
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#e07a5f] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                House No. 588, Block J2, Phase 2, Johar Town, Lahore, 54782, Pakistan
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#e07a5f]" />
              <a
                id="footer-call-link"
                href="tel:+923009691432"
                className="hover:text-[#e07a5f] hover:underline font-semibold"
              >
                +92 300 9691432
              </a>
            </div>

            <div className="flex items-center gap-3">
              <MessageSquare className="w-4 h-4 text-[#e07a5f]" />
              <a
                id="footer-whatsapp-link"
                href={whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="hover:text-[#e07a5f] hover:underline font-semibold"
              >
                WhatsApp Chat Support
              </a>
            </div>
            
            <p className="text-xs text-slate-500 italic">
              *No business email is active currently. Please reach out via Direct Call or WhatsApp.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} M Sarmad. All Rights Reserved. Designed & Developed in Lahore, Pakistan.</p>
          
          <div className="flex items-center gap-6">
            <a
              id="footer-privacy-link"
              href="/privacy-policy"
              onClick={(e) => handleLinkClick('/privacy-policy', e)}
              className="hover:text-[#e07a5f] hover:underline transition-colors focus:outline-none focus:text-[#e07a5f]"
            >
              Privacy Policy
            </a>
            <a
              id="footer-terms-link"
              href="/terms-and-conditions"
              onClick={(e) => handleLinkClick('/terms-and-conditions', e)}
              className="hover:text-[#e07a5f] hover:underline transition-colors focus:outline-none focus:text-[#e07a5f]"
            >
              Terms and Conditions
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
