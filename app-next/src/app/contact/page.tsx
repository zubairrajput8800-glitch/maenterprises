import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import EnquiryForm from '../../components/ui/EnquiryForm';
import { companyConfig } from '../../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import { locationsData } from '../../data/locationsData';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Wrench,
  Zap
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | Book Plumbing & Civil Inspection in Delhi NCR',
  description:
    'Contact MA Enterprises for plumbing and civil site inspection, transparent 2026 pricing, and certified technician dispatch across Noida, Greater Noida, Ghaziabad, and Delhi NCR.',
  alternates: {
    canonical: 'https://maenterprises.vercel.app/contact',
  },
  openGraph: {
    title: 'Contact MA Enterprises | Plumbing & Civil Desk',
    description:
      'Book a certified site inspection across Noida, Greater Noida, Ghaziabad, and Delhi NCR with MA Enterprises.',
    url: 'https://maenterprises.vercel.app/contact',
    siteName: 'MA Enterprises',
    images: [
      {
        url: '/assets/hero-plumbing-sanitary-hd.png',
        width: 1200,
        height: 800,
        alt: 'Contact MA Enterprises Desk',
      },
    ],
    type: 'website',
  },
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact MA Enterprises',
    url: 'https://maenterprises.vercel.app/contact',
    description:
      'Direct contact desk and site inspection booking for MA Enterprises across Delhi NCR.',
    mainEntity: {
      '@type': 'HomeAndConstructionBusiness',
      name: companyConfig.name,
      telephone: companyConfig.phone.primary,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Begampur',
        addressLocality: 'Greater Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201306',
        addressCountry: 'IN',
      },
      areaServed: [
        { '@type': 'City', name: 'Noida' },
        { '@type': 'City', name: 'Greater Noida' },
        { '@type': 'City', name: 'Ghaziabad' },
        { '@type': 'City', name: 'Delhi' },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <Breadcrumbs
        items={[
          { name: 'Contact', url: '/contact' },
        ]}
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#0B1F5C] via-[#0E2873] to-[#07153D] text-white py-16 px-4 border-b border-blue-900/60">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-300 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>Direct Technical Assistance Desk</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Contact MA Enterprises
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Need a professional plumber, civil pipeline team, or an on-site inspection visit? Connect directly with our team in Begampur (Greater Noida) and Masuri (Ghaziabad).
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Direct Contact Details & Info */}
        <div className="lg:col-span-5 space-y-8">
          {/* Verified Phone & WhatsApp Box */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-3">
              Direct Helplines
            </h2>

            <div className="space-y-4">
              <a
                href="tel:8800984286"
                className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-[#1E9BF0] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0B1F5C] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5 text-[#1E9BF0]" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Direct Calling Helpline
                  </span>
                  <span className="text-base font-black text-slate-900 group-hover:text-[#1E9BF0]">
                    8800984286
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Immediate technical assistance &amp; dispatch
                  </span>
                </div>
              </a>

              <a
                href={getWhatsAppEnquiryUrl({
                  section: 'Contact Page — Instant WhatsApp Desk',
                  department: 'Plumbing & Civil',
                  serviceName: 'Direct Site Photo & Location Enquiry',
                  location: 'Begampur (Greater Noida) / Masuri (Ghaziabad) / Noida / Delhi NCR',
                  details: 'Direct technical support for leakage, pipelines, bathroom fittings, sewer lines & site inspection booking.',
                  customRequirement: 'I am sharing site photos / location details for inspection and rate estimate.'
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Instant WhatsApp Desk
                  </span>
                  <span className="text-base font-black text-slate-900 group-hover:text-emerald-700">
                    Chat on WhatsApp (8800984286)
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Share photos of leakage, pipelines &amp; site location
                  </span>
                </div>
              </a>
            </div>

            {/* Operating Hours & Address */}
            <div className="pt-2 border-t border-slate-100 space-y-3 text-xs">
              <div className="flex items-start gap-2.5 text-slate-700">
                <Clock className="w-4 h-4 text-[#1E9BF0] shrink-0 mt-0.5" />
                <div>
                  <strong>Operating Hours:</strong> {companyConfig.hours.operating}
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-700">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Emergency Visits:</strong> Paid Emergency Visits available at ₹3,000.
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-700">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Headquarters:</strong> {companyConfig.address.headquarters}
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-700">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Workshop:</strong> {companyConfig.address.workshopMasuri}
                </div>
              </div>
            </div>
          </div>

          {/* Regional Hubs Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#1E9BF0]" />
              <span>Delhi NCR Regional Service Hubs</span>
            </h3>
            <p className="text-xs text-slate-600">
              We deploy certified plumbing and civil technicians across all major corridors:
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {locationsData.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="p-3 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-xs font-bold text-slate-800 hover:text-[#1E9BF0] transition-colors flex items-center justify-between"
                >
                  <span>{loc.city}</span>
                  <ArrowRight className="w-3 h-3 text-[#1E9BF0]" />
                </Link>
              ))}
            </div>
          </div>

          {/* Boundary Notice */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Service Boundary Notice:</strong> We operate strictly and exclusively across Noida, Greater Noida, Ghaziabad, and Delhi NCR. We do not service non-NCR areas without prior outstation booking (from ₹5,000).
            </span>
          </div>
        </div>

        {/* Right Column: Interactive Verified Enquiry Form */}
        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
