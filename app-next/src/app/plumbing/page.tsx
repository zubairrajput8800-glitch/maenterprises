'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { plumbingServicesList, visitAndInspectionCharges } from '../../data/rateCard2026';
import { companyConfig } from '../../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import Breadcrumbs from '../../components/Breadcrumbs';
import {
  Wrench,
  Search,
  CheckCircle2,
  Phone,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Droplets,
  Layers
} from 'lucide-react';

export default function PlumbingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Bathroom Plumbing & Fitting',
    'Toilet Final Fitting',
    'Kitchen Plumbing',
    'CPVC Concealed & Water Supply',
    'PVC Drainage Work',
    'Complete Flat Plumbing Package'
  ];

  const filteredServices = plumbingServicesList.filter((svc) => {
    const matchesSearch = svc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || svc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#FAF9F6] text-slate-900 min-h-screen">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-[#0B1F5C] via-[#0E2873] to-[#081745] text-white py-16 px-4 border-b border-blue-900/60">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { name: 'Plumbing Services', url: '/plumbing' }
            ]}
          />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold tracking-wide">
                <Wrench className="w-3.5 h-3.5 text-sky-400" />
                <span>OFFICIAL 2026 RATE LIST — 48 VERIFIED PLUMBING SERVICES</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Premium Plumbing & Sanitary Services
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                Certified plumbing engineering across Noida, Greater Noida, Ghaziabad, and Delhi NCR. From precision concealed CPVC water supply to complete flat plumbing packages.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={companyConfig.phone.callingUri}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#0B1F5C] font-bold text-sm shadow-lg hover:bg-slate-100 transition-all hover:scale-105"
                >
                  <Phone className="w-4 h-4 text-sky-600" />
                  <span>Call: {companyConfig.phone.display}</span>
                </a>

                <a
                  href={getWhatsAppEnquiryUrl({
                    section: 'Plumbing Services Hero Banner',
                    department: 'Plumbing',
                    serviceName: 'Plumbing Consultation & Site Inspection',
                    price: '₹1,500',
                    unit: 'site inspection',
                    location: 'Noida, Greater Noida, Ghaziabad & Delhi NCR',
                    details: '48 verified plumbing services from 2026 Price List, pressure-tested CPVC & drainage joints, complete flat packages from ₹45,000.'
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-sm shadow-lg shadow-sky-500/30 transition-all hover:scale-105"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Technician via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Summary Card */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-white space-y-3">
              <h3 className="font-bold text-base text-sky-300 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sky-400" />
                <span>Service Guarantee</span>
              </h3>
              <ul className="text-xs space-y-2 text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Plumbing Site Inspection: <strong>₹1,500</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Pressure-tested CPVC & Drainage joints</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Complete Flat Packages from <strong>₹45,000</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Coverage: Noida, Gr. Noida, Ghaziabad, Delhi NCR</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search plumbing services (e.g., diverter, geyser, WC)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E9BF0]"
              />
            </div>

            <div className="text-xs text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-900">{filteredServices.length}</span> of 48 plumbing items
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#0B1F5C] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((svc) => (
            <div
              key={svc.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:border-[#1E9BF0]/60 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              {svc.image && (
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <Image
                    src={svc.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    className="object-cover blur-md scale-110 opacity-55"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <Image
                    src={svc.image}
                    alt={svc.name}
                    fill
                    className="relative z-10 object-contain group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 z-20">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm text-sky-800 shadow-sm border border-white/20">
                      {svc.category}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {!svc.image && (
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-sky-50 text-sky-700 border border-sky-100">
                        {svc.category}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{svc.unit}</span>
                    </div>
                  )}

                  <h3 className="font-bold text-base text-slate-900 group-hover:text-[#1E9BF0] transition-colors leading-snug">
                    {svc.name}
                  </h3>
                  {svc.description && (
                    <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-2">
                      {svc.description}
                    </p>
                  )}
                  <span className="text-[11px] text-slate-400 font-mono mt-2 block">{svc.unit}</span>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Starting Rate</span>
                    <span className="text-xl font-black text-[#0B1F5C] font-mono">{svc.priceFormatted}</span>
                  </div>

                  <a
                    href={getWhatsAppEnquiryUrl({
                      section: 'Plumbing Services — 48 Verified Items',
                      department: 'Plumbing',
                      category: svc.category,
                      serviceName: svc.name,
                      price: svc.priceFormatted,
                      unit: svc.unit,
                      details: svc.description
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Book</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Flat Packages Spotlight */}
        <section className="bg-gradient-to-r from-blue-950 via-[#0B1F5C] to-blue-950 rounded-3xl p-8 sm:p-10 text-white shadow-xl">
          <div className="max-w-3xl space-y-3 mb-8">
            <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold border border-sky-400/30">
              TURNKEY PACKAGES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">Complete Flat Plumbing Solutions</h2>
            <p className="text-slate-300 text-sm">
              All-inclusive plumbing packages for newly constructed or renovated flats in Noida, Greater Noida, and Ghaziabad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-2xl p-6 border border-white/15 space-y-4">
              <span className="text-xs text-sky-300 font-bold uppercase tracking-wider">Apartment Standard</span>
              <h3 className="text-xl font-bold">Complete 2 BHK</h3>
              <div className="text-3xl font-black text-white font-mono">₹45,000</div>
              <p className="text-xs text-slate-300">Complete bathrooms, kitchen lines, drainage stack connections, and fixture fitting.</p>
              <a
                href={getWhatsAppEnquiryUrl({
                  section: 'Complete Flat Plumbing Packages',
                  department: 'Plumbing',
                  category: 'Apartment Standard',
                  serviceName: 'Complete 2 BHK Plumbing Package',
                  price: '₹45,000',
                  unit: 'turnkey package',
                  details: 'Complete bathrooms, kitchen lines, drainage stack connections, and fixture fitting.'
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-2.5 rounded-xl bg-white text-[#0B1F5C] font-bold text-xs hover:bg-slate-100 transition-colors"
              >
                Book 2 BHK Scope
              </a>
            </div>

            <div className="bg-white/15 rounded-2xl p-6 border-2 border-[#1E9BF0] space-y-4 relative shadow-lg">
              <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-[#1E9BF0] text-white text-[10px] font-bold">
                MOST POPULAR
              </span>
              <span className="text-xs text-sky-300 font-bold uppercase tracking-wider">Spacious Living</span>
              <h3 className="text-xl font-bold">Complete 3 BHK</h3>
              <div className="text-3xl font-black text-white font-mono">₹60,000</div>
              <p className="text-xs text-slate-200">Full 3-bathroom sanitaryware, kitchen drainage, utility balcony connections, and testing.</p>
              <a
                href={getWhatsAppEnquiryUrl({
                  section: 'Complete Flat Plumbing Packages',
                  department: 'Plumbing',
                  category: 'Spacious Living (Most Popular)',
                  serviceName: 'Complete 3 BHK Plumbing Package',
                  price: '₹60,000',
                  unit: 'turnkey package',
                  details: 'Full 3-bathroom sanitaryware, kitchen drainage, utility balcony connections, and pressure testing.'
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-2.5 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs transition-colors"
              >
                Book 3 BHK Scope
              </a>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 border border-white/15 space-y-4">
              <span className="text-xs text-sky-300 font-bold uppercase tracking-wider">Luxury Residences</span>
              <h3 className="text-xl font-bold">Complete 4 BHK</h3>
              <div className="text-3xl font-black text-white font-mono">₹80,000</div>
              <p className="text-xs text-slate-300">Extensive 4-bathroom sanitary setup, multiple balconies, servant toilet, and pressure calibration.</p>
              <a
                href={getWhatsAppEnquiryUrl({
                  section: 'Complete Flat Plumbing Packages',
                  department: 'Plumbing',
                  category: 'Luxury Residences',
                  serviceName: 'Complete 4 BHK Plumbing Package',
                  price: '₹80,000',
                  unit: 'turnkey package',
                  details: 'Extensive 4-bathroom sanitary setup, multiple balconies, servant toilet, and pressure calibration.'
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-2.5 rounded-xl bg-white text-[#0B1F5C] font-bold text-xs hover:bg-slate-100 transition-colors"
              >
                Book 4 BHK Scope
              </a>
            </div>
          </div>
        </section>

        {/* Visit & Inspection Charges Section */}
        <section id="visit-charges" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-[#0B1F5C] text-xs font-bold">
              TRANSPARENT INSPECTION CHARGES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Visit & Inspection Rates
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Standardized inspection and survey fees across Delhi NCR.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {visitAndInspectionCharges.map((visit) => (
              <div
                key={visit.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-lg font-black text-[#0B1F5C] font-mono">{visit.price}</span>
                    {visit.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                        {visit.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 mb-1">{visit.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{visit.description}</p>
                </div>

                <div>
                  {visit.notes && (
                    <p className="text-[10px] text-amber-600 bg-amber-50 p-2 rounded-lg mt-3 border border-amber-100">
                      {visit.notes}
                    </p>
                  )}

                  <a
                    href={getWhatsAppEnquiryUrl({
                      section: 'Plumbing Page — Visit & Inspection Rates',
                      department: visit.badge || 'Plumbing',
                      category: visit.badge,
                      serviceName: visit.title,
                      price: visit.price,
                      details: visit.notes ? `${visit.description} (${visit.notes})` : visit.description
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full py-2 rounded-xl bg-slate-100 hover:bg-[#1E9BF0] hover:text-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Book Visit</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Terms from 2026 PDF */}
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-slate-800 space-y-3">
          <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>Important Terms & Scope Notes (2026 Price List)</span>
          </div>
          <ul className="text-xs space-y-1.5 text-slate-700 list-disc list-inside">
            <li>Prices are suggested customer-facing starting prices, not labour-only rates.</li>
            <li>Material, branded fittings (Jaquar, Kohler, Hindware, etc.), accessories, and additional civil work are charged separately unless specifically included in the written quotation.</li>
            <li>Final price depends on site inspection, measurements, and actual scope of work.</li>
            <li>Package inclusions will be confirmed in the written quotation to avoid duplicate charges.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
