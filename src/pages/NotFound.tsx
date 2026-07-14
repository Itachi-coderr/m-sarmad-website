/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertOctagon, Home, Phone, ArrowLeft } from 'lucide-react';

interface NotFoundProps {
  onNavigate: (path: string) => void;
}

export default function NotFound({ onNavigate }: NotFoundProps) {
  const handleLinkClick = (path: string, event: React.MouseEvent) => {
    event.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="not-found-page" className="max-w-md mx-auto px-4 py-24 text-center space-y-8">
      <div className="w-16 h-16 bg-[#e07a5f]/10 text-[#e07a5f] rounded-full flex items-center justify-center mx-auto border border-[#e07a5f]/25">
        <AlertOctagon className="w-10 h-10" />
      </div>

      <div className="space-y-3">
        <h1 className="font-sans font-extrabold text-3xl text-[#f4f1de] tracking-tight">
          Page Not Found
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          The requested page URL does not exist or has been moved. Use the navigation links below to return to safety.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <a
          id="notfound-home-btn"
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
          className="flex items-center justify-center gap-2 bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 font-bold py-3 px-4 rounded-lg text-sm transition-colors shadow-md"
        >
          <Home className="w-4 h-4" />
          Return to Home Page
        </a>
        
        <a
          id="notfound-contact-btn"
          href="/contact"
          onClick={(e) => handleLinkClick('/contact', e)}
          className="flex items-center justify-center gap-2 bg-[#1e293b] hover:bg-slate-800 text-slate-300 font-semibold py-3 px-4 rounded-lg text-sm border border-slate-750 transition-colors"
        >
          <Phone className="w-4 h-4 text-[#e07a5f]" />
          Contact M Sarmad
        </a>
      </div>

      <button
        id="notfound-back-link"
        onClick={() => window.history.back()}
        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#e07a5f] underline transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Go to Previous Page
      </button>

    </div>
  );
}
