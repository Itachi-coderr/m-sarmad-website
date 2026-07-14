/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Phone, MessageSquare, Menu, X, ChevronDown } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Header({ currentPath, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close services dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Monitor scroll to make header compact & add subtle background styling
  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const serviceSubItems = [
    { name: 'SEO Services', path: '/seo-services-lahore' },
    { name: 'Local SEO', path: '/local-seo-lahore' },
    { name: 'Google Ads Management', path: '/google-ads-management-lahore' },
    { name: 'Social Media Marketing', path: '/social-media-marketing-lahore' },
    { name: 'Website Design', path: '/website-design-lahore' },
    { name: 'Lead Generation', path: '/lead-generation-lahore' },
    { name: 'Website Development', path: '/website-development-lahore' }
  ];

  const handleLinkClick = (path: string, event?: React.MouseEvent) => {
    if (event) event.preventDefault();
    onNavigate(path);
    setIsOpen(false);
    setDropdownOpen(false);
  };

  const whatsappMessage = encodeURIComponent('Hi M Sarmad, I would like to discuss digital marketing services for my business.');
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0f172a] shadow-lg py-2 border-b border-slate-800'
          : 'bg-[#0f172a]/95 md:bg-[#0f172a]/90 backdrop-blur-md py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <a
            id="logo-link"
            href="/"
            onClick={(e) => handleLinkClick('/', e)}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#f07a5f] rounded-lg p-1"
          >
            {/* Direct High-Fidelity SVG of the M Sarmad Logo */}
            <div className="w-11 h-11 bg-slate-950 rounded border border-slate-800 p-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* S shape in soft cream */}
                <path
                  d="M 68,26 C 65,22 55,20 44,24 33,28 26,38 31,48 35,56 46,55 58,58 70,61 74,70 70,78 66,86 52,90 40,86 28,82 24,72 26,64"
                  fill="none"
                  stroke="#f4f1de"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                {/* M shape in coral orange */}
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
            
            {/* Business Name text */}
            <div className="flex flex-col">
              <span className="font-sans font-semibold tracking-wider text-sm text-[#f4f1de] leading-none group-hover:text-[#e07a5f] transition-colors">
                MUHAMMAD
              </span>
              <span className="font-sans font-bold tracking-widest text-lg text-[#e07a5f] leading-tight">
                SARMAD
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-6">
            {menuItems.map((item) => {
              if (item.hasDropdown) {
                const isSubActive = serviceSubItems.some(sub => sub.path === currentPath);
                return (
                  <div key={item.name} className="relative" ref={dropdownRef}>
                    <button
                      id="services-dropdown-btn"
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className={`flex items-center gap-1 font-sans text-sm font-medium transition-colors hover:text-[#e07a5f] focus:outline-none focus:text-[#e07a5f] ${
                        isSubActive || currentPath === '/services' ? 'text-[#e07a5f]' : 'text-slate-300'
                      }`}
                    >
                      {item.name}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {dropdownOpen && (
                      <div className="absolute left-0 mt-2 w-64 bg-[#1e293b] rounded-lg shadow-xl py-2 border border-slate-800 transform origin-top-left transition-all">
                        <a
                          id="subitem-services-overview"
                          href="/services"
                          onClick={(e) => handleLinkClick('/services', e)}
                          className={`block px-4 py-2 text-sm font-medium border-b border-slate-800/50 text-[#e07a5f] hover:bg-slate-800 transition-colors ${
                            currentPath === '/services' ? 'bg-slate-800/80' : ''
                          }`}
                        >
                          All Services Overview
                        </a>
                        {serviceSubItems.map((sub) => (
                          <a
                            key={sub.name}
                            id={`subitem-${sub.path.replace('/', '')}`}
                            href={sub.path}
                            onClick={(e) => handleLinkClick(sub.path, e)}
                            className={`block px-4 py-2 text-sm text-slate-300 hover:text-[#e07a5f] hover:bg-slate-800 transition-colors ${
                              currentPath === sub.path ? 'text-[#e07a5f] bg-slate-800/50 font-medium' : ''
                            }`}
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.name}
                  id={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  href={item.path}
                  onClick={(e) => handleLinkClick(item.path, e)}
                  className={`font-sans text-sm font-medium transition-colors hover:text-[#e07a5f] focus:outline-none focus:text-[#e07a5f] ${
                    currentPath === item.path ? 'text-[#e07a5f] font-semibold' : 'text-slate-300'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              id="header-call-btn"
              href="tel:+923009691432"
              className="flex items-center gap-2 bg-[#1e293b] hover:bg-slate-800 text-[#f4f1de] px-4 py-2 rounded-lg text-sm font-semibold transition-colors border border-slate-700 hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-[#e07a5f]"
            >
              <Phone className="w-4 h-4 text-[#e07a5f]" />
              +92 300 9691432
            </a>
            <a
              id="header-whatsapp-btn"
              href={whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center gap-2 bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 px-4 py-2 rounded-lg text-sm font-bold transition-all transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#e07a5f]"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-[#e07a5f] hover:bg-slate-800/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e07a5f]"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden bg-[#131d31] border-b border-slate-800">
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 border-t border-slate-800/80">
            {menuItems.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={item.name} className="space-y-1">
                    <div className="px-3 py-2 text-sm font-bold text-slate-400 tracking-wider uppercase">
                      {item.name}
                    </div>
                    <a
                      id="mobile-subitem-overview"
                      href="/services"
                      onClick={(e) => handleLinkClick('/services', e)}
                      className={`block pl-6 pr-3 py-2 rounded-md text-base font-semibold text-[#e07a5f] hover:bg-slate-800 ${
                        currentPath === '/services' ? 'bg-slate-800/50' : ''
                      }`}
                    >
                      All Services Overview
                    </a>
                    {serviceSubItems.map((sub) => (
                      <a
                        key={sub.name}
                        id={`mobile-subitem-${sub.path.replace('/', '')}`}
                        href={sub.path}
                        onClick={(e) => handleLinkClick(sub.path, e)}
                        className={`block pl-8 pr-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-[#e07a5f] hover:bg-slate-800 ${
                          currentPath === sub.path ? 'text-[#e07a5f] bg-slate-800/30' : ''
                        }`}
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                );
              }

              return (
                <a
                  key={item.name}
                  id={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  href={item.path}
                  onClick={(e) => handleLinkClick(item.path, e)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors hover:text-[#e07a5f] hover:bg-slate-800 ${
                    currentPath === item.path ? 'text-[#e07a5f] bg-slate-800/30 font-semibold' : 'text-slate-300'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
            
            <div className="pt-4 px-3 space-y-2">
              <a
                id="mobile-drawer-call"
                href="tel:+923009691432"
                className="flex items-center justify-center gap-2 w-full bg-slate-800 text-[#f4f1de] px-4 py-3 rounded-lg text-sm font-semibold border border-slate-700"
              >
                <Phone className="w-4 h-4 text-[#e07a5f]" />
                Call +92 300 9691432
              </a>
              <a
                id="mobile-drawer-whatsapp"
                href={whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center gap-2 w-full bg-[#e07a5f] text-slate-950 px-4 py-3 rounded-lg text-sm font-bold shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
