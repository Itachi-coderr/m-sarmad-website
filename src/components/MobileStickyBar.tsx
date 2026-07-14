/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageCircle } from 'lucide-react';

export default function MobileStickyBar() {
  const whatsappMessage = encodeURIComponent('Hi M Sarmad, I would like to discuss digital marketing services for my business.');
  const whatsappUrl = `https://wa.me/923009691432?text=${whatsappMessage}`;

  return (
    <div
      id="mobile-sticky-action-bar"
      className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#0f172a]/95 backdrop-blur-md border-t border-slate-800 px-4 py-3 z-40 flex items-center gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.3)]"
    >
      <a
        id="mobile-sticky-call"
        href="tel:+923009691432"
        className="flex-1 flex items-center justify-center gap-2 bg-slate-800 text-[#f4f1de] hover:bg-slate-700 py-3 rounded-lg text-sm font-bold border border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-[#e07a5f]"
      >
        <Phone className="w-4 h-4 text-[#e07a5f]" />
        Call Now
      </a>
      <a
        id="mobile-sticky-whatsapp"
        href={whatsappUrl}
        target="_blank"
        referrerPolicy="no-referrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#e07a5f] text-slate-950 hover:bg-[#d0694e] py-3 rounded-lg text-sm font-extrabold shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#e07a5f]"
      >
        <MessageCircle className="w-5 h-5 fill-slate-950 stroke-none" />
        WhatsApp
      </a>
    </div>
  );
}
