import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import { companyConfig } from '../../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import {
  Wrench,
  Zap,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Clock,
  MessageCircle,
  FileText,
  Phone
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Professional Plumbing & Civil Services in Delhi NCR',
  description:
    'Learn about MA Enterprises, premier plumbing engineering and civil pipeline contracting specialists based in Begampur, Greater Noida, serving Noida, Ghaziabad, and Delhi NCR.',
  alternates: {
    canonical: 'https://maenterprises.vercel.app/about',
  },
  openGraph: {
    title: 'About MA Enterprises | Plumbing & Civil Specialists',
    description:
      'Premier commercial and residential plumbing and civil pipeline contracting across Noida, Greater Noida, Ghaziabad, and Delhi NCR.',
    url: 'https://maenterprises.vercel.app/about',
    siteName: 'MA Enterprises',
    images: [
      {
        url: '/assets/hero-plumbing-sanitary-hd.png',
        width: 1200,
        height: 800,
        alt: 'MA Enterprises Plumbing & Civil Engineering',
      },
    ],
    type: 'website',
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: companyConfig.name,
    legalName: companyConfig.legalName,
    telephone: companyConfig.phone.primary,
    url: 'https://maenterprises.vercel.app',
    logo: 'https://maenterprises.vercel.app/assets/ma-enterprises-round-logo.png',
    image: 'https://maenterprises.vercel.app/assets/hero-plumbing-sanitary-hd.png',
    description:
      'Professional plumbing and civil contracting services across Noida, Greater Noida, Ghaziabad, and Delhi NCR.',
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
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <Breadcrumbs
        items={[
          { name: 'About Us', url: '/about' },
        ]}
      />

      {/* Hero Header */}
      <section className="relative bg-[#071333] text-white py-16 sm:py-24 px-4 overflow-hidden border-b border-blue-900/60">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/hero-plumbing-sanitary-hd.png"
            alt="MA Enterprises Plumbing & Civil Engineering"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F5C] via-[#0B1F5C]/90 to-transparent z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-300 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>Company Profile &amp; Engineering Standards</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Specialized Plumbing &amp; Civil Engineering for{' '}
              <span className="text-[#1E9BF0]">Delhi NCR</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl font-normal">
              Based in Begampur, Greater Noida, and operating across Noida, Greater Noida, Ghaziabad, and Delhi NCR. We provide standardized, certified plumbing and civil pipeline contracting with transparent 2026 customer price lists.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-slate-200">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>HQ: Begampur, Greater Noida | Masuri, Ghaziabad</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-slate-200">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Mon – Sun: 8:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        {/* Our Mission & Core Focus */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E9BF0]">
              Our Operating Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Eliminating Uncertainty From Home Plumbing &amp; Civil Work
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Plumbing and pipeline repairs across Delhi NCR are frequently plagued by unpredictable pricing, low-grade fittings, and lack of technical diagnosis. MA Enterprises was formed to establish a professional benchmark.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Whether you are executing complete concealed CPVC bathroom plumbing, installing wall-hung commodes, laying external sewer lines, or constructing RCC inspection chambers, our work is backed by published 2026 rates, pressure testing, and certified technical procedures.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-slate-700">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>No Hidden Price Hikes:</strong> All 48+ plumbing and civil services have clear starting rates from the 2026 price list.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Separate Diagnostic Clarity:</strong> Site inspection charges are independent assessment fees, ensuring complete financial transparency.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Rigorous Safety Compliance:</strong> Plumbing and sanitary drainage installations strictly adhere to NBC 2016 engineering guidelines.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="text-3xl font-black text-[#1E9BF0]">48</div>
              <h3 className="font-bold text-sm text-slate-900">Plumbing Services</h3>
              <p className="text-xs text-slate-500">From tap diverters to full 2/3/4 BHK concealed piping packages.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="text-3xl font-black text-amber-500">6+</div>
              <h3 className="font-bold text-sm text-slate-900">Civil &amp; Sewer Works</h3>
              <p className="text-xs text-slate-500">Sewer lines, drain lines, water mains, brick &amp; RCC inspection chambers.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="text-3xl font-black text-[#0B1F5C]">8</div>
              <h3 className="font-bold text-sm text-slate-900">Clear Visit Tiers</h3>
              <p className="text-xs text-slate-500">Standardized callout and diagnostic inspection fees across Delhi NCR.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="text-3xl font-black text-emerald-600">4</div>
              <h3 className="font-bold text-sm text-slate-900">NCR Service Zones</h3>
              <p className="text-xs text-slate-500">Prompt technician dispatch in Noida, Greater Noida, Ghaziabad, and Delhi.</p>
            </div>
          </div>
        </section>

        {/* 4 Pillars of Technical Quality */}
        <section className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              The 4 Pillars of MA Enterprises
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              How we ensure reliable performance and safety across residential apartments, villas, and commercial properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <FileText className="w-7 h-7 text-[#1E9BF0]" />
              <h3 className="font-bold text-sm text-slate-900">Published Rates</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Starting rates for every job are published transparently on our 2026 rate cards. No arbitrary on-site negotiation.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Wrench className="w-7 h-7 text-sky-600" />
              <h3 className="font-bold text-sm text-slate-900">Hydrostatic Testing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Water supply pipelines are pressure-tested prior to tile concealment to ensure zero joint leaks or hidden seepage.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <ShieldCheck className="w-7 h-7 text-amber-500" />
              <h3 className="font-bold text-sm text-slate-900">Civil &amp; Sewer Integrity</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                External sewer lines, drain trenches, and brick/RCC chambers are graded and waterproof-rendered for long-term structural life.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <ShieldCheck className="w-7 h-7 text-emerald-600" />
              <h3 className="font-bold text-sm text-slate-900">Clear Callout Policy</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Inspection charges are transparent diagnostic assessment fees, keeping your diagnostic and actual repair costs distinct.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-gradient-to-r from-[#0B1F5C] via-[#0D2469] to-[#0B1F5C] text-white p-8 sm:p-10 rounded-3xl border border-blue-900/60 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Need a Qualified Plumber or Civil Contractor?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Speak directly with our technical team or book an inspection visit anywhere across Noida, Greater Noida, Ghaziabad, or Delhi NCR.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={companyConfig.phone.callingUri}
              className="px-5 py-3 rounded-xl bg-white text-[#0B1F5C] font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-all"
            >
              <Phone className="w-3.5 h-3.5 inline mr-1 text-[#1E9BF0]" />
              Call: {companyConfig.phone.display}
            </a>
            <a
              href={getWhatsAppEnquiryUrl({
                section: 'About Us Page — Consultation',
                department: 'Plumbing & Civil',
                serviceName: 'Plumbing & Civil Consultation',
                location: 'Noida, Greater Noida, Ghaziabad & Delhi NCR',
                details: 'Certified plumbing engineering, pressure-tested CPVC piping, sanitary ware & civil contracting.'
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs flex items-center gap-2 transition-all shadow-md shadow-sky-500/20"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
