import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { companyConfig } from '../data/companyConfig';
import { visitAndInspectionCharges } from '../data/rateCard2026';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Wrench,
  Zap,
  AlertTriangle
} from 'lucide-react';

export default function Footer() {
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    name: companyConfig.name,
    legalName: companyConfig.legalName,
    telephone: companyConfig.phone.primary,
    url: 'https://maenterprises.vercel.app',
    logo: 'https://maenterprises.vercel.app/assets/ma-enterprises-header-logo-clean.png',
    image: 'https://maenterprises.vercel.app/assets/hero-plumbing-sanitary-hd.png',
    description: 'Professional plumbing engineering and civil contracting services across Noida, Greater Noida, Ghaziabad, and Delhi NCR.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Begampur',
      addressLocality: 'Greater Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201306',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '28.4744',
      longitude: '77.5040'
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '08:00',
        closes: '20:00'
      }
    ],
    areaServed: [
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Greater Noida' },
      { '@type': 'City', name: 'Ghaziabad' },
      { '@type': 'City', name: 'Delhi NCR' }
    ],
    priceRange: '₹300 - ₹80,000'
  };

  return (
    <footer className="bg-[#061338] text-slate-300 text-sm border-t border-blue-900/50">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* Top Pre-Footer Call to Action */}
      <div className="bg-gradient-to-r from-[#0B1F5C] via-[#0D297A] to-[#0B1F5C] border-b border-blue-900/60 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-500/40 text-sky-300 text-xs font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Official 2026 Customer Price List</span>
            </span>
            <h3 className="text-xl md:text-2xl font-black text-white">
              Need Reliable Plumbing &amp; Civil Work in Delhi NCR?
            </h3>
            <p className="text-xs md:text-sm text-slate-300 mt-1 max-w-xl">
              Transparent starting rates, verified technicians, and prompt service across Noida, Greater Noida & Ghaziabad.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:8800984286"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all hover:scale-105"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call: 8800984286</span>
            </a>

            <a
              href={getWhatsAppEnquiryUrl({
                section: 'Footer Quick Quote Banner',
                department: 'Plumbing & Civil',
                serviceName: 'General Consultation & 2026 Rate Inquiry',
                location: 'Noida, Greater Noida (Begampur), Ghaziabad (Masuri) & Delhi NCR',
                details: 'Transparent 2026 starting rates, verified technicians, sanitary installations, sewer lines & RCC/brick chambers.'
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-sm shadow-lg shadow-sky-500/20 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Instant WhatsApp Quote</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links Grid */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: Brand & Contact Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#1E9BF0]/40 shadow-md bg-transparent p-0.5">
              <Image
                src="/assets/ma-enterprises-round-transparent.png"
                alt="MA Enterprises Logo"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <div className="font-extrabold text-lg text-white">MA Enterprises</div>
              <p className="text-xs text-sky-300 font-medium">
                Plumbing &amp; Civil Contractor
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Delivering high-standard sanitary installations, pipeline networks, sewer lines, RCC chambers, and water supply contracting across residential apartments and commercial properties.
          </p>

          <div className="space-y-2 text-xs text-slate-300 pt-2">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{companyConfig.address.headquarters}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Ghaziabad City, Masuri, UP (Contracting Hub)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              <a href={companyConfig.phone.callingUri} className="hover:text-white transition-colors">
                {companyConfig.phone.display}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-400 shrink-0" />
              <span>{companyConfig.hours.operating}</span>
            </div>
          </div>
        </div>

        {/* Col 2: Plumbing Services (48 items) */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-1.5 border-b border-blue-900/60 pb-2">
            <Wrench className="w-4 h-4 text-sky-400" />
            <span>Plumbing Categories</span>
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/plumbing" className="hover:text-white transition-colors flex items-center justify-between">
                <span>Bathroom Plumbing & Fitting</span>
                <span className="text-[10px] text-sky-400 font-mono">13 items</span>
              </Link>
            </li>
            <li>
              <Link href="/plumbing" className="hover:text-white transition-colors flex items-center justify-between">
                <span>Toilet Final Fitting</span>
                <span className="text-[10px] text-sky-400 font-mono">7 items</span>
              </Link>
            </li>
            <li>
              <Link href="/plumbing" className="hover:text-white transition-colors flex items-center justify-between">
                <span>Kitchen Plumbing & Sinks</span>
                <span className="text-[10px] text-sky-400 font-mono">7 items</span>
              </Link>
            </li>
            <li>
              <Link href="/plumbing" className="hover:text-white transition-colors flex items-center justify-between">
                <span>CPVC Concealed & Supply</span>
                <span className="text-[10px] text-sky-400 font-mono">7 items</span>
              </Link>
            </li>
            <li>
              <Link href="/plumbing" className="hover:text-white transition-colors flex items-center justify-between">
                <span>PVC Drainage & Rainwater</span>
                <span className="text-[10px] text-sky-400 font-mono">8 items</span>
              </Link>
            </li>
            <li>
              <Link href="/plumbing" className="hover:text-white transition-colors flex items-center justify-between font-semibold text-sky-300">
                <span>Complete Flat Packages</span>
                <span className="text-[10px] font-mono">6 packages</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Civil & Contractor Services */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-1.5 border-b border-blue-900/60 pb-2">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Civil &amp; Pipeline Works</span>
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/#contractor-showcase" className="hover:text-white transition-colors flex items-center justify-between">
                <span>Plumbing Point Work</span>
                <span className="text-[10px] text-amber-400 font-mono">₹700–1,200</span>
              </Link>
            </li>
            <li>
              <Link href="/#contractor-showcase" className="hover:text-white transition-colors flex items-center justify-between">
                <span>Sewer &amp; Drain Line</span>
                <span className="text-[10px] text-amber-400 font-mono">₹350–650/m</span>
              </Link>
            </li>
            <li>
              <Link href="/#contractor-showcase" className="hover:text-white transition-colors flex items-center justify-between">
                <span>Water Pipeline Work</span>
                <span className="text-[10px] text-amber-400 font-mono">₹250–450/m</span>
              </Link>
            </li>
            <li>
              <Link href="/#contractor-showcase" className="hover:text-white transition-colors flex items-center justify-between">
                <span>Brick &amp; RCC Chambers</span>
                <span className="text-[10px] text-amber-400 font-mono">₹5,000+</span>
              </Link>
            </li>
            <li>
              <Link href="/plumbing" className="hover:text-white transition-colors flex items-center justify-between font-semibold text-sky-300">
                <span>Complete Flat Plumbing</span>
                <span className="text-[10px] font-mono">Packages</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Service Areas & Visit Charges */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 border-b border-blue-900/60 pb-2">
            Visit & Service Areas
          </h4>
          <div className="space-y-3 text-xs">
            <div>
              <p className="text-[11px] font-semibold text-sky-300 mb-1">Coverage Regions:</p>
              <p className="text-slate-400">Noida, Greater Noida, Ghaziabad, Delhi NCR.</p>
            </div>

            <div className="pt-2 border-t border-blue-900/40">
              <p className="text-[11px] font-semibold text-slate-200 mb-1">Authoritative Visit Charges (2026):</p>
              <ul className="space-y-1 text-slate-400">
                <li>• Normal Site Visit: <span className="text-white font-mono">₹1,000</span></li>
                <li>• Plumbing Site Inspection: <span className="text-white font-mono">₹1,500</span></li>
                <li>• Leakage Inspection: <span className="text-white font-mono">₹2,000</span></li>
                <li>• Emergency Visit (Paid Priority): <span className="text-amber-400 font-mono">₹3,000</span></li>
                <li>• Detailed Inspection + Estimate: <span className="text-white font-mono">₹3,500</span></li>
                <li>• Outstation Visit: <span className="text-sky-300 font-mono">from ₹5,000</span></li>
              </ul>
              <p className="text-[10px] text-amber-300/80 pt-1">
                *Inspection charges remain separate from work bills.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright and Legal Bar */}
      <div className="border-t border-blue-900/40 bg-[#040C24] py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 MA Enterprises. All rights reserved. Professional Plumbing &amp; Civil Engineering.</p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-slate-300 transition-colors">About</Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Contact</Link>
            <span>•</span>
            <Link href="/#contractor-showcase" className="text-amber-400 hover:text-amber-300 transition-colors">Contractor Rates</Link>
            <span>•</span>
            <Link href="/#rate-card" className="hover:text-slate-300 transition-colors">2026 Price List</Link>
            <span>•</span>
            <Link href="/#visit-charges" className="hover:text-slate-300 transition-colors">Inspection Rates</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
