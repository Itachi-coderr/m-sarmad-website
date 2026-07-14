/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Search,
  MapPin,
  TrendingUp,
  Share2,
  Palette,
  UserCheck,
  Code,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { servicesData } from '../data/services';

interface ServicesOverviewProps {
  onNavigate: (path: string) => void;
}

export default function ServicesOverview({ onNavigate }: ServicesOverviewProps) {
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

  return (
    <div id="services-overview-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
      
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-8 space-y-4">
        <div className="text-[#e07a5f] text-xs font-bold uppercase tracking-wider">
          Our Capabilities
        </div>
        <h1 className="font-sans font-extrabold text-3xl md:text-5xl text-[#f4f1de] tracking-tight">
          Digital Marketing Services in Lahore
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-3xl leading-relaxed">
          Explore our complete range of specialized SEO, lead acquisition, ads management, SMM, and web design/development solutions engineered specifically to grow Lahore business profiles.
        </p>
      </div>

      {/* Seven Services list */}
      <div className="space-y-12">
        {servicesData.map((service, index) => {
          const IconComp = iconMap[service.iconName] || Search;
          const isEven = index % 2 === 0;

          return (
            <div
              key={service.id}
              id={`service-block-${service.id}`}
              className={`bg-[#1e293b] border border-slate-800 rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-md ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              <div className="lg:col-span-4 space-y-4">
                <div className="w-12 h-12 bg-[#e07a5f]/10 text-[#e07a5f] rounded-2xl flex items-center justify-center border border-[#e07a5f]/10">
                  <IconComp className="w-6 h-6" />
                </div>
                
                <h2 className="font-sans font-bold text-2xl text-[#f4f1de] tracking-tight">
                  {service.title}
                </h2>
                
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  {service.longDescription}
                </p>

                <div className="pt-2">
                  <a
                    id={`overview-page-link-${service.id}`}
                    href={`/${service.slug}`}
                    onClick={(e) => handleLinkClick(`/${service.slug}`, e)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e07a5f] hover:text-[#d0694e] hover:underline"
                  >
                    View Details & Process
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Service specific segments: Who it is for and deliverables */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-6 lg:pt-0 lg:pl-8">
                
                <div className="space-y-4">
                  <h3 className="font-sans font-semibold text-sm text-[#f4f1de] tracking-wider uppercase">
                    Who This Service Helps
                  </h3>
                  <ul className="space-y-2.5 text-xs md:text-sm text-slate-400">
                    {service.whoItIsFor.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#e07a5f] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="font-sans font-semibold text-sm text-[#f4f1de] tracking-wider uppercase">
                    Core Campaign Deliverables
                  </h3>
                  <ul className="space-y-2.5 text-xs md:text-sm text-slate-300">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-[#e07a5f] rounded-full shrink-0 mt-2"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Comparative Guidance Matrix Table */}
      <div className="bg-[#131d31]/50 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2 className="font-sans font-bold text-xl md:text-2xl text-[#f4f1de] tracking-tight">
            Comparison Matrix: Choosing Your Strategy
          </h2>
          <p className="text-xs text-slate-400">
            A quick reference guide helping you decide which marketing service fits your active business requirements.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-3 px-4 font-bold uppercase tracking-wider">Marketing Channel</th>
                <th className="py-3 px-4 font-bold uppercase tracking-wider">Primary Objective</th>
                <th className="py-3 px-4 font-bold uppercase tracking-wider">Setup Timeline</th>
                <th className="py-3 px-4 font-bold uppercase tracking-wider">Authority Effect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="py-3 px-4 font-bold text-[#e07a5f]">SEO Services</td>
                <td className="py-3 px-4">Sustainable, non-paid organic search clicks</td>
                <td className="py-3 px-4 text-slate-450">3 to 6 Months</td>
                <td className="py-3 px-4">Permanent compounding authority assets</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-[#e07a5f]">Local SEO</td>
                <td className="py-3 px-4">Google Maps placement & nearby calls</td>
                <td className="py-3 px-4">1 to 3 Months</td>
                <td className="py-3 px-4">Highly targeted local neighborhood footprint</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-[#e07a5f]">Google Ads PPC</td>
                <td className="py-3 px-4">Immediate commercial search visibility</td>
                <td className="py-3 px-4">1 to 3 Days</td>
                <td className="py-3 px-4">Instant top views, stops if budget closes</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-[#e07a5f]">Website Design & Dev</td>
                <td className="py-3 px-4">Mobile compatibility & high lead conversion</td>
                <td className="py-3 px-4">1 to 3 Weeks</td>
                <td className="py-3 px-4">Durable frontend structure, technical SEO base</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Consultation Call Action */}
      <div className="bg-[#1e293b] border border-slate-800 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="font-sans font-bold text-xl text-[#f4f1de]">Unsure which strategy fits your Lahore business goals?</h3>
          <p className="text-xs md:text-sm text-slate-400">Discuss custom pricing and structured service plans directly with M Sarmad.</p>
        </div>
        <div className="flex gap-4 shrink-0">
          <a
            id="overview-cta-call"
            href="tel:+923009691432"
            className="bg-slate-800 hover:bg-slate-750 text-[#f4f1de] px-5 py-3 rounded-lg text-xs md:text-sm font-semibold border border-slate-700"
          >
            Call +92 300 9691432
          </a>
          <a
            id="overview-cta-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#e07a5f] hover:bg-[#d0694e] text-slate-950 px-5 py-3 rounded-lg text-xs md:text-sm font-bold shadow-md"
          >
            WhatsApp Support
          </a>
        </div>
      </div>

    </div>
  );
}
