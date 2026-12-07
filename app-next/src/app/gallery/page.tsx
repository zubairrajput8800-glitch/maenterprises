import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import InspirationGallery from '../../components/gallery/InspirationGallery';
import { companyConfig } from '../../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import {
  Wrench,
  Zap,
  ShieldCheck,
  Phone,
  MessageCircle
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Work Showcase & Standards | Plumbing & Civil Installations',
  description:
    'Explore verified plumbing and civil pipeline installation standards executed by MA Enterprises across Noida, Greater Noida, Ghaziabad, and Delhi NCR.',
  alternates: {
    canonical: 'https://maenterprises.vercel.app/gallery',
  },
  openGraph: {
    title: 'Work Showcase & Standards | MA Enterprises',
    description:
      'Verified plumbing and civil pipeline craftsmanship standards across Delhi NCR.',
    url: 'https://maenterprises.vercel.app/gallery',
    siteName: 'MA Enterprises',
    images: [
      {
        url: '/assets/luxury-bathroom-suite.jpg',
        width: 1200,
        height: 800,
        alt: 'MA Enterprises Work Showcase',
      },
    ],
    type: 'website',
  },
};

export default function GalleryPage() {
  const gallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'MA Enterprises Work Showcase',
    url: 'https://maenterprises.vercel.app/gallery',
    description:
      'Verified technical plumbing and civil pipeline installation standards across Delhi NCR.',
    publisher: {
      '@type': 'HomeAndConstructionBusiness',
      name: companyConfig.name,
      telephone: companyConfig.phone.primary,
      url: 'https://maenterprises.vercel.app',
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />

      <Breadcrumbs
        items={[
          { name: 'Work Showcase', url: '/gallery' },
        ]}
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#0B1F5C] via-[#0E2873] to-[#07153D] text-white py-14 px-4 border-b border-blue-900/60">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-300 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>Workmanship &amp; Engineering Standards</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Plumbing &amp; Civil Work Showcase
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            From concealed CPVC pipeline pressure testing and designer sanitary ware to sewer lines, drain networks, and RCC chambers across Delhi NCR.
          </p>
        </div>
      </section>

      {/* Main Showcase Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        <InspirationGallery />

        {/* Quality Commitment Banner */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E9BF0]">
                Engineering Integrity Pledge
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Genuine Materials &amp; Certified Execution
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-blue-50 text-[#0B1F5C] border border-blue-100 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-[#1E9BF0]" />
                <span>NBC 2016 Compliant</span>
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            We do not use stock mockups or make unverified claims. Every plumbing pipeline installed by MA Enterprises undergoes hydrostatic pressure testing before tile concealment, ensuring long-term leak-free reliability for your property.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/#rate-card"
              className="px-5 py-2.5 rounded-xl bg-[#0B1F5C] hover:bg-[#1E9BF0] text-white font-bold text-xs transition-colors"
            >
              Browse 2026 Price List
            </Link>
            <a
              href={getWhatsAppEnquiryUrl({
                section: 'Work Showcase & Standards Gallery',
                department: 'Plumbing & Civil',
                serviceName: 'Site Inspection & Engineering Assessment',
                price: '₹1,500',
                unit: 'standard plumbing inspection',
                location: 'Noida, Greater Noida, Ghaziabad & Delhi NCR',
                details: 'Hydrostatic pressure testing, concealed CPVC water supply, bathroom suite & shaft stack standards.'
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Site Inspection</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
