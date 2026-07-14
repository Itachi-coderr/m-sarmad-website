/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, ExternalLink, Navigation } from 'lucide-react';

export default function LocalMap() {
  const mapAddressQuery = encodeURIComponent('M Sarmad Johar Town Lahore');
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapAddressQuery}`;
  const iframeSrc = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217794.69218425284!2d73.96590818671875!3d31.468028999999994!2m3!1f0!2f0!3f0!2m3!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903bcee8985ab%3A0x7aa6516abce32cd0!2sM%20Sarmad!5e0!3m2!1sen!2s!4v1784024480927!5m2!1sen!2s';

  return (
    <div id="local-map-card" className="bg-[#1e293b] rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-sans font-bold text-lg text-[#f4f1de] flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#e07a5f]" />
            Business Location Map
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            House No. 588, Block J2, Phase 2, Johar Town, Lahore, 54782, Pakistan
          </p>
        </div>
        <div className="flex gap-2">
          <a
            id="map-directions-btn"
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-slate-800 hover:bg-slate-750 text-[#e07a5f] rounded-lg border border-slate-700 transition-colors"
            title="Get Directions on Google Maps"
          >
            <Navigation className="w-4 h-4" />
          </a>
          <a
            id="map-external-btn"
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-lg border border-slate-700 transition-colors"
            title="Open Google Maps in New Tab"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Google Maps Native Embed */}
      <div className="relative w-full h-80 rounded-xl overflow-hidden border border-slate-800/80 bg-slate-900 shadow-inner">
        <iframe
          id="embedded-google-map"
          title="M Sarmad Business Location Johar Town Lahore"
          src={iframeSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 grayscale contrast-[110%] opacity-90"
        ></iframe>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500 italic px-1 pt-1 border-t border-slate-800/50">
        <span>*Serving all Lahore neighborhoods</span>
        <span>NAP Integrity Verified</span>
      </div>
    </div>
  );
}
